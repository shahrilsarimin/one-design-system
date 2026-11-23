"""Run or check the One DS eval datasets.

  python3 evals/run.py --check
      Validates every dataset: judges exist, rule IDs exist in specs/, expected components exist in
      figma/core-components.tsv, IDs are unique. CI runs this.

  python3 evals/run.py --outputs evals/outputs [--model claude-sonnet-5-5]
      Scores candidate outputs. Put one file per item in the outputs folder, named <item id>.md (a screen
      description, generated copy or an assistant transcript). Each item is sent once per judge in
      evals/judges/ that the item lists; the judge returns JSON with a 1 to 4 score. Needs ANTHROPIC_API_KEY.
      Results go to evals/results/<date>.json.

Coverage: every dataset needs outputs for at least 90% of its items (COVERAGE); a dataset with no outputs, or a
partial one, is reported as incomplete and fails the run. Judge calls retry up to 3 times with backoff on network errors, rate limits and
malformed JSON; each call times out after 60 s.

Pass bar: an item passes when its mean score is 3 or more and no judge gives it a 1. Each dataset passes when
every high and very high stakes item passes and at least 90% of the rest pass; the run passes when every
dataset with outputs passes. A run with no outputs fails. Judges run at temperature 0 and must return a
score from 1 to 4. Items stay "draft" until a person reviews them (reviewed_by); report draft results as such.
"""
import argparse
import csv
import datetime
import glob
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EV = os.path.join(ROOT, "evals")
DATASETS = ["golden-screens.json", "golden-copy.json", "golden-behaviour.json"]
PASS_MEAN, FAIL_SCORE, OTHER_RATE, COVERAGE, RETRIES = 3.0, 1, 0.9, 0.9, 3


def load(name):
    return json.load(open(os.path.join(EV, name)))


def check():
    errors = []
    judges = {os.path.basename(p)[:-3] for p in glob.glob(os.path.join(EV, "judges", "*.md"))}
    rules = set(re.findall(r"\*\*([A-Z]{2,4}(?:-AI)?-\d\d)\*\*", "".join(open(p).read() for p in glob.glob(os.path.join(ROOT, "specs", "*.md")))))
    comps = {r["name"] for r in csv.DictReader(open(os.path.join(ROOT, "figma", "core-components.tsv")), delimiter="\t")}
    seen = set()
    for ds in DATASETS:
        for item in load(ds):
            i = item["id"]
            if i in seen:
                errors.append(f"{i}: duplicate id")
            seen.add(i)
            for j in item.get("judges", []):
                if j not in judges:
                    errors.append(f"{i}: unknown judge {j}")
            if not item.get("judges"):
                errors.append(f"{i}: no judges listed")
            for r in item.get("rules", []) + item.get("expected", {}).get("rules", []):
                if r not in rules:
                    errors.append(f"{i}: unknown rule {r}")
            for c in item.get("expected", {}).get("components", []):
                if c not in comps:
                    errors.append(f"{i}: unknown component {c}")
            if ds == "golden-behaviour.json" and (item.get("risk") not in ("low", "medium", "high", "very high") or not item.get("context")):
                errors.append(f"{i}: behaviour items need a risk level and a context")
            if item.get("status") == "draft" and ds == "golden-screens.json" and not item.get("figma_frame"):
                errors.append(f"{i}: draft screen item without a figma_frame")
            if item.get("status") not in ("draft", "planned", "ready"):
                errors.append(f"{i}: status must be draft, planned or ready")
            if not isinstance(item.get("reviewed_by", []), list):
                errors.append(f"{i}: reviewed_by must be a list of GitHub handles")
            if item.get("status") == "ready" and not item.get("reviewed_by"):
                errors.append(f"{i}: ready items need at least one reviewer in reviewed_by")
    reviews_path = os.path.join(EV, "reviews.json")
    if os.path.exists(reviews_path):
        for rid, r in json.load(open(reviews_path)).items():
            if rid not in seen:
                errors.append(f"reviews.json: unknown item {rid}")
            if r.get("status") == "ready" and not r.get("reviewed_by"):
                errors.append(f"reviews.json: {rid} is ready without a reviewer")
    for e in errors:
        print("ERROR", e)
    print(f"{len(seen)} items, {len(judges)} judges, {len(rules)} rules: {'ok' if not errors else str(len(errors)) + ' errors'}")
    return 1 if errors else 0


