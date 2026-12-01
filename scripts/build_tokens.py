"""One Design System: build DTCG token files and check contrast.

Run: python3 scripts/build_tokens.py
Outputs tokens/*.tokens.json, tokens/_*.json (inputs for the Figma sync) and tokens/contrast-report.md

The version comes from the VERSION file. Language: calm, disciplined, light first (DEC-16):
white and stone surfaces, black primary pill (recoloured by the Brand theme), Geist / Inter, electric for live state and focus, sky for info,
Lucide icons (DEC-17). Exits non-zero when any contrast pair fails. History is in CHANGELOG.md.
"""
import colorsys
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "tokens")
os.makedirs(OUT, exist_ok=True)
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from version import VERSION, MINOR  # noqa: E402

STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
LIGHT = {50: 0.965, 100: 0.925, 200: 0.85, 300: 0.75, 400: 0.64, 500: 0.55,
         600: 0.46, 700: 0.38, 800: 0.30, 900: 0.22, 950: 0.14}


def hex_to_hls(h):
    h = h.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return colorsys.rgb_to_hls(r, g, b)


def to_hex(r, g, b):
    return "#{:02X}{:02X}{:02X}".format(round(r * 255), round(g * 255), round(b * 255))


# OKLCH ramps: fixed perceptual lightness per step so contrast is predictable across hues.
OK_L = {50: 0.975, 100: 0.945, 200: 0.89, 300: 0.815, 400: 0.73, 500: 0.645, 600: 0.545, 700: 0.47, 800: 0.40, 900: 0.32, 950: 0.24}
OK_C = {50: 0.18, 100: 0.3, 200: 0.5, 300: 0.75, 400: 0.95, 500: 1.0, 600: 0.95, 700: 0.85, 800: 0.72, 900: 0.6, 950: 0.45}


def _srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _lin_to_srgb(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055


def hex_to_oklch(h):
    import math
    h = h.lstrip("#")
    r, g, b = (_srgb_to_lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4))
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (x ** (1 / 3) for x in (l, m, s))
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(A, B), math.atan2(B, A)


def oklch_to_rgb(L, C, H):
    import math
    A, B = C * math.cos(H), C * math.sin(H)
    l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
    m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
    s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    b = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return r, g, b


def ramp_from(anchor, pin=None):
    """OKLCH ramp keeping the anchor hue and chroma; the anchor hex is pinned at step `pin`."""
    _, C0, H = hex_to_oklch(anchor)
    out = {}
    for s in STEPS:
        c = C0 * OK_C[s]
        while True:
            rgb = oklch_to_rgb(OK_L[s], c, H)
            if all(-0.0005 <= v <= 1.0005 for v in rgb) or c < 0.001:
                break
            c *= 0.96
        out[s] = to_hex(*(_lin_to_srgb(min(1, max(0, v))) for v in rgb))
    if pin:
        out[pin] = anchor.upper()
    return out


# ---------- primitives: the One palette ----------
PALETTE = {
    # v1.0.0 (DEC-16): calm warm stone neutrals + true black for dark. Chosen values:
    # text #000, secondary #777169, tertiary #A59F97, stone #F5F3F1 / #EBE8E4,
    # hairline #E5E5E5, ink #1F1F1F / #191C1F.
    "neutral": {0: "#FFFFFF", 50: "#FDFCFC", 100: "#F5F3F1", 200: "#EBE8E4", 300: "#E5E2DD", 400: "#A59F97",
                450: "#8C867E", 500: "#777169", 550: "#68635C", 600: "#57534E", 650: "#4A4641", 700: "#44403B",
                750: "#2E2B28", 800: "#1F1F1F", 850: "#191C1F", 900: "#141414", 950: "#0B0B0B", 975: "#050505",
                1000: "#000000"},
    "green": ramp_from("#1FA35B", 600),    # success, synced, money in
    "red": ramp_from("#F41A2F", 500),      # One red: real failure only
    "amber": ramp_from("#F5A524", 400),    # attention
    "electric": ramp_from("#0447FF", 600), # One electric blue: live states and the focus ring
    "ember": ramp_from("#FF4704", 500),    # One ember orange: brand moments, gradients
    "cyan": ramp_from("#4CC9F0", 300),
    "magenta": ramp_from("#F72585", 500),
    "blue": ramp_from("#0A59D2", 600),
    "violet": ramp_from("#8B5CF6", 500),
    "lilac": ramp_from("#C9A7FF", 300),    # mesh gradient mid tone
    "sky": ramp_from("#0284C7", 600),      # light sky blue: info feedback and the sequential data ramp (electric stays for live state)
    "teal": ramp_from("#14A3A3", 500),
    "plum": ramp_from("#8E4FD6", 600),
}
PALETTE["brand"] = dict(PALETTE["neutral"])  # legacy key: One is a mono brand
PALETTE["mint"] = dict(PALETTE["green"])

# ---------- brand (single) + platforms ----------
# One is ONE brand (since 0.5.0). Differences live in the Platform collection (iOS, Android, Web), not in brands (DEC-15).
# Brand collection modes. Each brand maps its ramp and fonts; Theme aliases brand/* so every
# component, slide, poster and merch template switches brand by changing one mode.
# role -> (light, dark, high contrast) primitive refs. Theme aliases these Brand role variables,
# so a mono brand (white action on dark) and a hue brand (blue action) both work.
def hue_roles(r, a):
    return {"primary": (f"{r}.600", f"{r}.300", f"{r}.800"), "primary-hover": (f"{r}.700", f"{r}.200", f"{r}.900"),
            "primary-pressed": (f"{r}.800", f"{r}.100", f"{r}.950"), "on-primary": ("neutral.0", "neutral.950", "neutral.0"),
            "link": (f"{r}.600", f"{r}.300", f"{r}.800"), "focus": (f"{r}.600", f"{r}.300", f"{r}.800"),
            "text-brand": (f"{r}.700", f"{r}.300", f"{r}.800"), "surface-brand": (f"{r}.50", f"{r}.950", "neutral.0")}


MONO_ROLES = {"primary": ("neutral.1000", "neutral.0", "neutral.1000"), "primary-hover": ("neutral.800", "neutral.200", "neutral.900"),
              "primary-pressed": ("neutral.700", "neutral.300", "neutral.800"), "on-primary": ("neutral.0", "neutral.1000", "neutral.0"),
              "link": ("neutral.1000", "neutral.0", "neutral.1000"), "focus": ("electric.600", "electric.400", "electric.800"),
              "text-brand": ("neutral.550", "neutral.400", "neutral.800"), "surface-brand": ("neutral.100", "neutral.850", "neutral.0"),
              "data": ("neutral.1000", "neutral.0", "neutral.1000")}


def theme_roles(r, data_hue=True):
    """Hue theme (1.12, DEC-19): the primary pill, selected chips, links, eyebrows and (where the hue is not
    already a categorical series) chart series 1 take the theme hue. Focus stays electric in every theme."""
    roles = hue_roles(r, r)
    roles["link"] = (f"{r}.700", f"{r}.300", f"{r}.800")
    roles["focus"] = ("electric.600", "electric.400", "electric.800")
    roles["data"] = (f"{r}.600", f"{r}.400", f"{r}.800") if data_hue else ("neutral.1000", "neutral.0", "neutral.1000")
    return roles


def theme(accent, desc, roles):
    return {"ramp": "neutral", "accent": accent, "display": "Geist", "body": "Inter", "expressive": "Geist",
            "radius": 16, "control": 9999, "desc": desc, "roles": roles}


# Brand collection modes = colour themes (1.12, DEC-19). The material (warm stone surfaces, Geist and Inter, pills,
# radii) never changes; a theme changes the primary action, selection, links, eyebrows, the brand surface and
# chart series 1. The first mode is the default.
BRANDS = {
    "One": theme("electric", "Default theme. Black pills on warm stone; electric only for focus and live state.", dict(MONO_ROLES)),
    "Electric": theme("electric", "Electric blue primary pills, selected chips, links, eyebrows and chart series 1 on warm stone.",
                      theme_roles("electric")),
    "Ember": theme("ember", "Warm orange theme from the One gradient. Chart series 1 stays ink because ember is categorical series 4.",
                   theme_roles("ember", data_hue=False)),
    "Lilac": theme("lilac", "Soft purple theme from the One gradient. Chart series 1 stays ink because lilac is categorical series 3.",
                   theme_roles("lilac", data_hue=False)),
    "Violet": theme("violet", "Vivid purple theme for campaigns and white-label products.", theme_roles("violet")),
    "Teal": theme("teal", "Green-blue theme for calm, money-in products. Chart series 1 stays ink because teal is categorical series 2.",
                  theme_roles("teal", data_hue=False)),
    "Magenta": theme("magenta", "Pink theme for consumer and lifestyle products.", theme_roles("magenta")),
}
ROLE_NAMES = ["primary", "primary-hover", "primary-pressed", "on-primary", "link", "focus", "text-brand", "surface-brand", "data"]


