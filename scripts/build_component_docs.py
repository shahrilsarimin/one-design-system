"""Build generated/component-docs.json: the content of each component's Figma doc page (11 sections, Radio layout).

Sources: scripts/catalog.py (purpose, anatomy, usage modes, states, tokens, do, don't), generated/registry.json
(alternatives, accessibility, code status, usedBy), figma/core-components.tsv (variants and properties) and
CHANGELOG.md (versions and reference studies). Tokens with values are read from the live bindings in Figma when the
doc is drawn, so this file only carries names. Run: python3 scripts/build_component_docs.py [--check]
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from catalog import items  # noqa: E402
from version import VERSION  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
reg = json.load(open(os.path.join(ROOT, "generated/registry.json")))
reg = {c["name"]: c for c in (reg["components"] if isinstance(reg, dict) else reg)}
rows = [l.rstrip("\n").split("\t") for l in open(os.path.join(ROOT, "figma/core-components.tsv")).read().splitlines()[1:]]
tsv = {r[0]: r for r in rows}
cat = {i["name"]: i for i in items}
log = open(os.path.join(ROOT, "CHANGELOG.md")).read()
CORE = "1.27.0"
DATE = "1 Dec 2026"

ADDED = {  # components whose release is recorded by name in CHANGELOG
    ("27 Nov 2026", "Core 1.19.0"): ["Password field", "Card input", "Invoice"],
    ("27 Nov 2026", "Core 1.22.0"): ["Profile card", "File card", "Action panel", "Usage meter", "Task item", "Table cell", "Reactions", "Metric card", "Input group", "File field", "Avatar upload", "Theme toggle", "Notification panel", "Auth card"],
    ("27 Nov 2026", "Core 1.23.0"): ["Chart card", "Series stat", "List card"],
    ("27 Nov 2026", "Core 1.24.0"): ["Review summary", "Review card", "Pull quote", "Byline", "Proof chip", "Trust row", "Project card", "Post card", "Comparison card", "Deliverable row", "Inline CTA", "Table of contents", "Sticky CTA bar", "Work showcase section", "Alternatives section", "Deliverables section", "Guarantee section", "Reviews section", "Article header", "Article body", "Legal page"],
}
KIT_STUDY = ("Core 1.21.0 → 1.22.0", "Core 1.22.0 → 1.23.0")
AGENCY_STUDY = ("Core 1.23.0 → 1.24.0",)


def sentences(s):
    return [cap(p.strip().rstrip(".")) for p in re.split(r";\s*|\.\s+", s or "") if p.strip()]


def cap(s):
    return s[:1].upper() + s[1:] if s else s


def variant_rows(name):
    r = tsv[name]
    out = []
    if r[2] and r[2] != "-":
        for axis in r[2].split("; "):
            k, _, vals = axis.partition(":")
            vs = vals.split("/")
            note = "Only one per group" if k == "Value" and name in ("Radio",) else ""
            out.append([k, ", ".join(vs), vs[0], note])
    if r[3] and r[3] != "-":
        for p in re.findall(r"([^,()]+?) \((text|boolean|instance swap|slot)\)", r[3]):
            kind = {"text": "Text", "boolean": "Boolean", "instance swap": "Instance swap", "slot": "Slot"}[p[1]]
            out.append([p[0].strip(), kind, "", ""])  # defaults are read from Figma when drawn
    return out


def history(name):
    """Bullets in CHANGELOG that name the component, newest first: (system version, Core arrow or '', note)."""
    out = []
    for block in re.split(r"\n(?=## )", log):
        m = re.match(r"## ([0-9.]+) · ([^·]+) ·", block)
        if not m:
            continue
        for b in re.findall(r"^- (.+)$", block, re.M):
            longer = [o for o in tsv if o != name and o.startswith(name + " ")]
            hits = [m for m in re.finditer(r"(?<![A-Za-z])" + re.escape(name) + r"(?![a-z])", b) if not any(b.startswith(o, m.start()) for o in longer)]
            good = []
            for h in hits:
                sent_start = max(b.rfind(". ", 0, h.start()), b.rfind("; ", 0, h.start()), b.rfind(": ", 0, h.start()), -2) + 2
                lead = b[sent_start:h.start()]
                tail = b[h.end():h.end() + 12]
                if b[max(0, h.start() - 2):h.start()] == "· ":
                    continue
                listed = re.fullmatch(r"(?:[A-Z][\w-]*(?: [\w()-]+)*(?:, and |, | and ))*", lead) and re.search(r"\bnew\b|\bbuilt\b", b[max(0, sent_start - 220):sent_start], re.I) and not re.search(r"new (axes|axis|text propert|propert|tones?|modes?)", b[max(0, sent_start - 220):sent_start], re.I)
                if b.startswith("Code (C1)"):
                    good.append("Built in React with Code Connect and accessibility tests"); break
                if (re.search(r"\bNew\b|\bnew\b", lead) and not re.search(r"new (axes|axis|propert|tones?|modes?)", lead, re.I)) or listed:
                    continue  # "added" is taken from ADDED below, not guessed from list wording
                if lead.strip() == "" and re.match(r"\s(gains|loses|now|adds|keeps|uses|shows|is|has|moves|drops|becomes)\b|:|\s\(", tail):
                    sent = re.split(r"(?<=[.;])\s+", b[h.start():])[0].rstrip(".;")
                    good.append(sent if len(sent) <= 100 else sent[:97].rsplit(" ", 1)[0] + "…"); break
            if good:
                core = re.search(r"Core ([0-9.]+) → ([0-9.]+)", b)
                out.append((m.group(1), m.group(2).strip(), core.group(2) if core else "", good[0]))
                break
    return out


def reference(name, hist):
    kit = ADDED[("27 Nov 2026", "Core 1.22.0")] + ADDED[("27 Nov 2026", "Core 1.23.0")]
    if name in kit:
        return [["Reference kit, page study (name withheld, DEC-16)", "Rebuilt from Core parts and One tokens", "Same job, One look; no copied art or names"]]
    if name in ADDED[("27 Nov 2026", "Core 1.24.0")] or name == "Pricing card":
        return [["Agency website study (name withheld, DEC-16)", "Rebuilt as a One section or part", "Covers the same page need with One components"]]
    return [["None", "Built for One from its own tokens", "No outside reference file; DESIGN-LANGUAGE is the source"]]


def doc(name):
    c, r, g = cat.get(name, {}), reg.get(name, {}), tsv[name]
    a11y = r.get("accessibility", {})
    alts = [x for x in r.get("alternatives", []) if x != name]
    dos, donts = sentences(c.get("do")), sentences(c.get("dont"))
    hist = history(name)
    changelog = [[DATE, "Core " + CORE, "Own page and full doc (11 sections)"]]
    added = [(d, v) for (d, v), ns in ADDED.items() if name in ns]
    for ver, date, core, b in hist[:2]:
        short = re.sub(r"\*\*|`", "", b)
        changelog.append([date, ("Core " + core) if core else ("System " + ver), short])
    for d, v in added:
        changelog.append([d, v, "Added to Core"])
    code = r.get("code", {})
    ai = [f"Pick it for: {c.get('purpose', '').rstrip('.')}"]
    if dos:
        ai.append(dos[0])
    if alts:
        ai.append("Otherwise consider " + ", ".join(alts))
    ai.append("Code: <" + code.get("component", "") + "> from @one/ds" if code.get("status") == "implemented" else "Code: not built yet; build from tokens or ask for it")
    return {
        "name": name,
        "category": g[1],
        "purpose": c.get("purpose", r.get("purpose", "")),
        "meta": {"Status": "Stable", "Version": CORE, "Owner": "One DS", "Updated": DATE,
                 "Code": "React + Code Connect" if code.get("status") == "implemented" else "Planned"},
        "overview": [c.get("purpose", "").rstrip(".")] + [f"Use when: {d}" for d in dos[:2]] + [f"Do not use when: {d}" for d in donts[:2]] + ([f"Instead consider: {', '.join(alts)}"] if alts else []),
        "anatomy": [cap(p.strip()) for p in (c.get("anatomy") or r.get("anatomy", "")).split(" · ") if p.strip()],
        "variants": variant_rows(name),
        "states": c.get("states", ""),
        "do": dos[0] if dos else "Use it for its one job",
        "dont": donts[0] if donts else "Use it for another job",
        "content": ["Sentence case, plain words, no exclamation marks", "Sample copy uses invented local names (Seri Studio)"] + [d for d in dos[1:3]],
        "accessibility": [f"Role: {a11y.get('role', '')}", f"Name: {a11y.get('name', '')}", f"Keyboard: {a11y.get('keyboard', '')}", f"Announce: {a11y.get('announce', '')}", f"Target: {a11y.get('minTarget', 'platform/touch-target')}", "WCAG 2.2 AA: text 4.5:1, parts and focus 3:1 (GRD-09 to GRD-14)"],
        "reference": reference(name, hist),
        "ai": ai,
        "changelog": changelog,
        "key": g[4],
    }


def build():
    docs = [doc(n) for n in tsv]
    return {"version": VERSION, "core": CORE, "count": len(docs), "docs": docs}


if __name__ == "__main__":
    out = json.dumps(build(), indent=1, ensure_ascii=False)
    p = os.path.join(ROOT, "generated/component-docs.json")
    if "--check" in sys.argv:
        ok = os.path.exists(p) and open(p).read() == out
        print("component docs ok" if ok else "generated/component-docs.json is stale: run scripts/build_component_docs.py")
        sys.exit(0 if ok else 1)
    open(p, "w").write(out)
    print(f"{json.loads(out)['count']} component docs")
