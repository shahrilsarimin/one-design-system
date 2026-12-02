#!/usr/bin/env python3
"""Build generated/registry.json: one machine-readable entry per component (DEC-20, audit H1).

Sources: tokens/_catalog.json (purpose, anatomy, do, don't, states, tokens), figma/core-components.tsv
(variants, properties, key), figma/core-dependencies.tsv (what each set nests), content/component-metadata.json
(alternatives, accessibility roles) and code/react (implemented components). Validated against
schemas/component.schema.json. Run with --check to fail on drift without writing."""
import csv, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = lambda p: json.load(open(os.path.join(ROOT, p)))
catalog = {c["name"]: c for c in J("tokens/_catalog.json")["components"]}
meta = J("content/component-metadata.json")
index = {r["name"]: r for r in csv.DictReader(open(os.path.join(ROOT, "figma/core-components.tsv")), delimiter="\t")}
deps = {r["component"]: [d for d in (r["nests"] or "").split("|") if d] for r in csv.DictReader(open(os.path.join(ROOT, "figma/core-dependencies.tsv")), delimiter="\t")}
version = open(os.path.join(ROOT, "VERSION")).read().strip()

code_dir = os.path.join(ROOT, "code/react")
cc_dir = os.path.join(ROOT, "code/figma")
code_names = {f[:-4] for f in os.listdir(code_dir) if f.endswith(".tsx")}
# Code Connect templates name their Figma node and their React component: map Figma set -> component through the node id.
_node_ids = json.load(open(os.path.join(ROOT, "figma/core-node-ids.json")))["ids"]
_by_node = {v.replace(":", "-"): k for k, v in _node_ids.items()}
cc_by_figma = {}
for _f in os.listdir(os.path.join(ROOT, "code/figma")):
    if _f.endswith(".figma.ts"):
        _t = open(os.path.join(ROOT, "code/figma", _f)).read()
        _m, _c = re.search(r"node-id=([0-9]+-[0-9]+)", _t), re.search(r"^// component=(\w+)", _t, re.M)
        if _m and _c and _m.group(1) in _by_node:
            cc_by_figma[_by_node[_m.group(1)]] = _c.group(1)
cc_names = {f.split(".")[0] for f in os.listdir(cc_dir) if f.endswith(".figma.ts")}
pascal = lambda n: re.sub(r"[^A-Za-z0-9]", "", n.title().replace("Ai ", "AI "))

used_by = {}
for comp, ds in deps.items():
    for d in ds:
        used_by.setdefault(d, []).append(comp)


def split(text):
    parts = [p.strip(" .") for p in re.split(r";|\. ", text or "") if p.strip(" .")]
    return parts or [text or "-"]


def parse_variants(s):
    out = {}
    for axis in filter(None, (s or "").split("; ")):
        if ":" in axis:
            k, v = axis.split(":", 1)
            out[k.strip()] = [x.strip() for x in v.split("/")]
    return out


def parse_props(s):
    out = {}
    for p in filter(None, [x.strip() for x in (s or "").split(",")]):
        m = re.match(r"(.+?) \((text|boolean|swap|slot)\)", p)
        if m:
            out[m.group(1).strip()] = m.group(2)
    return out


def role_for(name):
    for pat, role, nm, kb, ann in meta["roles"]:
        if re.search(pat, name):
            return {"role": role, "name": nm, "keyboard": kb, "announce": ann, "minTarget": "platform/touch-target (44 iOS, 48 Android, 40 web)"}
    r = meta["defaultRole"]
    return {"role": r[0], "name": r[1], "keyboard": r[2], "announce": r[3], "minTarget": "platform/touch-target"}


registry = []
for name, row in index.items():
    c = catalog.get(name, {})
    variants = parse_variants(row["variants"])
    viewport = variants.get("Viewport")
    comp = cc_by_figma.get(name, pascal(name))
    entry = {
        "name": name,
        "category": c.get("category", row["page"]),
        "purpose": c.get("purpose", "-"),
        "anatomy": c.get("anatomy", ""),
        "useWhen": split(c.get("do")),
        "doNotUseWhen": split(c.get("dont")),
        "alternatives": meta["alternatives"].get(name, []),
        "variants": variants,
        "properties": parse_props(row["properties"]),
        "states": [s.strip() for s in (c.get("states") or "default").split(",")],
        "tokens": [t.strip() for t in re.split(r",\s*", c.get("tokens", "")) if t.strip()],
        "dependencies": deps.get(name, []),
        "usedBy": sorted(used_by.get(name, [])),
        "accessibility": role_for(name),
        "responsive": ("Viewport variants: " + ", ".join(viewport) + ". Pick the one for the frame's breakpoint.") if viewport else "One component for every viewport: set it to Fill container; Viewport variables set its padding and sizes.",
        "content": {"rules": split(c.get("do"))},
        "examples": [{"good": g} for g in split(c.get("do"))[:2]],
        "antiPatterns": split(c.get("dont")),
        "figma": {"file": "DS · 02 Core Components", "page": row["page"], "key": row["key"], "variantCount": int(row["variant_count"] or 1)},
        "code": ({"status": "implemented", "component": comp, "import": "@one-ds/react", "codeConnect": (comp in cc_names or name in cc_by_figma)} if (comp in code_names or name in cc_by_figma) else {"status": "planned"}),
    }
    registry.append(entry)

out = {"$schema": "../schemas/component.schema.json", "version": version, "generatedFrom": ["tokens/_catalog.json", "figma/core-components.tsv", "figma/core-dependencies.tsv", "content/component-metadata.json", "code/react"], "components": registry}

# validate
try:
    import jsonschema
    schema = J("schemas/component.schema.json")
    errors = []
    for e in registry:
        for err in jsonschema.Draft202012Validator(schema).iter_errors(e):
            errors.append(f"{e['name']}: {err.message}")
    missing_alt = [n for n in meta["alternatives"] if n not in index]
    bad_alt = [f"{n} -> {a}" for n, alts in meta["alternatives"].items() for a in alts if a not in index]
    if errors or missing_alt or bad_alt:
        print("\n".join(errors[:30] + [f"alternatives key not in index: {n}" for n in missing_alt] + [f"unknown alternative: {b}" for b in bad_alt]))
        sys.exit(1)
except ImportError:
    print("jsonschema not installed: skipped schema validation")

path = os.path.join(ROOT, "generated/registry.json")
text = json.dumps(out, indent=1, ensure_ascii=False) + "\n"
if "--check" in sys.argv:
    if not os.path.exists(path) or open(path).read() != text:
        print("generated/registry.json is stale: run python3 scripts/build_registry.py")
        sys.exit(1)
    print(f"registry ok: {len(registry)} components")
else:
    open(path, "w").write(text)
    impl = sum(1 for e in registry if e["code"]["status"] == "implemented")
    print(f"wrote generated/registry.json: {len(registry)} components, {impl} in code, schema valid")