def tok(value, ttype, desc=None, ext=None):
    t = {"$type": ttype, "$value": value}
    if desc:
        t["$description"] = desc
    if ext:
        t["$extensions"] = ext
    return t


def ref(path):
    return "{" + path + "}"


primitives = {"color": {}}
for name, r in PALETTE.items():
    primitives["color"][name] = {str(k): tok(v, "color") for k, v in r.items()}
primitives["space"] = {str(v): tok(f"{v}px", "dimension") for v in [0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160]}
primitives["radius"] = {k: tok(f"{v}px", "dimension") for k, v in
                        {"0": 0, "2": 2, "4": 4, "8": 8, "10": 10, "12": 12, "16": 16, "20": 20, "24": 24, "32": 32, "full": 9999}.items()}
primitives["font-size"] = {str(v): tok(f"{v}px", "dimension") for v in [12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64]}
primitives["duration"] = {str(v): tok(f"{v}ms", "duration") for v in [0, 50, 100, 150, 200, 300, 400, 500, 700, 1000]}
primitives["easing"] = {
    "standard": tok([0.4, 0.0, 0.2, 1.0], "cubicBezier", "Hover, colour and small state changes"),
    "decelerate": tok([0.0, 0.0, 0.2, 1.0], "cubicBezier", "Elements entering, scroll reveals"),
    "accelerate": tok([0.4, 0.0, 1.0, 1.0], "cubicBezier", "Elements leaving"),
    "emphasized": tok([0.15, 0.5, 0.5, 1.0], "cubicBezier", "standard curve: page transitions, sheets, carousels (300ms)"),
    "linear": tok([0.0, 0.0, 1.0, 1.0], "cubicBezier", "Progress and loaders only"),
}

# Deep gradient bases (Foundations 1.18): saturated base of each Gradient Deep tone, identical in every theme.
GRADIENT_DEEP = {"indigo": "#3830A0", "sunset": "#C04512", "ocean": "#1E3392", "forest": "#10401F", "berry": "#9D145E"}
# Blossom (Foundations 1.19): pale pink base of the default Gradient tone, identical in every theme; only ink text sits on it.
GRADIENT_BLOSSOM = "#FFE3F7"

brand_tokens = {}
for bname, b in BRANDS.items():
    tree = {"brand": {str(s): tok(ref(f"color.{b['ramp']}.{s}"), "color") for s in STEPS},
            "accent": {str(s): tok(ref(f"color.{b['accent']}.{s}"), "color") for s in STEPS},
            "font": {"display": tok([b["display"], "system-ui", "sans-serif"], "fontFamily"),
                     "body": tok([b["body"], "system-ui", "sans-serif"], "fontFamily"),
                     "expressive": tok([b["expressive"], "Inter", "system-ui", "sans-serif"], "fontFamily",
                                       "Expressive level only: campaigns, posters, merch."),
                     "mono": tok(["Geist Mono", "ui-monospace", "monospace"], "fontFamily")},
            "radius": {"personality": tok(f"{b['radius']}px", "dimension", "Brand corner personality for cards and hero surfaces"),
                       "control": tok(f"{b['control']}px", "dimension", "Button and chip radius. One uses pills.")},
            "role": {rn: {t: tok(ref("color." + b["roles"][rn][i]), "color") for i, t in enumerate(["light", "dark", "high-contrast"])} for rn in ROLE_NAMES},
            "gradient": {k: tok(ref(v), "color", "Gradient stop for decorative brand art (glows, hero visuals). Never for text or UI state.")
                         for k, v in {"ember": "color.ember.400", "ember-soft": "color.ember.200", "lilac": "color.lilac.300",
                                      "lilac-soft": "color.lilac.100", "stone": f"color.{b['ramp']}.100", "white": f"color.{b['ramp']}.50"}.items()}
                        | {f"deep-{k}": tok(v, "color", f"Base colour of the {k.capitalize()} Deep tone of the Gradient component (decorative brand art under the glows and grain). Same in every theme. Never for text or UI state.")
                           for k, v in GRADIENT_DEEP.items()}
                        | {"blossom": tok(GRADIENT_BLOSSOM, "color", "Base colour of the Blossom tone of the Gradient component (decorative brand art under the glows and grain). Pale pink: only ink text (color/text/primary) sits directly on it, and its panel carries Theme Light. Same in every theme. Never for text or UI state.")},
            "app-icon": {"tile": tok(ref("color.neutral.950"), "color", "App icon Default and Tinted tile (neutral 950, never themed)."),
                         "tile-light": tok(ref(f"color.{b['ramp']}.100"), "color", "App icon Light appearance tile (stone).")},
            "$description": b["desc"]}
    brand_tokens[bname] = tree


def resolve_brand(prim, brand="One", theme_idx=0):
    fam, step = prim.split(".")
    if fam == "role":
        return resolve_brand(BRANDS[brand]["roles"][step][theme_idx], brand)
    if fam == "brand":
        fam = BRANDS[brand]["ramp"]
    elif fam == "accent":
        fam = BRANDS[brand]["accent"]
    return PALETTE[fam][int(step)]


