"""Compose the Figma Make kit guideline files from make-kit/guidelines + make-kit/styles.css.

Output: make-kit/kit-files/Guidelines.md, styles.md, tokens.md and components.md (the kit's guidelines folder),
setup-prepend.md (put first in the kit's setup.md), setup-append.md (appended to the kit's setup.md), and package-Guidelines.md / package-styles.css (the kit package
in src/Ds00Foundations). The kit has a fixed file set, so patterns and voice are folded in.
Run after build_tokens.py, build_tier_tokens.py, build_css.py, build_tokens_doc.py and catalog.py.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GD = os.path.join(ROOT, "make-kit", "guidelines")
OUT = os.path.join(ROOT, "make-kit", "kit-files")
os.makedirs(OUT, exist_ok=True)
rd = lambda n: open(os.path.join(GD, n)).read()
css = open(os.path.join(ROOT, "make-kit", "styles.css")).read()

import csv
import json
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from version import VERSION, MINOR  # noqa: E402
_rows = list(csv.DictReader(open(os.path.join(ROOT, "figma", "core-components.tsv")), delimiter="\t"))
_cat = json.load(open(os.path.join(ROOT, "tokens", "_catalog.json")))
N_COMPONENTS = len(_rows)
N_INDUSTRIES = sum(len(v) for v in _cat["industries"].values())
N_FRAMEWORKS = len(_cat["industries"])

RULES = """## Rule 1: ask before you build (no exceptions)
Your first reply to a new request is the checklist in "Before you build: confirm first" (in the Guidelines): one short question per line, each with a suggested default, and nothing else. Do not create or edit files, install packages, run builds or create versions until the person answers. Skip the questions only when their message says "use defaults" or "just build", or already answers every line; then say in one line which defaults you used.

## Rule 2: invented names only
Sample data never uses a real bank, e-wallet, fintech, card or payment network, fund, telco, utility, mall, retailer or employer name, logo or brand colour, even a well-known local one. Invent neutral names (for example "Seri Bank", "Kota Bank", "Lima Digital", "Kedai Runcit Ali") and mask account numbers (•4821). Real people's names are not used either.

"""
HEADER = """# Design System

This project uses the **One** design system (v{MINOR}). Read every file listed here in full before writing code.

{RULES}**MUST READ IN FULL**

- [Ds00Foundations Guidelines](../src/Ds00Foundations/guidelines/Guidelines.md) - DS · 00 Foundations guidelines (generated from the Figma library)
<!-- Link paths resolve inside the Figma Make kit, not in the source repo. -->
- `setup.md`: do this first, every time
- `styles.md`: the One CSS (light default, dark and high-contrast themes, viewport breakpoints, type and motion classes)
- `tokens.md`: every token with Light and Dark values, component tokens, viewport and platform tables
- `components.md`: the {n} components (exact Figma variant and property names), page recipes, flows, how to build a component that does not exist, and {i} industries in {f} frameworks
- The end of this file: **UI craft**, a compiled playbook for layout, type, colour, states, motion, platforms, accessibility, stress tests and review. Apply it to every screen; the One rules win where they differ.

## Step 0 (required before the first screen)
Follow `setup.md`. The package stylesheet is the One CSS: in a Make file add `import "@make-kits/one-ds/style.css";` last in `src/main.tsx`. Leave the theme **light** (white and stone); dark only when asked. One black primary pill per view, Geist Light headlines with a tertiary second sentence, Inter for UI, Lucide icons at 1.5 stroke, 8 px inside a decision and 24 px between decisions.
Use `--color-*`, `--space-*`, `--radius-*`, `--elevation-*`, `--layout-*`, `--motion-*` and the component tokens (`--button-*`, `--field-*`, `--card-*` …) plus the type classes (`.display-xl`, `.display-lg`, `.body-md`, `.numeric-xl` …). Never hardcode a value.
"""
HEADER = HEADER.replace("{RULES}", RULES).replace("{MINOR}", MINOR).replace("{n}", str(N_COMPONENTS)).replace("{i}", str(N_INDUSTRIES)).replace("{f}", str(N_FRAMEWORKS))

g = rd("Guidelines.md")
_type_names = []
for _m in re.finditer(r"^\.([a-z][a-z0-9-]*) \{[^}]*font-size", css, re.M):
    if _m.group(1) not in _type_names and not _m.group(1).startswith("one-"):
        _type_names.append(_m.group(1))
TYPE_CLASSES = ", ".join(f"`.{n}`" for n in _type_names)
g = g.split("\n", 1)[1] if g.startswith("# ") else g
voice = rd("voice.md").replace("# ", "## ", 1)
# UI craft playbook (skills/ui-design-craft): every heading moves down one level so it sits under the Guidelines.
craft = re.sub(r"^(#+) ", lambda m: "#" + m.group(1) + " ", rd("craft.md"), flags=re.M)
files = {
    "Guidelines.md": HEADER + rd("logo.md") + g + "\n\n" + voice + "\n\n" + craft,
    "styles.md": f"# styles: One CSS (v{MINOR})\n\nReference copy of the package stylesheet (`@make-kits/one-ds/style.css` in Make files, `src/Ds00Foundations/styles.css` in the kit) (generated by build_css.py). "
                 "Light is the `:root` default; `[data-theme=\"dark\"]` and `[data-theme=\"high-contrast\"]` only when asked. Viewport variables switch at 640 / 1024 / 1440. "
                 "Platform modifiers: `[data-platform=\"android\"]`, `[data-platform=\"web\"]`. Large text: `[data-text-size=\"large\"]`. "
                 "Reduced motion is automatic.\n\nType classes (read from the stylesheet): " + TYPE_CLASSES + ".\n\n```css\n" + css + "```\n",
    "setup-append.md": rd("setup-one.md"),
    "setup-prepend.md": RULES,
    "components.md": rd("components.md").rstrip() + "\n\n" + rd("patterns.md").replace("# Patterns", "# Patterns (flows)", 1),
    "tokens.md": rd("tokens.md"),
}
for n, c in files.items():
    open(os.path.join(OUT, n), "w").write(c)
    print(n, len(c))

# Package copies: Make reads the package folder first
pkg = files["Guidelines.md"].replace("(../src/Ds00Foundations/guidelines/Guidelines.md) - DS · 00 Foundations guidelines (generated from the Figma library)", "(../../../guidelines/Guidelines.md) - kit guidelines (same rules)").replace("`setup.md`", "`/guidelines/setup.md`").replace("`styles.md`", "`/guidelines/styles.md`").replace("`tokens.md`", "`/guidelines/tokens.md`").replace("`components.md`", "`/guidelines/components.md`")
open(os.path.join(OUT, "package-Guidelines.md"), "w").write(pkg)
open(os.path.join(OUT, "package-styles.css"), "w").write(css)
print("package-Guidelines.md", len(pkg), "package-styles.css", len(css))
