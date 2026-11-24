"""Generate make-kit/guidelines/tokens.md from the token source (tokens/*.json), so the Make docs
never drift from Figma. Run after build_tokens.py."""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = lambda n: json.load(open(os.path.join(ROOT, "tokens", n)))
roles, pal, typ = T("_semantic-roles.json"), T("_resolved-palette.json"), T("_type.json")
comp, vp, plat = T("_component.json"), T("_viewport.json"), T("_platform.json")
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from version import VERSION, MINOR  # noqa: E402


BRAND_ROLES = T("_brands.json")["One"]["roles"]
THEMES = {"light": 0, "dark": 1, "high-contrast": 2}


def hexof(ref, theme="light"):
    """Resolve a palette reference (neutral.1000) or a brand role (role.primary) to its hex value."""
    if not isinstance(ref, str) or "." not in ref:
        return str(ref)
    fam, step = ref.split(".", 1)
    if fam == "role" and step in BRAND_ROLES:
        return hexof(BRAND_ROLES[step][THEMES[theme]], theme)
    return pal.get(fam, {}).get(step, ref)


css = lambda name: "--" + name.replace("/", "-")
L = [f"# Tokens (v{VERSION})", "",
     "Hierarchy: **Primitives** (raw values, hidden) → **Brand** (One) → **Theme** roles (Light default · Dark · High contrast) → **Component** tokens. "
     "Modifiers: **Viewport** (Mobile · Tablet · Laptop · Desktop), **Platform** (iOS · Android · Web), **Density**, **Typography** (Default · Large text), **Motion** (Standard · Expressive · Reduced).",
     "Use the highest tier that fits: component token → theme role → never a primitive. CSS variable = token path with `/` replaced by `-` and a `--` prefix (`color/surface/base` → `--color-surface-base`).", "",
     "## Colour roles", "", "| CSS variable | Light | Dark | Use |", "|---|---|---|---|"]
for k, v in roles.items():
    if k.startswith("dataviz/sequential") or k.startswith("dataviz/diverging"):
        continue
    L.append(f"| `{css('color/' + k)}` | {hexof(v['light'], 'light')} | {hexof(v['dark'], 'dark')} | {v['description']} |")
L += ["", "Sequential (heatmaps): `--color-dataviz-sequential-1…5` (sky ramp, low → high). Diverging: `--color-dataviz-diverging-1…5`.", "",
      "## Component tokens", "", "| CSS variable | Value | Use |", "|---|---|---|"]
for k, v in comp.items():
    val = v[1]
    if isinstance(val, str) and val.startswith('#'):
        shown = val
    elif isinstance(val, str) and val.startswith('color/') and val.split('/')[1] in pal:
        shown = hexof(val.split('/', 1)[1].replace('/', '.'))  # primitives are not CSS variables: show the hex
    elif isinstance(val, str) and val.startswith('color/'):
        shown = 'var(' + css(val) + ')'
    elif isinstance(val, str):
        shown = 'var(' + css({"radius/control": "radius/pill"}.get(val, val)) + ')'
    else:
        shown = val
    L.append(f"| `{css(k)}` | {shown} | {v[2]} |")
L += ["", "## Viewport (responsive)", "", "| CSS variable | Mobile | Tablet | Laptop | Desktop | Foldable | Use |", "|---|---|---|---|---|---|---|"]
for k, v in vp.items():
    L.append(f"| `{css(k)}` | {v[0]} | {v[1]} | {v[2]} | {v[3]} | {v[6] if len(v) > 6 else '–'} | {v[5]} |")
L += ["", "Breakpoints: Tablet ≥ 640, Laptop ≥ 1024, Desktop ≥ 1440 (the stylesheet switches these variables in media queries). Foldable (iPhone Duo inner display, 669) is opt-in: `data-viewport=\"foldable\"`.", "",
      "### Variant switching (Figma)", "", "| Variable | Mobile | Tablet | Laptop | Desktop | Foldable | Use |", "|---|---|---|---|---|---|---|"]