# ---------- semantic colour roles: (light, dark, high contrast, scopes, description) ----------
SURF = "FRAME_FILL,SHAPE_FILL"
roles = {
    "surface/base": ("neutral.0", "neutral.1000", "neutral.0", SURF, "Page canvas. Light: white. Dark: true black."),
    "surface/raised": ("neutral.0", "neutral.850", "neutral.0", SURF, "Cards on the canvas, list rows, inputs. Light cards carry elevation/ring; dark cards #191C1F."),
    "surface/sunken": ("neutral.100", "neutral.800", "neutral.100", SURF, "Stone wells and feature cards (#F5F3F1), segmented tracks, code blocks."),
    "surface/overlay": ("neutral.0", "neutral.800", "neutral.0", SURF, "Menus, popovers, dialogs, sheets."),
    "surface/inverse": ("neutral.1000", "neutral.0", "neutral.1000", SURF, "Inverse bands (true black sections on light pages), tooltips, toasts."),
    "surface/brand": ("role.surface-brand", "role.surface-brand", "role.surface-brand", SURF, "Muted brand band: a tint of the theme hue (stone in One, electric 50 in Electric), the theme's darkest step on dark."),
    "surface/hover": ("neutral.100", "neutral.800", "neutral.100", SURF, "Row and ghost-button hover fill (rgba black 5% equivalent)."),
    "surface/selected": ("neutral.200", "neutral.750", "neutral.200", SURF, "Selected row, active nav item, pressed ghost button."),
    "surface/hover-on-sunken": ("neutral.200", "neutral.750", "neutral.200", SURF, "Hover and pressed fill for controls that sit on stone (sunken) surfaces: segmented tracks, stone cards, code blocks."),
    "text/primary": ("neutral.1000", "neutral.0", "neutral.1000", "TEXT_FILL", "Headings, body, amounts. Pure black on light."),
    "text/secondary": ("neutral.550", "neutral.400", "neutral.800", "TEXT_FILL", "Subtitles, meta, descriptions, second line of a headline (warm grey)."),
    "text/tertiary": ("neutral.450", "neutral.500", "neutral.700", "TEXT_FILL", "Decorative meta and the grey half of a split headline. Large or non-essential text only (placeholders use text/secondary)."),
    "text/disabled": ("neutral.400", "neutral.600", "neutral.500", "TEXT_FILL", "Disabled labels. Exempt from contrast rules."),
    "text/inverse": ("neutral.0", "neutral.1000", "neutral.0", "TEXT_FILL", "Text on inverse surface."),
    "text/link": ("role.link", "role.link", "role.link", "TEXT_FILL", "Inline links in the theme colour (ink in One, electric in Electric), underlined."),
    "text/on-action": ("role.on-primary", "role.on-primary", "role.on-primary", "TEXT_FILL", "Text and icons on the primary pill."),
    "text/brand": ("role.text-brand", "role.text-brand", "role.text-brand", "TEXT_FILL", "Eyebrows and section labels in the theme colour (sentence case; warm grey in One)."),
    "icon/primary": ("neutral.1000", "neutral.0", "neutral.1000", "SHAPE_FILL,STROKE_COLOR", "Default icon colour: same as text/primary. Icons never take a hue unless they carry status."),
    "icon/secondary": ("neutral.550", "neutral.400", "neutral.800", "SHAPE_FILL,STROKE_COLOR", "Icons in meta rows, inactive tabs, trailing chevrons."),
    "icon/tertiary": ("neutral.450", "neutral.500", "neutral.700", "SHAPE_FILL,STROKE_COLOR", "Placeholder icons inside empty inputs and decorative glyphs."),
    "icon/on-action": ("role.on-primary", "role.on-primary", "role.on-primary", "SHAPE_FILL,STROKE_COLOR", "Icons on the primary pill or a filled icon button."),
    "icon/inverse": ("neutral.0", "neutral.1000", "neutral.0", "SHAPE_FILL,STROKE_COLOR", "Icons on inverse surfaces."),
    "icon/disabled": ("neutral.400", "neutral.600", "neutral.500", "SHAPE_FILL,STROKE_COLOR", "Disabled icons. Same value as color/text/disabled so a disabled icon reads like its disabled label; exempt from contrast rules."),
    "border/default": ("neutral.300", "neutral.750", "neutral.600", "STROKE_COLOR", "Hairlines, dividers, card edges (#E5E2DD on light)."),
    "border/subtle": ("neutral.200", "neutral.800", "neutral.300", "STROKE_COLOR", "Section guide lines and table row dividers."),
    "border/strong": ("neutral.450", "neutral.500", "neutral.900", "STROKE_COLOR", "Outlined controls, checkbox and radio edges (3:1)."),
    "border/focus": ("role.focus", "role.focus", "role.focus", "STROKE_COLOR", "Focus ring: 2 px electric blue (600 on light, 400 on dark, 800 in high contrast) with a 2 px gap in the surface colour (CSS outline-offset; in Figma the focus/ring effect). Blue reads as focus on every fill; the 2 px surface gap keeps it apart from an electric primary pill."),
    "action/primary/bg": ("role.primary", "role.primary", "role.primary", SURF, "Primary pill in the theme colour: black in One (white on dark), electric in Electric. One per view."),
    "action/primary/bg-hover": ("role.primary-hover", "role.primary-hover", "role.primary-hover", SURF, "Primary hover (pointer devices)."),
    "action/primary/bg-pressed": ("role.primary-pressed", "role.primary-pressed", "role.primary-pressed", SURF, "Primary pressed."),
    "action/secondary/bg": ("neutral.0", "neutral.850", "neutral.0", SURF, "Secondary pill: white with elevation/ring on light (Contact sales); graphite on dark."),
    "action/secondary/text": ("neutral.1000", "neutral.0", "neutral.1000", "TEXT_FILL", "Secondary label."),
    "action/secondary/bg-hover": ("neutral.100", "neutral.800", "neutral.100", SURF, "Secondary hover."),
    "action/secondary/bg-pressed": ("neutral.200", "neutral.750", "neutral.200", SURF, "Secondary pressed."),
    "action/danger/bg": ("red.600", "red.400", "red.800", SURF, "Destructive action. Always confirmed."),
    "action/danger/bg-hover": ("red.700", "red.300", "red.900", SURF, "Destructive hover."),
    "action/danger/bg-pressed": ("red.800", "red.200", "red.950", SURF, "Destructive pressed."),
    "action/disabled/bg": ("neutral.100", "neutral.800", "neutral.200", SURF, "Disabled control fill."),
    "action/accent/bg": ("electric.600", "electric.400", "electric.800", SURF, "Live-state accent only: the calendar now line and unread dots. Never decoration, selection or a second primary button."),
}
FB = {"info": "sky", "success": "green", "warning": "amber", "error": "red"}  # v1.3: info moved off electric (electric is live state and focus; focus is blue again since 1.7.0)
for fb, hue in FB.items():
    roles[f"feedback/{fb}/surface"] = (f"{hue}.50", f"{hue}.950", f"{hue}.50", SURF, f"{fb.title()} background.")
    roles[f"feedback/{fb}/border"] = (f"{hue}.600", f"{hue}.400", f"{hue}.800", "STROKE_COLOR", f"{fb.title()} border.")
    roles[f"feedback/{fb}/icon"] = (f"{hue}.700", f"{hue}.300", f"{hue}.800", "SHAPE_FILL", f"{fb.title()} icon.")
    roles[f"feedback/{fb}/text"] = (f"{hue}.800", f"{hue}.200", f"{hue}.900", "TEXT_FILL", f"{fb.title()} message text.")
roles["feedback/success/surface"] = ("green.50", "green.950", "green.50", SURF, "Success, synced, paid, confirmed.")
roles["feedback/warning/surface"] = ("amber.50", "amber.950", "amber.50", SURF, "Attention, not alarm: pending, expiring, needs a decision.")

# data visualisation. Categorical order is fixed; never rely on colour alone (label series in words or with markers).
CAT = [("ink", "Series 1. The series that matters: ink in One, Ember, Lilac and Teal; the theme hue in Electric, Violet and Magenta"), ("teal", "Series 2"), ("lilac", "Series 3"), ("ember", "Series 4"),
       ("green", "Series 5"), ("amber", "Series 6"), ("sky", "Series 7"), ("neutral", "Series 8. Other / remainder")]
CATMAP = {"ink": ("role.data", "role.data", "role.data"), "teal": ("teal.600", "teal.300", "teal.800"),
          "lilac": ("lilac.600", "lilac.300", "lilac.800"), "ember": ("ember.500", "ember.400", "ember.700"),
          "green": ("green.700", "green.400", "green.800"), "amber": ("amber.600", "amber.300", "amber.800"),
          "sky": ("sky.600", "sky.400", "sky.800"), "neutral": ("neutral.450", "neutral.400", "neutral.700")}
for i, (fam, d) in enumerate(CAT, 1):
    l, dk, hc = CATMAP[fam]
    roles[f"dataviz/categorical/{i}"] = (l, dk, hc, "FRAME_FILL,SHAPE_FILL,STROKE_COLOR", d + ". v1.0 (DEC-16): ink first, colour only to separate series.")
for i, s in enumerate(["100", "200", "400", "600", "800"], 1):
    dk = {"100": "900", "200": "800", "400": "600", "600": "400", "800": "200"}[s]
    roles[f"dataviz/sequential/{i}"] = (f"sky.{s}", f"sky.{dk}", f"sky.{s}", "FRAME_FILL,SHAPE_FILL", f"Sequential step {i} of 5 (low to high), sky ramp.")
DIV = [("magenta.700", "magenta.400"), ("magenta.400", "magenta.700"), ("neutral.200", "neutral.700"), ("cyan.400", "cyan.700"), ("cyan.700", "cyan.300")]
for i, (l, dk) in enumerate(DIV, 1):
    roles[f"dataviz/diverging/{i}"] = (l, dk, l, "FRAME_FILL,SHAPE_FILL", f"Diverging step {i} of 5. Midpoint 3 is neutral. Magenta below, cyan above; no red/green.")
roles["dataviz/grid"] = ("neutral.100", "neutral.700", "neutral.300", "STROKE_COLOR", "Chart gridlines.")
roles["dataviz/axis"] = ("neutral.500", "neutral.400", "neutral.800", "STROKE_COLOR,TEXT_FILL", "Axis lines and tick labels.")


def resolve(prim, brand="One", theme_idx=0):
    return resolve_brand(prim, brand, theme_idx)


