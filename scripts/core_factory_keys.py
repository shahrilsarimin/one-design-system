"""Rewrite the key tables at the top of figma/js/30-core-factory.js from figma/library-keys.json.

K  = collection keys the factory loads (Theme, Space, Component, System, Viewport, Platform)
TS = every published text style (name -> key), so platform/* and responsive/* styles resolve
ES = effect styles (elevation/*, focus/halo)
Run after the library keys change (CI checks the file is up to date).
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
keys = json.load(open(os.path.join(ROOT, "figma", "library-keys.json")))
path = os.path.join(ROOT, "figma", "js", "30-core-factory.js")
src = open(path).read()

cols = ["Theme", "Space", "Component", "System", "Viewport", "Platform"]
k_line = "const K=[" + ",".join(f"'{keys['collections'][c]['key']}'" for c in cols) + "];"
ts_line = "const TS=" + json.dumps(keys["text"], separators=(",", ":")) + ";"
es_line = "const ES=" + json.dumps(keys["effect"], separators=(",", ":")) + ";"
comment = "// " + ", ".join(cols) + " collections (figma/library-keys.json, written by scripts/core_factory_keys.py). System holds border-width/*."

src = re.sub(r"^// Theme, Space, Component and System collections.*$|^// Theme, Space, Component, System.*$", comment, src, count=1, flags=re.M)
src = re.sub(r"^const K=\[.*\];$", k_line, src, count=1, flags=re.M)
src = re.sub(r"^const TS=\{.*\};$", ts_line, src, count=1, flags=re.M)
src = re.sub(r"^const ES=\{.*\};$", es_line, src, count=1, flags=re.M)
open(path, "w").write(src)
print(f"core factory: {len(cols)} collections, {len(keys['text'])} text styles, {len(keys['effect'])} effect styles")