import json as _json, os as _os
_vsw = _json.load(open(_os.path.join(_os.path.dirname(__file__), "..", "tokens", "_viewport-switch.json")))
for k, (_vt, vals, d) in _vsw.items():
    if k.startswith("platform/"):
        L.append(f"| `{k}` (Platform) | {' / '.join(map(str, vals))} | | | | | {d} |")
    else:
        L.append(f"| `{k}` | " + " | ".join(map(str, vals)) + f" | {d} |")
L += ["", "Bind an instance's Viewport property to a `viewport/variant/*` variable, then set the instance's own Viewport mode to Auto (clear it): templates and sections carry an explicit mode on each variant, and an instance inherits it unless cleared.", "",
      "## Platform", "", "| CSS variable | iOS | Android | Web | Use |", "|---|---|---|---|---|"]
for k, v in plat.items():
    L.append(f"| `{css(k)}` | {v[0]} | {v[1]} | {v[2]} | {v[4]} |")
FONT = {"display": "Geist", "expressive": "Geist", "body": "Inter", "mono": "Geist Mono", "numeric": "Geist"}
L += ["", "## Type (class = style name with `/` → `-`)", "", "| Class | Font | Weight | Size / line | Use |", "|---|---|---|---|---|"]
for k, v in typ.items():
    L.append(f"| `.{k.replace('/', '-')}` | {FONT.get(v['font'], v['font'])} | {v['weight']} | {v['size']}/{v['lh']} | {v['desc']} |")
L += ["", "## System (layering, opacity, borders)", "", "| CSS variable | Value | Use |", "|---|---|---|"]
_sysj = json.load(open(os.path.join(ROOT, "tokens", "_system.json")))
for _k, _t in _sysj.items():
    if _k.startswith(("z/", "opacity/", "border-width/")):
        L.append(f"| `{css(_k)}` | {_t['value']} | {_t.get('desc', '')} |")
L += ["", "Layer device frames and overlays with these: `--z-sticky` (status and tab bars), `--z-overlay` (scrim), `--z-modal` (sheets), `--z-toast` (toasts, home indicator above them).", ""]
L += ["", "## Space, radius, elevation, motion", "",
      "Space (4 px base): `--space-inset-{2xs 2, xs 4, sm 8, compact 12, md 16, card 20, lg 24, xl 32}` · `--space-stack-{2xs 2, xs 4, tight 6, sm 8, related 12, md 16, lg 24, group 32, xl 40, 2xl 48}` · "
      "`--space-inline-{xs 4, icon 6, sm 8, md 12, lg 16, xl 24}` · `--space-layout-{sm 32, md 48, lg 64, xl 96, 2xl 120, hero 160}`.",
      "Radius: `--radius-xs 2` (kbd) · `--radius-sm 4` (badges, checkboxes) · `--radius-md 8` (menu items, nav items, tiles, tooltips) · `--radius-field 12` (inputs) · `--radius-lg 16` (cards) · `--radius-xl 20` (media, feature cards, popovers of AI) · `--radius-2xl 24` (hero panels, sheets, dialogs) · `--radius-pill` (buttons, chips, search, switches, avatars).",
      "Elevation: `--elevation-0` none · `--elevation-1` 0.5 px hairline ring (cards, secondary buttons) · `--elevation-2` menus, popovers, tooltips · `--elevation-3` dialogs, toasts, command palette · `--elevation-4` bottom sheets and drawers (upward shadow).",
      "Motion: standard `cubic-bezier(.4,0,.2,1)` 150 ms (hover, press) · emphasized `cubic-bezier(.15,.5,.5,1)` 300 ms (sheets, reveals) · decelerate (enter) · accelerate (exit). Reduced motion swaps to opacity only.", ""]
out = os.path.join(ROOT, "make-kit", "guidelines", "tokens.md")
open(out, "w").write("\n".join(L) + "\n")
print("tokens.md", len("\n".join(L)), "chars,", len(roles), "roles,", len(comp), "component tokens")