GLASS = {  # name: ({theme: hex with alpha}, figma scopes, description)
    "fill": ({"light": "#FFFFFFA3", "dark": "#1F1F1F8F", "high-contrast": "#FFFFFFFF"}, ["FRAME_FILL", "SHAPE_FILL"],
             "Regular glass tint: the bottom navigation capsule, floating nav and floating controls over content. Pair with the glass/regular effect style. Opaque in High contrast."),
    "fill-clear": ({"light": "#FFFFFF29", "dark": "#0000003D", "high-contrast": "#FFFFFFFF"}, ["FRAME_FILL", "SHAPE_FILL"],
                   "Clear glass tint for chips and controls over photos, video and the Gradient. Pair with the glass/clear effect style. Opaque in High contrast."),
    "edge": ({"light": "#FFFFFFB8", "dark": "#FFFFFF29", "high-contrast": "#000000FF"}, ["STROKE_COLOR"],
             "Hairline highlight on the glass edge (1 px inside stroke). Black in High contrast."),
}
themes = {"light": 0, "dark": 1, "high-contrast": 2}
semantic = {}
for theme, idx in themes.items():
    tree = {}
    for role, spec in roles.items():
        node = tree
        parts = ["color"] + role.split("/")
        for p in parts[:-1]:
            node = node.setdefault(p, {})
        rp = spec[idx]
        rr = ref(f"role.{rp.split('.')[1]}.{theme}") if rp.startswith("role.") else ref(("brand." if rp.startswith("brand.") else "color.") + rp)
        node[parts[-1]] = tok(rr,
                              "color", spec[4], {"figma": {"scopes": spec[3].split(",")}})
    tree["color"].setdefault("focus", {})["halo"] = tok({"light": "#0447FF3D", "dark": "#7BA6FD66", "high-contrast": "#0836AF80"}[theme], "color",
        "Soft halo behind a focused field (4 px spread), paired with the 1 px field/border-focus edge. Used by the focus/halo effect style.", {"figma": {"scopes": ["EFFECT_COLOR"]}})
    SHADOW = {"ring": (0.125, 0.12, 1.0, "Hairline ring of elevation/1 (0.5 px spread)."),
              "ring-soft": (0.08, 0.08, 0.6, "Hairline ring of elevation/2 to 4."),
              "ambient": (0.04, 0.30, 0.20, "Close, soft shadow of elevation/1."),
              "soft": (0.06, 0.40, 0.25, "Diffuse shadow of elevation/2."),
              "key": (0.10, 0.50, 0.30, "Main shadow of elevation/3 and the upward shadow of elevation/4."),
              "deep": (0.14, 0.60, 0.40, "Long drop shadow of elevation/4 (bottom sheets, drawers)."),
              "none": (0.0, 0.0, 0.0, "Fully transparent shadow colour for elevation/0 (flat).")}
    for k, (l, d, h, desc) in SHADOW.items():
        a = {"light": l, "dark": d, "high-contrast": h}[theme]
        base = "#FFFFFF" if (theme == "dark" and k.startswith("ring")) else "#000000"
        tree["color"].setdefault("shadow", {})[k] = tok(base + f"{round(a * 255):02X}", "color", desc, {"figma": {"scopes": ["EFFECT_COLOR"]}})
    # Glass material (1.12, DEC-19): the floating control layer only (bottom navigation capsule, floating nav, chips and
    # controls over media). High contrast turns glass opaque, the reduced-transparency fallback.
    for k, (val, scopes, desc) in GLASS.items():
        tree["color"].setdefault("glass", {})[k] = tok(val[theme], "color", desc, {"figma": {"scopes": scopes}})
    semantic[theme] = tree

# ---------- contrast check (every brand x theme) ----------

def lum(hexc):
    h = hexc.lstrip("#")
    rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


pairs = [
    ("text/primary", "surface/base", 4.5), ("text/primary", "surface/raised", 4.5), ("text/primary", "surface/overlay", 4.5),
    ("text/secondary", "surface/base", 4.5), ("text/secondary", "surface/raised", 4.5), ("text/secondary", "surface/sunken", 4.5),
    ("text/tertiary", "surface/base", 3.0), ("text/link", "surface/base", 4.5), ("text/brand", "surface/base", 4.5),
    ("text/brand", "surface/brand", 4.5), ("text/primary", "surface/brand", 4.5), ("text/inverse", "surface/inverse", 4.5),
    ("text/on-action", "action/primary/bg", 4.5), ("text/on-action", "action/primary/bg-hover", 4.5),
    ("text/on-action", "action/primary/bg-pressed", 4.5), ("text/on-action", "action/danger/bg", 4.5),
    ("text/on-action", "action/danger/bg-hover", 4.5), ("text/on-action", "action/danger/bg-pressed", 4.5),
    ("action/secondary/text", "action/secondary/bg", 4.5), ("action/secondary/text", "action/secondary/bg-hover", 4.5),
    ("action/secondary/text", "action/secondary/bg-pressed", 4.5),
    ("border/strong", "surface/base", 3.0), ("border/strong", "surface/raised", 3.0), ("border/strong", "surface/sunken", 3.0), ("icon/tertiary", "surface/base", 3.0), ("border/focus", "surface/base", 3.0), ("border/focus", "surface/raised", 3.0),
    # stone (sunken) wells and feature cards carry text, icons, focus rings and charts too
    ("text/primary", "surface/sunken", 4.5), ("text/tertiary", "surface/sunken", 3.0), ("text/link", "surface/sunken", 4.5),
    ("icon/tertiary", "surface/sunken", 3.0), ("border/focus", "surface/sunken", 3.0),
    # selected and hover fills carry text; the live accent (now line, unread dot) is a UI part
    ("text/primary", "surface/selected", 4.5), ("text/secondary", "surface/selected", 4.5), ("text/primary", "surface/hover-on-sunken", 4.5), ("text/secondary", "surface/hover-on-sunken", 4.5),
    ("text/secondary", "surface/hover", 4.5), ("action/accent/bg", "surface/base", 3.0), ("action/accent/bg", "surface/raised", 3.0),
]
for fb in FB:
    pairs.append((f"feedback/{fb}/text", f"feedback/{fb}/surface", 4.5))
    pairs.append((f"feedback/{fb}/icon", f"feedback/{fb}/surface", 3.0))
for i in range(1, 9):
    pairs.append((f"dataviz/categorical/{i}", "surface/raised", 3.0))
    pairs.append((f"dataviz/categorical/{i}", "surface/sunken", 3.0))

lines = ["# Contrast report", "", f"One tokens v{VERSION}. Generated by scripts/build_tokens.py. WCAG 2.2 AA: 4.5:1 text, 3:1 UI parts and chart marks.",
         f"Checked for all {len(BRANDS)} colour themes ({', '.join(BRANDS)}) in Light, Dark and High contrast, including field edges, placeholders and icons.", "",
         "| Brand | Theme | Foreground | Background | Ratio | Needed | Result |", "| --- | --- | --- | --- | --- | --- | --- |"]
fails = 0
fail_lines = []
for brand in BRANDS:
    for theme, idx in themes.items():
        for fg, bg, need in pairs:
            r = ratio(resolve(roles[fg][idx], brand, idx), resolve(roles[bg][idx], brand, idx))
            ok = r >= need
            row = f"| {brand} | {theme} | {fg} | {bg} | {r:.2f} | {need} | {'pass' if ok else 'FAIL'} |"
            lines.append(row)
            if not ok:
                fails += 1
                fail_lines.append(row)
lines += ["", f"Failures: {fails}"]

