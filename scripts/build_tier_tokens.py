"""Write the Platform, Viewport and Component tiers as W3C DTCG token files.

Run after build_tokens.py: python3 scripts/build_tier_tokens.py
Outputs tokens/platform.{ios,android,web}.tokens.json, tokens/viewport.{mobile,tablet,laptop,desktop}.tokens.json
and tokens/component.tokens.json (aliases into the Theme roles, e.g. {color.action.primary.bg}).
"""
import json
import os
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from version import VERSION, MINOR  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, "tokens")


def put(tree, path, leaf):
    node = tree
    parts = path.split("/")
    for p in parts[:-1]:
        node = node.setdefault(p, {})
    node[parts[-1]] = leaf


def dim(v, scope):
    if scope == "" or isinstance(v, str):
        return {"$type": "number", "$value": v}
    return {"$type": "dimension", "$value": f"{v}px"}


def write(name, tree):
    tree = {"$extensions": {"one.version": VERSION}, **tree}
    with open(os.path.join(T, name), "w") as f:
        json.dump(tree, f, indent=2)


plat = json.load(open(os.path.join(T, "_platform.json")))
for i, mode in enumerate(["ios", "android", "web"]):
    tree = {"$description": f"One DS platform tier · {mode} (DEC-15)"}
    for k, v in plat.items():
        leaf = dim(v[i], v[3])
        leaf["$description"] = v[4]
        put(tree, k, leaf)
    _psw = json.load(open(os.path.join(T, "_viewport-switch.json"))).get("platform/name")
    if _psw:
        put(tree, "platform/name", {"$type": "string", "$value": _psw[1][i], "$description": _psw[2]})
    write(f"platform.{mode}.tokens.json", tree)

vp = json.load(open(os.path.join(T, "_viewport.json")))
vsw = json.load(open(os.path.join(T, "_viewport-switch.json")))
for i, mode in enumerate(["mobile", "tablet", "laptop", "desktop", "foldable"]):
    tree = {"$description": f"One DS viewport tier · {mode} (breakpoints 640 / 1024 / 1440; foldable = iPhone Duo inner display, 669)"}
    col = 6 if mode == "foldable" else i
    for k, v in vp.items():
        leaf = dim(v[col], v[4])
        leaf["$description"] = v[5]
        put(tree, k, leaf)
    for k, (typ, vals, desc) in vsw.items():
        if k.startswith("platform/"):
            continue
        leaf = {"$type": "string", "$value": vals[i]} if typ == "STRING" else dim(vals[i], "WIDTH_HEIGHT")
        leaf["$description"] = desc
        put(tree, k, leaf)
    write(f"viewport.{mode}.tokens.json", tree)

comp = json.load(open(os.path.join(T, "_component.json")))
tree = {"$description": "One DS component tier: colour values alias Theme roles; sizes alias Radius and Space tokens where one exists, otherwise px values"}
for k, (typ, val, desc) in comp.items():
    if typ == "COLOR" and isinstance(val, str) and val.startswith("#"):
        leaf = {"$type": "color", "$value": val}
    elif typ == "COLOR" and isinstance(val, str):
        leaf = {"$type": "color", "$value": "{" + val.replace("/", ".") + "}"}
    elif isinstance(val, str):
        leaf = {"$type": "dimension", "$value": "{" + val.replace("/", ".") + "}"}
    else:
        leaf = {"$type": "dimension", "$value": f"{val}px"}
    leaf["$description"] = desc
    put(tree, k, leaf)
write("component.tokens.json", tree)

ptype = json.load(open(os.path.join(T, "_platform-type.json")))
tree = {"$description": "One DS platform system styles: device chrome only (status bars, keyboards, browser bars)"}
for k, (fam, wt, fs, lh, ls, desc) in ptype.items():
    put(tree, k, {"$type": "typography", "$value": {"fontFamily": fam, "fontWeight": wt, "fontSize": f"{fs}px", "lineHeight": round(lh / fs, 3), "letterSpacing": f"{ls}px"}, "$description": desc})
rtype = json.load(open(os.path.join(T, "_responsive-type.json")))
for k, (base, size, line, desc) in rtype.items():
    put(tree, k, {"$type": "typography", "$value": {"fontFamily": "{font.display}" if base != "body/lg" else "{font.body}", "fontSize": "{" + size.replace("/", ".") + "}", "lineHeight": "{" + line.replace("/", ".") + "}"}, "$description": desc + f" Base style {base}; size and line height follow the Viewport tier."})
write("type.platform-responsive.tokens.json", tree)
print("tier tokens: 3 platform, 5 viewport, 1 component, 1 platform and responsive type file")
