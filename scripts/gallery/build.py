import json, os, re, subprocess, datetime, glob
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ids = json.load(open(f"{R}/figma/core-node-ids.json"))["ids"]
names = list(ids.keys())
done = {}
for f in glob.glob(f"{R}/code/figma/*.figma.ts"):
    src = open(f).read()
    m = re.search(r"node-id=(\d+)-(\d+)", src)
    if not m: continue
    nid = f"{m.group(1)}:{m.group(2)}"
    c = re.search(r"^// component=(\w+)", src, re.M)
    for n, v in ids.items():
        if v == nid: done[n] = c.group(1) if c else os.path.basename(f).replace(".figma.ts", "")
# some React exports differ from file name (e.g. Radio holds RadioGroup); keep file name as export guess
os.makedirs("/tmp/gallery", exist_ok=True)
stamp = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).strftime("%d %b %Y, %H:%M")
subprocess.run([f"{R}/code/node_modules/.bin/esbuild", f"{R}/scripts/gallery/entry.tsx", "--bundle", "--minify", "--format=iife",
  "--jsx=automatic", 
  "--log-level=error", "--define:process.env.NODE_ENV=\"production\"", f"--outfile=/tmp/gallery/app.js", f"--resolve-extensions=.tsx,.ts,.js",
  f"--tsconfig={R}/code/tsconfig.json"], check=True, cwd=f"{R}/code", env={**os.environ, "NODE_PATH": f"{R}/code/node_modules"}, capture_output=False)
css = open(f"{R}/make-kit/styles.css").read()
js = open("/tmp/gallery/app.js").read().replace("</script", "<\\/script")
html = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>One DS · Code Connect progress</title>
<style>{css}</style><style>body{{margin:0;background:var(--color-surface-canvas,var(--color-surface-base));color:var(--color-text-primary);font-family:var(--font-family-sans,Geist,system-ui,sans-serif)}}</style></head>
<body><div id="root"></div><script>window.__G={json.dumps({"ALL":names,"DONE":done,"STAMP":stamp})};</script><script>{js}</script></body></html>"""
open("/tmp/gallery/index.html", "w").write(html)
print(len(done), "of", len(names), round(len(html)/1024), "KB")
