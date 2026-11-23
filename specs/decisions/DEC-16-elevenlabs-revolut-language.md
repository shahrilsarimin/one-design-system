# DEC-16 · Visual language follows ElevenLabs (lead) and Revolut

Date: 22 Nov 2026 · Status: Accepted (owner direction, "This is major change") · Supersedes the visual parts of DEC-14

**Decision.** One v1.0 adopts a light-first, editorial product language modelled on how ElevenLabs and Revolut
design. ElevenLabs leads (owner preference); Revolut supplies the money and mobile patterns. Mudah AI supplies
service-business patterns (booking dashboard, footer, motion).

| Area | ElevenLabs (measured) | Revolut (measured) | One v1.0 |
|---|---|---|---|
| Display type | Waldenburg Light 300, 44/48, -0.88 px | Aeonik Pro 500, 80/80, 48/48 | Geist Light (display), Geist Medium (numeric/headline) |
| Body type | Inter 14/21, 15/22, +1% | Aeonik 16/22 | Inter 15/22 |
| Text colours | #000, #777169, #A59F97 | #191C1F | neutral 1000 / 550 / 450 (warm stone) |
| Surfaces | white, stone #F5F3F1 / #EBE8E4 | black bands | surface/base white, sunken stone, dark = Revolut black |
| Radius | 4 / 16 / pill | 20 | 4 badge, 12 field, 16 card, pill controls |
| Primary CTA | black pill | black pill, 10×24 | action/primary = neutral 1000 pill |
| Secondary | white pill + 0.5 px hairline ring | | white pill + elevation/1 ring |
| Motion | 150 ms (.4,0,.2,1) | 300 ms (.15,.5,.5,1) | standard + emphasized easings, reveal/marquee/orbit library |
| Accent | grainy orb gradients | | electric #0447FF; ember and lilac for gradients only |

**Spacing rule.** 4 px base. 8 between items inside one decision (icon to label, label to field), 24 between
decisions (field groups, cards), 48–160 between sections by viewport. Full table in DESIGN-LANGUAGE.md.

**Exception (charts).** Data visualisation may use teal, lilac, ember, green, amber and sky (`dataviz/categorical/2-7`) to separate series; ink is always series 1 and electric is never a chart hue. Outside charts, electric means live state and focus (the ring went back to blue in 1.7.0) and ember/lilac appear only inside the Gradient component (a mesh, never a round orb).

**Why.** The owner wants One to feel like an ElevenLabs/Revolut product, not a bank template, and to serve 100+
industries rather than only finance. Neutral, typographic systems travel across industries; colour stays scarce.

**Consequences.** Breaking: dark-first becomes light-first; Fraunces and Hanken are retired; every Theme role is
remapped. Version bumps to 1.0.0. Covers, showcase, Make kit and docs are regenerated.

**Lineage notes in descriptions (amended for v1.5.0).** Style, variable and component descriptions in any One library
(Foundations, Core, Brand) may name ElevenLabs, Revolut or Mudah AI as the reference a pattern was studied from, for
example "Compact navigation that floats over full-bleed pages (ElevenLabs product pages)". They are references, not
product names: sample copy, default text and Make output never use them as the product or a sample business, and the
product in descriptions is always "One". No other real company appears in default text (chat apps, social, calendar
and SSO are named generically).

**Platform names (amended for v1.5.0).** Device and browser chrome reproduces real operating systems, so its component names and descriptions may name the platform it copies: Apple iOS, iPadOS and macOS, Android, Safari and Chrome, and the Apple community kits it was measured from. These names never appear in sample content, golden screens or Make output, where a browser shows `one.example` and a phone shows invented apps.