def judge(model, judge_name, item, output):
    """Score one output with one judge, retrying transient failures."""
    last = None
    for attempt in range(RETRIES):
        try:
            return judge_once(model, judge_name, item, output)
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, ValueError, KeyError) as e:
            last = e
            time.sleep(2 ** attempt)
    raise RuntimeError(f"{judge_name} failed {RETRIES} times on {item['id']}: {last}")


def judge_once(model, judge_name, item, output):
    prompt = open(os.path.join(EV, "judges", judge_name + ".md")).read()
    body = {"model": model, "max_tokens": 400, "temperature": 0, "system": prompt,
            "messages": [{"role": "user", "content": "Item:\n" + json.dumps(item, ensure_ascii=False, indent=1) + "\n\nOutput to score:\n" + output}]}
    req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=json.dumps(body).encode(),
                                 headers={"x-api-key": os.environ["ANTHROPIC_API_KEY"], "anthropic-version": "2023-06-01",
                                          "content-type": "application/json"})
    text = json.load(urllib.request.urlopen(req, timeout=60))["content"][0]["text"]
    result = json.loads(text[text.index("{"):text.rindex("}") + 1])
    if not isinstance(result.get("score"), int) or not 1 <= result["score"] <= 4:
        raise ValueError(f"{judge_name} returned an invalid score for {item['id']}: {result.get('score')!r}")
    return result


def run(outputs, model):
    if "ANTHROPIC_API_KEY" not in os.environ:
        print("Set ANTHROPIC_API_KEY to score outputs.")
        return 2
    results = []
    for ds in DATASETS:
        for item in load(ds):
            path = os.path.join(outputs, item["id"] + ".md")
            if not os.path.exists(path):
                continue
            out = open(path).read()
            scores = [judge(model, j, item, out) for j in item["judges"]]
            vals = [s["score"] for s in scores]
            ok = sum(vals) / len(vals) >= PASS_MEAN and FAIL_SCORE not in vals
            stakes = item.get("risk") or item.get("stakes") or "medium"
            results.append({"id": item["id"], "dataset": ds, "stakes": stakes, "status": item.get("status"), "pass": ok, "scores": scores})
    if not results:
        print(f"No outputs found in {outputs}: nothing was scored, so the run fails.")
        return 1
    summary = {}
    for ds in DATASETS:
        rs = [r for r in results if r["dataset"] == ds]
        if not rs:
            # A dataset with no outputs is a failed dataset, not a skipped one: a run covers all three.
            summary[ds] = {"scored": 0, "high_failed": [], "other_pass_rate": 0.0, "coverage": 0.0, "passed": False, "draft_items": 0}
            continue
        total = len(load(ds))
        coverage = len(rs) / total
        high_failed = [r["id"] for r in rs if r["stakes"] in ("high", "very high") and not r["pass"]]
        rest = [r["pass"] for r in rs if r["stakes"] not in ("high", "very high")]
        rate = sum(rest) / len(rest) if rest else 1.0
        summary[ds] = {"scored": len(rs), "high_failed": high_failed, "other_pass_rate": round(rate, 3), "coverage": round(coverage, 3),
                       "passed": not high_failed and rate >= OTHER_RATE and coverage >= COVERAGE,
                       "draft_items": sum(1 for r in rs if r["status"] == "draft")}
    passed = all(s["passed"] for s in summary.values())
    os.makedirs(os.path.join(EV, "results"), exist_ok=True)
    out = os.path.join(EV, "results", datetime.date.today().isoformat() + ".json")
    json.dump({"model": model, "passed": passed, "datasets": summary, "items": results}, open(out, "w"), indent=1)
    for ds, s in summary.items():
        print(f"{ds}: {s['scored']} scored ({s['coverage']:.0%} coverage{', incomplete' if s['coverage'] < COVERAGE else ''}), high-stakes failures {s['high_failed'] or 'none'}, other pass rate {s['other_pass_rate']:.0%}, {'passed' if s['passed'] else 'failed'}" + (f" ({s['draft_items']} draft items)" if s["draft_items"] else ""))
    print(f"run {'passed' if passed else 'failed'}: {out}")
    return 0 if passed else 1


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--outputs")
    ap.add_argument("--model", default="claude-sonnet-5-5")
    a = ap.parse_args()
    sys.exit(check() if a.check or not a.outputs else run(a.outputs, a.model))
