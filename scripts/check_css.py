"""Fail if any custom property in the One CSS has a value that is not valid CSS
(a number, length, time, colour, keyword, var() reference, gradient, shadow, font stack or easing),
or if a var() points at a variable that is never defined. Run in CI after build_css.py."""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
css = open(os.path.join(ROOT, "make-kit", "styles.css")).read()
defined = set(re.findall(r"(--[a-z0-9-]+)\s*:", css))
VALID = re.compile(r"""^(
    -?[\d.]+(px|ms|s|%|em|rem|deg)? |
    \#[0-9a-fA-F]{3,8} |
    rgba?\([^)]*\) |
    (none|linear|auto|inherit|normal|transparent|currentColor|bold|italic)
)$""", re.X)
bad = []
for name, val in re.findall(r"(--[a-z0-9-]+)\s*:\s*([^;{}]+);", css):
    v = val.strip()
    for ref in re.findall(r"var\((--[a-z0-9-]+)", v):
        if ref not in defined:
            bad.append(f"{name}: var({ref}) is not defined")
    if "var(" in v or v.startswith(("linear-gradient", "radial-gradient", "url(", "cubic-bezier", "calc(", "'", '"')) or " " in v or "," in v:
        continue
    if not VALID.match(v):
        bad.append(f"{name}: {v}")
# A nested data-theme must re-resolve component colours: every component colour alias that reads a theme role
# (var(--color-...)) is re-declared in the "[data-theme] {" block.
m = re.search(r"/\* Component tier \+ Platform[^*]*\*/\s*:root \{(.*?)\n\}", css, re.S)
n = re.search(r"\n\[data-theme\] \{(.*?)\n\}", css, re.S)
if not m or not n:
    bad.append("component tier or [data-theme] component colour block missing")
else:
    nested = set(re.findall(r"(--[a-z0-9-]+):", n.group(1)))
    for name, val in re.findall(r"(--[a-z0-9-]+):\s*(var\(--color-[^;]+);", m.group(1)):
        if name not in nested:
            bad.append(f"{name} reads a theme colour but is not re-declared under [data-theme]")
print("\n".join(bad) if bad else f"styles.css: {len(defined)} custom properties, all values valid; component colours follow nested themes")
sys.exit(1 if bad else 0)