# ---------- typography ----------
# role: (font var, weight, size default, lh default, size large, lh large, tracking %, description)
TYPE = {
    # v1.0.0 (DEC-16): One type system. Display = Geist Light (tracking -2%);
    # headline = Geist Medium (stand-in for a geometric grotesk 500); UI and body = Inter with +1% tracking; code = Geist Mono.
    # Existing style names are kept so every component binding survives; new names are additive.
    "expressive/xl": ("expressive", "Light", 72, 76, 80, 84, -2.5, "Hero headline on desktop marketing pages (at full size). Geist Light."),
    "display/xl": ("display", "Light", 56, 60, 64, 68, -2.2, "Hero headline on laptop and tablet; page title on desktop. Geist Light."),
    "display/lg": ("display", "Light", 44, 48, 52, 56, -2, "Fixed 44/48 headline for section heroes on desktop (44/48 at -0.88px); page heroes use responsive/hero. Geist Light."),
    "display": ("display", "Light", 32, 36, 40, 44, -1.5, "Screen and section title (32/36 Light). Pair with a second line in text/tertiary for the split headline."),
    "headline/lg": ("display", "Medium", 48, 48, 56, 56, -1.25, "Bold section statement, centred on a black or white band. Geist Medium."),
    "heading/lg": ("display", "Medium", 28, 32, 34, 38, -1, "Sheet, dialog and card-group titles; pricing plan names. Geist Medium."),
    "headline/sm": ("display", "Medium", 22, 26, 26, 30, -1, "Card titles in feature grids, plan names in compact cards. Geist Medium."),
    "title/lg": ("body", "Medium", 20, 27, 24, 32, -1, "News and article titles, large list headers. Inter Medium."),
    "heading/md": ("body", "Medium", 17, 25, 20, 28, 1, "Group headers, product names in mega menus. Inter Medium."),
    "heading/sm": ("body", "Medium", 15, 22, 18, 26, 1, "Card and row titles. Inter Medium."),
    "body/lg": ("body", "Regular", 16, 24, 20, 30, 1, "Lead paragraphs, input values. Inter, +1% tracking."),
    "body/md": ("body", "Regular", 15, 22, 19, 28, 1, "Default reading text and hero subcopy. Inter."),
    "body/strong": ("body", "Medium", 15, 22, 19, 28, 1, "Emphasis inside body. Inter Medium (never Bold in body)."),
    "body/sm": ("body", "Regular", 14, 21, 18, 26, 1, "Most UI text: descriptions, table cells, menu items (14/21, its most used style). Inter."),
    "body/xs": ("body", "Regular", 13, 18, 16, 22, 1, "Dense meta, card descriptions. Inter."),
    "label/lg": ("body", "Medium", 16, 24, 19, 28, 0, "Large button and segmented labels (16/22 Medium)."),
    "label/md": ("body", "Medium", 14, 20, 17, 24, 0, "Default button, tab, chip and nav labels. Inter Medium."),
    "label/sm": ("body", "Medium", 13, 18, 16, 22, 1, "Small buttons, badges, tags, filter chips. Inter Medium."),
    "caption": ("body", "Regular", 12, 16, 15, 20, 1, "Helper text, legal, timestamps, chart ticks."),
    "label/xs": ("body", "Medium", 11, 14, 14, 18, 1, "Dense chips, badges and compact labels: 11/14 Medium (14/18 in Large text). Bottom-navigation tab labels use label/2xs."),
    "caption/xs": ("body", "Regular", 11, 14, 14, 18, 1, "Dense captions and chart axis labels: 11/14 Regular (14/18 in Large text). Bottom-navigation tab labels at rest use caption/2xs."),
    "label/2xs": ("body", "Medium", 10, 12, 13, 16, 1, "Active bottom-navigation tab labels: 10/12 Medium (13/16 in Large text)."),
    "caption/2xs": ("body", "Regular", 10, 12, 13, 16, 1, "Bottom-navigation tab labels at rest: 10/12 Regular (13/16 in Large text)."),
    "overline": ("body", "Medium", 12, 16, 15, 20, 2, "Eyebrow above a title. Sentence case, text/brand colour."),
    "numeric/xl": ("display", "Medium", 40, 44, 48, 52, -2, "Hero figures: balance, KPI headline, price (for example RM 3,420.00). Geist Medium, tabular."),
    "numeric/lg": ("display", "Medium", 28, 32, 34, 38, -1, "Secondary figures: chart centres, stat tiles, plan prices. Geist Medium, tabular."),
    "numeric/md": ("display", "Medium", 15, 22, 19, 28, 0, "Amounts in rows and tables. Geist Medium, tabular."),
    "code/sm": ("mono", "Regular", 13, 22, 16, 26, 0, "Code, API snippets, token names (Geist Mono 13/22)."),
}
# Platform system styles: device chrome only (status bars, keyboards, browser bars), never product UI.
PLATFORM_TYPE = {  # name: (family, weight, size, line height, letter-spacing px, description)
    "platform/ios/status-time": ("SF Pro", 600, 17, 22, -0.43, "iOS status bar time."),
    "platform/ios/key": ("SF Pro", 400, 22, 28, 0, "iOS keyboard letter keys."),
    "platform/ios/key-label": ("SF Pro", 400, 16, 21, -0.31, "iOS keyboard function keys (123, space, return)."),
    "platform/ios/url": ("SF Pro", 400, 15, 20, -0.23, "Safari iOS address field."),
    "platform/macos/title": ("SF Pro", 600, 13, 16, -0.08, "macOS window title; iPadOS status bar time and date."),
    "platform/macos/url": ("SF Pro", 400, 13, 16, -0.08, "Safari macOS address field."),
    "platform/android/status": ("Roboto", 500, 14, 20, 0.1, "Android status bar time."),
    "platform/web/tab": ("Inter", 400, 12, 16, 0, "Browser tab title."),
    "platform/web/url": ("Inter", 400, 14, 20, 0, "Browser omnibox URL."),
}
# Responsive styles: size and line height bind to Viewport variables, so a frame's Viewport mode resizes the type.
RESPONSIVE_TYPE = {  # name: (base style, size variable, line-height variable, description)
    "responsive/hero": ("display/xl", "type/hero-size", "type/hero-line", "Hero headline: 36 Mobile, 56 Tablet and Laptop, 64 Desktop."),
    "responsive/section": ("headline/lg", "type/section-size", "type/section-line", "Section headline: 32, 40, 44, 48."),
    "responsive/lead": ("body/lg", "type/lead-size", "type/lead-line", "Lead paragraph: 16 Mobile and Tablet, 18 Laptop and Desktop."),
    "responsive/title": ("display", "type/title-size", "type/title-line", "Page and screen title: 28 Mobile, 32 Tablet, 36 Laptop, 40 Desktop. Use it instead of headline/lg on screens that can be narrow."),
}
typography = {"typography": {}}
type_size_default, type_size_large = {}, {}
for name, (fam, wt, fs, lh, fsl, lhl, tr, d) in TYPE.items():
    node = typography["typography"]
    parts = name.split("/")
    if len(parts) == 1 and any(k.startswith(name + "/") for k in TYPE):
        parts = [name, "default"]  # DTCG: a group cannot also be a token; Figma style "display" = typography.display.default
    for p in parts[:-1]:
        node = node.setdefault(p, {})
    # DTCG typography: numeric weight, unitless line-height ratio, letter-spacing as a px dimension (tracking % of the size).
    weight = {"Thin": 100, "ExtraLight": 200, "Light": 300, "Regular": 400, "Medium": 500, "SemiBold": 600, "Bold": 700}[wt]
    node[parts[-1]] = tok({"fontFamily": ref(f"font.{fam}"), "fontWeight": weight, "fontSize": f"{fs}px",
                           "lineHeight": round(lh / fs, 3), "letterSpacing": f"{round(fs * tr / 100, 2):g}px"}, "typography", d)
    type_size_default[name] = (fs, lh)
    type_size_large[name] = (fsl, lhl)

# ---------- space, density, system ----------
space_semantic = {"space": {
    # v1.0.0 spacing architecture (see DESIGN-LANGUAGE.md): 4px base
    "inset": {k: tok(ref(f"space.{v}"), "dimension") for k, v in {"2xs": 2, "xs": 4, "sm": 8, "compact": 12, "md": 16, "card": 20, "lg": 24, "xl": 32}.items()},
    "stack": {k: tok(ref(f"space.{v}"), "dimension") for k, v in {"2xs": 2, "xs": 4, "tight": 6, "sm": 8, "related": 12, "md": 16, "lg": 24, "group": 32, "xl": 40, "2xl": 48}.items()},
    "inline": {k: tok(ref(f"space.{v}"), "dimension") for k, v in {"xs": 4, "icon": 6, "sm": 8, "md": 12, "lg": 16, "xl": 24}.items()},
    "layout": {k: tok(ref(f"space.{v}"), "dimension") for k, v in {"sm": 32, "md": 48, "lg": 64, "xl": 96, "2xl": 120, "hero": 160}.items()},
    "overlap": {k: tok(f"{v}px", "dimension", "Negative gap for overlapping avatars and stacked chips.") for k, v in {"xs": -4, "sm": -8, "md": -12}.items()},
}, "radius": {k: tok(ref(f"radius.{v}"), "dimension") for k, v in {"none": "0", "xs": "2", "sm": "4", "md": "8", "field": "12", "lg": "16", "xl": "20", "2xl": "24", "pill": "full"}.items()}}
SPACE_DESC = {
    "inset": "Padding inside a component or container.", "stack": "Vertical gap between stacked items.",
    "inline": "Horizontal gap between items in a row.", "layout": "Gap between page sections.",
    "overlap": "Negative gap for overlapping avatars and stacked chips.",
}
density = {}
for mode, vals in {"comfortable": {"control-height/md": 48, "control-height/sm": 40, "inset/md": 16, "stack/md": 16},
                   "compact": {"control-height/md": 40, "control-height/sm": 32, "inset/md": 12, "stack/md": 12}}.items():
    tree = {"size": {}, "space": {}}
    for k, v in vals.items():
        group = "size" if k.startswith("control") else "space"
        a, b = k.split("/")
        tree[group].setdefault("density" if group == "space" else a, {})[b if group == "size" else a.split("-")[0]] = tok(f"{v}px", "dimension")
    density[mode] = tree

