# Foundations: Tokens and Variables

Source of truth: `scripts/build_tokens.py` in the DS repo. It generates `tokens/*.tokens.json` (W3C DTCG format), the CSS and the Figma variable scripts (`figma/js/10–12`); never edit the generated JSON or primitives directly in Figma.

## Tiers

| Tier | Example | Who uses it |
| --- | --- | --- |
| Primitive | `color/brand/600`, `space/16` | Nobody directly. Hidden from publishing. |
| Semantic | `color/action/primary/bg`, `space/inset/md` | Designers, engineers, agents |
| Component (optional) | `button/primary/bg` | Only inside components |

## Rules

- **TOK-01** Apply semantic variables only. Primitives are hidden for a reason.
- **TOK-02** Choose a token by intent, not by colour. Need an error background? `color/feedback/error/surface`, never "the light red".
- **TOK-03** Never create local variables or styles in product files. Request a token instead.
- **TOK-04** Every text and surface pair must reach 4.5:1 (3:1 for large text and UI parts) in every theme (Light, Dark, High contrast). `tokens/contrast-report.md` is generated on every change.
- **TOK-05** Spacing uses the 4px base scale through semantic space tokens: `inset` (padding), `stack` (vertical gap), `inline` (horizontal gap), `layout` (section gap), `overlap` (negative gap for avatars). 8 inside a decision, 24 between decisions.
- **TOK-06** Money and tables use `typography/numeric/md` with tabular figures.
- **TOK-08** Direction-neutral names: layout tokens and properties say start and end (or inline and block), never left and right, so the same tokens work in right-to-left layouts.
- **TOK-09** Text never goes below 12 px, with one exception: `label/2xs` and `caption/2xs` (10 px) are for bottom navigation and tab bar labels only, where the icon carries the meaning and the label repeats it (the platform convention on iOS and Android, DEC-20).
- **TOK-07** Touch targets are at least `platform/touch-target` (44 on iOS, 48 on Android, 40 on web; never under 24 × 24).

## Collections in Figma (11)

| Collection | Modes | Scope |
| --- | --- | --- |
| Primitives | Value | Hidden; colour ramps, space, radius, type sizes, durations |
| Brand | One | Brand ramp, accent ramp, font families, role colours per theme, gradient stops |
| Theme | Light, Dark, High contrast | Colour roles (surface, text, icon, border, action, feedback, dataviz, focus halo) |
| Component | Value | Component tokens aliasing Theme (button, field, card, row, chip, tab bar, sheet, status, amount) |
| Viewport | Mobile, Tablet, Laptop, Desktop | Margin, gutter, columns, content max, section and hero padding, nav and sidebar sizes, hero type, card padding |
| Platform | iOS, Android, Web | Touch target, screen margin, content max, bars, sheet radius, keyboard |
| Space | Value | Inset, stack, inline, layout, overlap, radius |
| Density | Comfortable, Compact | Control heights and key spacing |
| Typography | Default, Large text | Font sizes and line heights (text styles bind to these) |
| Motion | Standard, Expressive, Reduced | Duration, easing and springs per intent |
| System | Value | Breakpoints, grids, opacity, z-index, border widths, sizes |

## Colour roles

| Group | Roles |
| --- | --- |
| surface | base, raised, sunken, overlay, inverse, brand, hover, selected, hover-on-sunken |
| text | primary, secondary, tertiary (large or decorative only), disabled, inverse, link, on-action, brand (eyebrows) |
| icon | primary, secondary, tertiary, on-action, inverse, disabled |
| border | default, subtle, strong, focus |
| action | primary (bg, bg-hover, bg-pressed), secondary (bg, text, bg-hover, bg-pressed), danger (bg, bg-hover, bg-pressed), disabled (bg), accent (bg: live state only) |
| feedback | info (sky), success, warning, error: each with surface, border, icon, text |
| dataviz | categorical 1-8 (fixed order, ink first), sequential 1-5 (sky), diverging 1-5, grid, axis |
| focus, shadow | focus/halo; shadow/ring, ring-soft, ambient, soft, key, deep, none (elevation colours) |

The full values for Light and Dark are in `tokens/theme.light.tokens.json` and `tokens/theme.dark.tokens.json`.

## Naming

`category/role/variant/state`, lower case, slash-separated. Examples: `color/action/primary/bg-hover`, `space/stack/md`, `motion/enter/duration`.

## Changing the brand

The brand ramp (`color/brand/*`, stone) and the type families (Geist for display and headings, Inter for UI) live in `scripts/build_tokens.py`. To change them, edit the ramp or family there, run the build chain (`build_tokens.py` reports contrast failures and must show 0), run the regenerated `figma/js/10-12` scripts against DS · 00 Foundations, publish, and record the change in a decision record and the CHANGELOG.
