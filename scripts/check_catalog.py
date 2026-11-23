"""Fail unless every component set in figma/core-components.tsv appears in COMPONENTS.md under the
same name with exactly its Figma variant string, under the heading of its Figma page (category), and COMPONENTS.md
documents nothing that is not in Figma."""
import csv, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = list(csv.reader(open(os.path.join(ROOT, "figma", "core-components.tsv")), delimiter="\t"))[1:]
doc = open(os.path.join(ROOT, "COMPONENTS.md")).read()
entries = dict(re.findall(r"^- \*\*(.+?)\*\*:.*?Figma variants: `([^`]*)`", doc, re.M))
problems = []
for name, _page, variants, *_rest in rows:
    if name not in entries:
        problems.append(f"missing in COMPONENTS.md: {name}")
    elif entries[name] != variants:
        problems.append(f"variant mismatch for {name}: docs `{entries[name]}` vs Figma `{variants}`")
# Category check: each set sits under the "## <Figma page>" heading.
section, page_of = None, {}
for line in doc.splitlines():
    m = re.match(r"^## (.+)$", line)
    if m:
        section = m.group(1).strip()
    m = re.match(r"^- \*\*(.+?)\*\*:", line)
    if m and section:
        page_of[m.group(1)] = section
for name, page, *_rest in rows:
    if name in page_of and page_of[name] != page:
        problems.append(f"category mismatch for {name}: docs '{page_of[name]}' vs Figma page '{page}'")
pages = {r[1] for r in rows}
m = re.search(r"(\d+) categories", doc)
if m and int(m.group(1)) != len(pages):
    problems.append(f"COMPONENTS.md says {m.group(1)} categories, Figma has {len(pages)}")
extra = set(entries) - {r[0] for r in rows}
problems += [f"documented but not in Figma: {n}" for n in sorted(extra)]
print("\n".join(problems) if problems else f"COMPONENTS.md matches the Figma index: {len(rows)} sets")
sys.exit(1 if problems else 0)