SYSTEM = {
    "opacity/disabled": (0.38, "Disabled content when a dedicated colour is not available."),
    "opacity/scrim": (0.56, "Modal and sheet backdrop."),
    "opacity/state-hover": (0.08, "Hover state layer."),
    "opacity/state-pressed": (0.12, "Pressed state layer."),
    "border-width/hairline": (1, "Dividers."), "border-width/default": (1, "Card and input borders."),
    "border-width/strong": (2, "Selected and error borders."), "border-width/focus": (2, "Focus ring, drawn outside."),
    "border-width/icon": (1.5, "Lucide icon stroke (DEC-17). Bind every icon vector stroke weight to this."),
    "z/base": (0, "Page content."), "z/dropdown": (100, "Menus, popovers."), "z/sticky": (200, "Sticky headers."),
    "z/overlay": (300, "Scrims."), "z/modal": (400, "Dialogs, sheets."), "z/toast": (500, "Toasts, snackbars."),
    "breakpoint/mobile": (0, "Phones (0 to 639)."), "breakpoint/tablet": (640, "Tablets and foldables (640 to 1023)."),
    "breakpoint/laptop": (1024, "Laptops (1024 to 1439)."), "breakpoint/desktop": (1440, "Desktop (1440 and up)."),
    "grid/mobile/columns": (4, "Number of layout columns for the Mobile layout grid (390 frame)."), "grid/mobile/margin": (16, "Outer page margin, px for the Mobile layout grid (390 frame). 16 since 1.11."), "grid/mobile/gutter": (16, "Gutter between columns, px for the Mobile layout grid (390 frame)."),
    "grid/tablet/columns": (8, "Number of layout columns for the Tablet layout grid (834 frame)."), "grid/tablet/margin": (32, "Outer page margin, px for the Tablet layout grid (834 frame)."), "grid/tablet/gutter": (16, "Gutter between columns, px for the Tablet layout grid (834 frame)."),
    "grid/laptop/columns": (12, "Number of layout columns for the Laptop layout grid (1280 frame)."), "grid/laptop/margin": (32, "Outer page margin, px for the Laptop layout grid (1280 frame)."), "grid/laptop/gutter": (24, "Gutter between columns, px for the Laptop layout grid (1280 frame)."),
    "grid/desktop/columns": (12, "Number of layout columns for the Desktop layout grid (1440 frame)."), "grid/desktop/margin": (40, "Outer page margin, px for the Desktop layout grid (1440 frame)."), "grid/desktop/gutter": (24, "Gutter between columns, px for the Desktop layout grid (1440 frame)."),
    "size/touch-target": (44, "Default minimum touch target (iOS value). Use platform/touch-target for the per-platform value: 44pt iOS, 48dp Android, 40px web; never below 24px (WCAG 2.2)."),
    "size/icon/xs": (12, "Icon 12. Dense metadata only (table meta, chip close). Not a tap target on its own."), "size/icon/sm": (16, "Icon 16. Inline with body-sm text, badges, helper text."), "size/icon/md": (20, "Icon 20. Default inside buttons, inputs, menu rows and nav on desktop density."), "size/icon/lg": (24, "Icon 24. Default standalone icon, app bars, tab bars, icon buttons. Matches the 24 px icon frame."), "size/icon/xl": (32, "Icon 32. Empty states, feature tiles and illustration-sized marks."),
    "size/avatar/xs": (24, "Inline avatars in text and dense tables."), "size/avatar/sm": (32, "Avatar groups, chat and comment rows."),
    "size/avatar/md": (40, "List leading slot."), "size/avatar/lg": (56, "Profile headers and cards."), "size/avatar/xl": (80, "Account and profile pages."),
}
# Shadow geometry: every effect-style layer's offset, blur and spread is a System token (bound in Figma, composed in CSS).
ELEVATION_GEOMETRY = {  # style: [(colour role, x, y, blur, spread), ...]
    "elevation-1": [("ring", 0, 0, 0, 0.5), ("ambient", 0, 1, 1, 0), ("ambient", 0, 2, 4, 0)],
    "elevation-2": [("ring-soft", 0, 0, 0, 0.5), ("soft", 0, 4, 12, 0), ("soft", 0, 12, 32, 0)],
    "elevation-3": [("ring-soft", 0, 0, 0, 0.5), ("key", 0, 16, 40, 0), ("key", 0, 32, 80, 0)],
    "elevation-4": [("ring-soft", 0, 0, 0, 0.5), ("key", 0, -8, 32, 0), ("deep", 0, 24, 96, 0)],
    "focus-halo": [("halo", 0, 0, 0, 4)],
}
for _st, _layers in ELEVATION_GEOMETRY.items():
    for _i, (_role, _x, _y, _b, _sp) in enumerate(_layers, 1):
        for _part, _val in (("x", _x), ("y", _y), ("blur", _b), ("spread", _sp)):
            SYSTEM[f"shadow/{_st}/layer-{_i}/{_part}"] = (_val, f"{_st.replace('-', '/', 1) if _st.startswith('elevation') else 'focus/halo'} layer {_i} ({_role}) {_part}, px.")
system = {}
for k, (v, d) in SYSTEM.items():
    node = system
    parts = k.split("/")
    for p in parts[:-1]:
        node = node.setdefault(p, {})
    t = "number" if k.startswith(("opacity", "z", "grid/") ) and not k.endswith(("margin", "gutter")) else "dimension"
    node[parts[-1]] = tok(v if t == "number" else f"{v}px", t, d or None)

# ---------- motion ----------
MOTION = {
    # v1.0.0: standard 150ms (0.4,0,0.2,1) for hover/colour; emphasized (0.15,0.5,0.5,1) at 300ms for movement.
    "standard": {"enter": (200, "decelerate"), "exit": (150, "accelerate"), "expand": (300, "emphasized"),
                 "collapse": (200, "standard"), "feedback": (150, "standard"), "page-transition": (300, "emphasized"),
                 "attention": (400, "emphasized"), "ai-thinking": (1000, "linear")},
    "expressive": {"enter": (300, "emphasized"), "exit": (200, "accelerate"), "expand": (400, "emphasized"),
                   "collapse": (300, "standard"), "feedback": (150, "emphasized"), "page-transition": (500, "emphasized"),
                   "attention": (500, "emphasized"), "ai-thinking": (1000, "linear")},
    # DEC-20: under reduced motion an enter becomes a 150 ms fade (no movement); everything else is instant.
    "reduced": {k: (0, "linear") for k in ["exit", "expand", "collapse", "feedback", "page-transition", "attention"]} | {"enter": (150, "linear"), "ai-thinking": (2000, "linear")},
}
MOTION_DESC = {
    "enter": "Element appears (toast, sheet, alert).", "exit": "Element leaves. Faster than enter (MOT-03).",
    "expand": "Accordion, card or row grows.", "collapse": "Content shrinks back.",
    "feedback": "Press, toggle, selection confirmation.", "page-transition": "Navigating between screens.",
    "attention": "Rare nudge toward something that needs the user. Plays once, never loops (MOT-09).",
    "ai-thinking": "Calm, slow pulse while AI works. Reduced mode keeps a slow opacity fade only.",
}
# springs: Material 3 Expressive model. spatial = position/size, effects = opacity/colour.
SPRINGS = {"standard": {"spatial/fast": (1400, 0.9), "spatial/default": (700, 0.9), "spatial/slow": (300, 0.9),
                        "effects/fast": (3800, 1.0), "effects/default": (1600, 1.0), "effects/slow": (800, 1.0)},
           "expressive": {"spatial/fast": (800, 0.6), "spatial/default": (380, 0.8), "spatial/slow": (200, 0.8),
                          "effects/fast": (3800, 1.0), "effects/default": (1600, 1.0), "effects/slow": (800, 1.0)},
           "reduced": {k: (10000, 1.0) for k in ["spatial/fast", "spatial/default", "spatial/slow", "effects/fast", "effects/default", "effects/slow"]}}
motion = {}
for mode, mapping in MOTION.items():
    tree = {"motion": {k: {"duration": tok(ref(f"duration.{d}") if d in [0, 50, 100, 150, 200, 300, 400, 500, 700, 1000] else f"{d}ms", "duration", MOTION_DESC[k]),
                           "easing": tok(ref(f"easing.{e}"), "cubicBezier")} for k, (d, e) in mapping.items()}}
    tree["motion"]["spring"] = {}
    for sk, (st, dr) in SPRINGS[mode].items():
        a, b = sk.split("/")
        tree["motion"]["spring"].setdefault(a, {})[b] = tok(st, "number", f"Spring {a} {b}: stiffness {st}, damping ratio {dr}, mass 1.",
                                                            {"ds.spring": {"stiffness": st, "dampingRatio": dr, "mass": 1}})
    motion[mode] = tree


PRIMITIVE_USE = {"red": "error and destructive roles", "amber": "warning roles", "green": "success roles", "blue": "info roles"}


