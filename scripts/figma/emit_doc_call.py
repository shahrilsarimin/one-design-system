"""Emit use_figma scripts for the component doc pages.
  python3 scripts/figma/emit_doc_call.py --store        -> script that stores the template + category map in the file
  python3 scripts/figma/emit_doc_call.py Radio Button   -> short script that runs the stored template for those components
"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
docs = {d["name"]: d for d in json.load(open(os.path.join(ROOT, "generated/component-docs.json")))["docs"]}
rows = [l.split("\t") for l in open(os.path.join(ROOT, "figma/core-components.tsv")).read().splitlines()[1:]]
reg = json.load(open(os.path.join(ROOT, "generated/registry.json")))
reg = {c["name"]: c for c in (reg["components"] if isinstance(reg, dict) else reg)}
A11Y = json.load(open(os.path.join(ROOT, "figma/doc-a11y-overrides.json")))
VIS = set(json.load(open(os.path.join(ROOT, "figma/doc-visual-donts.json")))["keep"])
FOLD = json.load(open(os.path.join(ROOT, "figma/doc-folds.json"))) if os.path.exists(os.path.join(ROOT, "figma/doc-folds.json")) else {}


def short(note):
    if note.count("(") > note.count(")"):
        note = note[:note.rindex("(")].rstrip(" ,;:")
    return note[:1].upper() + note[1:]


def compact(n):
    d, r = docs[n], reg.get(n, {})
    a = r.get("accessibility", {})
    ref = d["reference"][0][0]
    e = {"n": n, "p": d["purpose"], "a": [a.get("role", ""), a.get("name", ""), a.get("keyboard", ""), a.get("announce", "")],
         "alt": ", ".join(x for x in r.get("alternatives", []) if x != n), "c": 1 if r.get("code", {}).get("status") == "implemented" else 0,
         "r": 1 if ref.startswith("Reference kit") else 2 if ref.startswith("Agency") else 0,
         "h": [[x[0], x[1], short(x[2])] for x in d["changelog"][1:3]]}
    if n in VIS:
        e["v"] = 1
    if n == "Phone field":
        e["noUsage"] = 1
    if n in A11Y:
        e["a"] = A11Y[n]
    if n in FOLD:
        e["f"] = FOLD[n]
    return e


SECTIONS_ON_ONE_PAGE = True  # owner review: Sections stay together on the Sections page with small cards, not own pages
if sys.argv[1:] == ["--store"]:
    cats = {r[0]: r[1] for r in rows}
    js = "const CATS = " + json.dumps(cats, ensure_ascii=False) + ";\n" + open(os.path.join(ROOT, "scripts/figma/component_doc_page.js")).read()
    print("figma.root.setSharedPluginData('onedocs', 'js', " + json.dumps(js, ensure_ascii=False) + ");\nreturn figma.root.getSharedPluginData('onedocs', 'js').length;")
else:
    print("const DOCS = " + json.dumps([compact(n) for n in sys.argv[1:]], ensure_ascii=False, separators=(",", ":")) + ";\nconst AF = Object.getPrototypeOf(async function(){}).constructor;\nreturn await new AF('DOCS', figma.root.getSharedPluginData('onedocs', 'js'))(DOCS);")