def auto_description(path):
    """Every token carries a $description (CI: check_tokens.py). Hand-written ones win; these fill the rest
    with the same wording the Figma variables use, so repo and Figma never disagree."""
    p = path.split(".")
    if p[0] == "color" and len(p) == 3:
        if p[1] == "neutral":
            return f"Primitive neutral {p[2]}. Sampled from the One reference screens. Do not apply directly: use a Theme role."
        if p[1] == "brand":
            return f"Primitive brand {p[2]}: alias of neutral for the One mono brand. Do not apply directly."
        use = PRIMITIVE_USE.get(p[1], "semantic colour roles")
        return (f"Primitive {p[1]} {p[2]}. Raw palette value for {use}. Do not apply directly: use a Theme role "
                "(color/text/*, color/surface/*, color/border/*, color/action/*, color/feedback/*).")
    if p[0] in ("brand", "accent") and len(p) == 2:
        ramp = "warm stone" if p[0] == "brand" else "theme accent"
        return f"{p[0].capitalize()} ramp step {p[1]} ({ramp}). Use semantic Theme roles, not this."
    if p[0] in ("space", "radius", "font-size", "line-height", "duration", "size") and len(p) == 2:
        return f"Primitive {p[0]} {p[1]}. Raw scale value referenced by semantic tokens; do not apply directly."
    if p[0] == "space" and len(p) == 3:
        kind = {"inset": "Padding inside a component", "stack": "Vertical gap between stacked items",
                "inline": "Horizontal gap between items in a row", "layout": "Gap between page sections",
                "overlap": "Negative overlap for stacked avatars and chips", "density": "Density-aware spacing"}.get(p[1], "Spacing")
        return f"{kind}, step {p[2]}."
    if p[0] == "motion" and p[-1] == "easing":
        return f"Easing for {p[-2]}. Cubic-bezier for code export."
    if p[0] == "motion" and p[-1] == "duration":
        return f"Duration for {p[-2]} in milliseconds."
    if p[0] == "size" and p[1] == "control-height":
        return f"Control height ({p[2]}). Follows the Density mode: Comfortable or Compact."
    return f"{path.replace('.', '/')}: see DESIGN-LANGUAGE and specs/01 for usage."


def fill_descriptions(o, path=""):
    if isinstance(o, dict):
        if "$value" in o:
            if not o.get("$description"):
                o["$description"] = auto_description(path)
            return
        for k, v in o.items():
            if not k.startswith("$"):
                fill_descriptions(v, f"{path}.{k}" if path else k)


def dump(name, data):
    if isinstance(data, dict) and name.endswith(".tokens.json"):
        fill_descriptions(data)
        data = {"$extensions": {"one.version": VERSION}, **data}
    with open(os.path.join(OUT, name), "w") as f:
        json.dump(data, f, indent=2)


dump("primitives.tokens.json", primitives)
for b, tree in brand_tokens.items():
    dump(f"brand.{b.lower().replace(' ', '-')}.tokens.json", tree)
for t, tree in semantic.items():
    dump(f"theme.{t}.tokens.json", tree)
dump("typography.tokens.json", typography)
dump("space.tokens.json", space_semantic)
dump("system.tokens.json", system)
for m, tree in density.items():
    dump(f"density.{m}.tokens.json", tree)
for m, tree in motion.items():
    dump(f"motion.{m}.tokens.json", tree)
with open(os.path.join(OUT, "contrast-report.md"), "w") as f:
    f.write("\n".join(lines) + "\n")

# machine inputs for the Figma sync
dump("_resolved-palette.json", {k: {str(s): v for s, v in r.items()} for k, r in PALETTE.items()})
dump("_semantic-roles.json", {role: {"light": s[0], "dark": s[1], "high-contrast": s[2], "scopes": s[3].split(","),
                                     "description": s[4]} for role, s in roles.items()})

# ---------- platform tier (DEC-15) ----------
# One brand, three platforms. Only values that genuinely differ by platform live here.
PLATFORM = {  # name: (iOS, Android, Web, scope, description)
    "platform/touch-target": (44, 48, 40, "WIDTH_HEIGHT", "Minimum hit area. HIG 44pt, Material 48dp, web 40px (WCAG 2.2 target size 24px minimum)."),
    "platform/screen-margin": (16, 16, 32, "GAP", "Horizontal page margin (16 on iOS and Android, 32 on web)."),
    "platform/content-max": (402, 600, 1280, "WIDTH_HEIGHT", "Max content width."),
    "platform/nav-bar-height": (44, 64, 64, "WIDTH_HEIGHT", "Top app bar height (excluding status bar)."),
    "platform/tab-bar-height": (83, 80, 0, "WIDTH_HEIGHT", "Bottom tab bar incl. home indicator. Web uses top nav instead."),
    "platform/sheet-radius": (24, 28, 24, "CORNER_RADIUS", "Top radius of bottom sheets and dialogs."),
    "platform/phone-width": (402, 412, 390, "WIDTH_HEIGHT", "Phone screen width per platform: iOS 402 (iPhone 17 Pro), Android 412, Web 390. viewport/frame-width uses it in Mobile mode."),
    "platform/keyboard-height": (291, 280, 0, "WIDTH_HEIGHT", "Numeric keyboard height used in layouts (reference: iOS numeric keyboard 291)."),
}
# ---------- viewport tier (v1.0, DEC-16): responsive layout as variable modes ----------
VIEWPORT = {  # name: (Mobile 0-639, Tablet 640-1023, Laptop 1024-1439, Desktop 1440+, scope, description, Foldable 669 v1.8)
    "layout/margin": (16, 32, 32, 40, "GAP", "Page side margin (16 on mobile, 32 on tablet and laptop, 40 on desktop, 24 on foldable).", 24),
    "layout/gutter": (16, 16, 24, 24, "GAP", "Grid gutter and card-grid gap.", 16),
    "layout/columns": (4, 8, 12, 12, "", "Grid columns.", 8),
    "layout/content-max": (600, 960, 1200, 1280, "WIDTH_HEIGHT", "Max content width; centre the container.", 621),
    "layout/section-y": (48, 64, 96, 120, "GAP", "Vertical padding between page sections.", 56),
    "layout/hero-y": (64, 96, 128, 160, "GAP", "Top padding of a hero (160 on desktop).", 80),
    "layout/nav-height": (56, 64, 64, 64, "WIDTH_HEIGHT", "Top navigation bar height.", 64),
    "layout/sidebar-width": (0, 240, 256, 280, "WIDTH_HEIGHT", "App sidebar width; mobile collapses to a tab bar or drawer.", 0),
    "type/hero-size": (36, 56, 56, 64, "FONT_SIZE", "Hero headline size per viewport: 36 Mobile, 56 Tablet and Laptop, 64 Desktop (style responsive/hero; expressive/xl 72 stays for centred statements).", 44),
    "type/hero-line": (40, 60, 60, 68, "LINE_HEIGHT", "Hero headline line height.", 48),
    "type/section-size": (32, 40, 44, 48, "FONT_SIZE", "Section headline size.", 36),
    "type/section-line": (36, 44, 48, 52, "LINE_HEIGHT", "Section headline line height.", 40),
    "type/title-size": (28, 32, 36, 40, "FONT_SIZE", "Page and screen title size per viewport (style responsive/title).", 30),
    "type/title-line": (32, 38, 42, 46, "LINE_HEIGHT", "Page and screen title line height per viewport.", 36),
    "type/lead-size": (16, 16, 18, 18, "FONT_SIZE", "Lead paragraph size per viewport (style responsive/lead).", 16),
    "type/lead-line": (24, 24, 28, 28, "LINE_HEIGHT", "Lead paragraph line height per viewport.", 24),
    "layout/card-padding": (16, 20, 24, 24, "GAP", "Card padding per viewport (16 mobile, 20 tablet, 24 laptop and desktop).", 20),
    "layout/edge-inset": (16, 20, 20, 20, "GAP", "Side inset of full-width rows, sheets and drawers (List item, Bottom sheet, Drawer on Mobile, Camera viewfinder): 16 on phones and foldable, 20 from tablet so rows line up with card padding.", 16),
    "layout/bubble-max-width": (280, 440, 520, 560, "WIDTH_HEIGHT", "Max width of a chat bubble stack (Chat message): 280 mobile, 440 tablet, 520 laptop, 560 desktop, 320 foldable. Text wraps past it.", 320),
    "layout/pane-width": (300, 300, 360, 360, "WIDTH_HEIGHT", "Side pane width (Split view list pane): 300 on mobile, tablet and foldable, 360 on laptop and desktop.", 300),
}
dump("_viewport.json", VIEWPORT)
# Variant switching (v1.8): bind a component's Viewport property to one of these STRING variables and the
# variant follows the frame's Viewport mode. Order: Mobile, Tablet, Laptop, Desktop, Foldable.
VIEWPORT_SWITCH = {
    "viewport/variant/2-step": ("STRING", ["Mobile", "Desktop", "Desktop", "Desktop", "Mobile"], "For sets with Viewport Mobile/Desktop: Mobile below the 834 Tablet breakpoint (Mobile and Foldable), Desktop from Tablet up."),
    "viewport/variant/3-step": ("STRING", ["Mobile", "Tablet", "Desktop", "Desktop", "Mobile"], "For sets with Viewport Mobile/Tablet/Desktop (Bottom navigation). Foldable reads Mobile."),
    "viewport/variant/4-step": ("STRING", ["Mobile", "Tablet", "Laptop", "Desktop", "Tablet"], "For sets with Viewport Mobile/Tablet/Laptop/Desktop."),
    "viewport/variant/5-step": ("STRING", ["Mobile", "Tablet", "Desktop", "Desktop", "Foldable"], "For sets with a Foldable variant (Bottom navigation, Keypad)."),
    "viewport/frame-width": ("FLOAT", [390, 834, 1280, 1440, 669], "Screen frame width per mode; bind a screen frame's width to resize it with the mode. Mobile aliases platform/phone-width (iOS 402, Android 412, Web 390; 390 listed here is the Web value), Tablet 834, Laptop 1280, Desktop 1440, Foldable 669."),
    "platform/name": ("STRING", ["iOS", "Android", "Web"], "Platform collection: bind a Platform variant property to this so it follows the frame's Platform mode."),
}
dump("_viewport-switch.json", VIEWPORT_SWITCH)

# ---------- component tier ----------
# Component tokens alias semantic roles. Components bind ONLY to these; designers rarely touch them.
COMPONENT = {  # name: (type, value-or-alias, description)
    "button/primary/bg": ("COLOR", "color/action/primary/bg", "Primary pill fill: the theme colour (black in One, electric in Electric)."),
    "button/primary/label": ("COLOR", "color/text/on-action", "Primary label and icon."),
    "button/primary/bg-pressed": ("COLOR", "color/action/primary/bg-pressed", "Pressed fill."),
    "button/secondary/bg": ("COLOR", "color/action/secondary/bg", "Secondary pill: white + elevation/ring on light."),
    "button/secondary/label": ("COLOR", "color/action/secondary/text", "Secondary label."),
    "button/ghost/bg-hover": ("COLOR", "color/surface/hover", "Ghost and nav-link hover fill."),
    "button/disabled/bg": ("COLOR", "color/action/disabled/bg", "Disabled fill."),
    "button/disabled/label": ("COLOR", "color/text/disabled", "Disabled label."),
    "button/radius": ("FLOAT", "radius/control", "Pill (9999)."),
    "button/height/lg": ("FLOAT", "size/control-height/md", "Hero and mobile primary CTA (10/24 padding at 16/22 Medium). Follows Density: 48 comfortable, 40 compact."),
    "button/height/md": ("FLOAT", "size/control-height/sm", "Default button (Sign up). Follows Density: 40 comfortable, 32 compact."),
    "button/height/sm": ("FLOAT", 32, "Compact actions in toolbars, rows, nav (Log in)."),
    "button/height/xs": ("FLOAT", 28, "Inline table and tag actions."),
    "button/padding-x": ("FLOAT", "space/inset/card", "Horizontal padding md; lg 24, sm 12, xs 10."),
    "button/gap": ("FLOAT", "space/inline/icon", "Icon-to-label gap inside buttons and chips."),
    "spinner/stroke/md": ("FLOAT", 2.4, "Spinner Medium (24 px) track and arc stroke weight."),
    "spinner/stroke/lg": ("FLOAT", 4, "Spinner Large (40 px) track and arc stroke weight."),
    "progress-ring/stroke": ("FLOAT", 6, "Progress ring track and progress stroke weight."),
    "kbd/height/sm": ("FLOAT", 22, "Kbd Small: shortcut chip inline with body text."),
    "kbd/height/md": ("FLOAT", 28, "Kbd Medium: shortcut chip in menus and the command palette."),
    "field/bg": ("COLOR", "color/surface/raised", "Input fill: white on light (with border/default), graphite on dark."),
    "field/text": ("COLOR", "color/text/primary", "Input value."),
    "field/placeholder": ("COLOR", "color/text/secondary", "Placeholder (4.5:1, WCAG 1.4.3)."),
    "field/border": ("COLOR", "color/border/strong", "Resting 1px edge (3:1, WCAG 1.4.11)."),
    "field/border-hover": ("COLOR", "color/text/secondary", "Hover edge."),
    "field/border-focus": ("COLOR", "color/border/focus", "Field focus: 1px border/focus edge plus the 4px focus/halo effect (color/focus/halo)."),
    "field/border-error": ("COLOR", "color/feedback/error/border", "Error edge."),
    "field/icon": ("COLOR", "color/icon/secondary", "Leading icon in inputs (search, mail)."),
    "field/radius": ("FLOAT", "radius/field", "Input radius. Search fields use the pill."),
    "field/height": ("FLOAT", 44, "Default input height; sm 36, lg 52."),
    "field/padding": ("FLOAT", "space/inset/compact", "Horizontal input padding (12, on the 4 px grid)."),
    "search/bg": ("COLOR", "color/surface/sunken", "Search pill fill (stone), no border until focus."),
    "search/radius": ("FLOAT", "radius/pill", "Search is a pill."),
    "card/bg": ("COLOR", "color/surface/raised", "Card fill (white + ring) or use card/bg-muted for stone feature cards."),
    "card/bg-muted": ("COLOR", "color/surface/sunken", "Stone feature card."),
    "card/radius": ("FLOAT", "radius/lg", "Card radius. Large media cards 20, hero panels 24."),
    "card/padding": ("FLOAT", "space/inset/card", "Default card padding. For padding that follows the viewport use layout/card-padding."),
    "row/height": ("FLOAT", 64, "List row with avatar and two lines; 48 single line, 40 dense table row."),
    "row/divider": ("COLOR", "color/border/subtle", "Row hairline."),
    "chip/bg": ("COLOR", "color/action/secondary/bg", "Unselected chip: white + ring on light."),
    "chip/bg-selected": ("COLOR", "color/action/primary/bg", "Selected chip: the theme colour (black in One, electric in Electric)."),
    "chip/label-selected": ("COLOR", "color/text/on-action", "Selected chip label."),
    "chip/height": ("FLOAT", 32, "Chip and filter pill height."),
    "badge/radius": ("FLOAT", "radius/sm", "Badges and tags are small squares; status pills use 9999."),
    "tabbar/bg": ("COLOR", "color/surface/overlay", "Floating tab bar fill (glass on dark, white + ring on light)."),
    "tabbar/icon-active": ("COLOR", "color/icon/primary", "Active tab icon."),
    "tabbar/icon-inactive": ("COLOR", "color/icon/secondary", "Inactive tab icon."),
    "nav/bg": ("COLOR", "color/surface/base", "Top navigation bar."),
    "nav/link": ("COLOR", "color/text/primary", "Nav link (Inter 14/20 Regular)."),
    "sidebar/bg": ("COLOR", "color/surface/base", "App sidebar."),
    "sidebar/item-active": ("COLOR", "color/surface/selected", "Active sidebar item fill."),
    "table/header-bg": ("COLOR", "color/surface/base", "Table header row."),
    "table/row-hover": ("COLOR", "color/surface/hover", "Table row hover."),
    "tooltip/bg": ("COLOR", "color/surface/inverse", "Tooltip fill."),
    "sheet/bg": ("COLOR", "color/surface/overlay", "Bottom sheet and dialog."),
    "status/pending": ("COLOR", "color/feedback/warning/icon", "Pending step."),
    "status/done": ("COLOR", "color/feedback/success/icon", "Completed step."),
    "amount/positive": ("COLOR", "color/feedback/success/text", "Money in."),
    "amount/negative": ("COLOR", "color/text/primary", "Money out stays neutral."),
    "media/placeholder/bg": ("COLOR", "color/neutral/950", "Black image and video placeholder in every theme. Real media replaces it in product."),
    "media/placeholder/fg": ("COLOR", "color/neutral/400", "Placeholder icon and ratio label on media/placeholder/bg (7.5:1)."),
    "overlay/scrim": ("COLOR", "color/neutral/1000", "Scrim behind dialogs and sheets: black in every theme, shown at opacity/scrim."),
    "chrome/traffic/close": ("COLOR", "#FF5F57", "macOS window close dot (system colour, never themed)."),
    "chrome/traffic/minimize": ("COLOR", "#FEBC2E", "macOS window minimise dot (system colour)."),
    "chrome/traffic/zoom": ("COLOR", "#28C840", "macOS window zoom dot (system colour)."),
}
dump("_platform.json", PLATFORM)
dump("_component.json", COMPONENT)
dump("_brands.json", BRANDS)
dump("_type.json", {k: {"font": v[0], "weight": v[1], "size": v[2], "lh": v[3], "sizeL": v[4], "lhL": v[5], "tracking": v[6], "desc": v[7]} for k, v in TYPE.items()})
dump("_system.json", {k: {"value": v, "desc": d} for k, (v, d) in SYSTEM.items()})
dump("_motion.json", {"intents": MOTION, "desc": MOTION_DESC, "springs": SPRINGS})
dump("_space-desc.json", SPACE_DESC)
dump("_platform-type.json", PLATFORM_TYPE)
dump("_responsive-type.json", RESPONSIVE_TYPE)
dump("_elevation.json", ELEVATION_GEOMETRY)

print(f"One tokens v{VERSION} written to {OUT}. Contrast failures: {fails}")
for l in fail_lines:
    print(l)
if fails:
    raise SystemExit(1)
