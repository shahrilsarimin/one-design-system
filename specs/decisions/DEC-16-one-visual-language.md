# DEC-16 · One visual language: calm craft, product discipline

Date: 22 Nov 2026 · Status: Accepted (owner direction, "This is major change") · Supersedes the visual parts of DEC-14 · Amended 25 Nov 2026 (1.10.0): no third-party brand is named anywhere in One · Amended 26 Nov 2026 (1.12.0, DEC-19): the primary CTA, links, eyebrows and chart series 1 follow the Brand theme (black pill by default; Electric and five more themes recolour them)

**Decision.** One v1.0 adopts a light-first, editorial product language with two halves: calm craft (warm white and stone surfaces, light display type, quiet black pill actions, hairline rings, slow reveals) and product discipline (numbers as the interface, centred statements, black bands, one dominant thing per screen, a confident 300 ms curve). Service-business patterns (booking dashboard, agent status, footer, motion) come from research into booking and service tools.

| Area | One v1.0 |
|---|---|
| Display type | Geist Light (display), Geist Medium (numeric and headline) |
| Body type | Inter 15/22, +1% tracking |
| Text colours | neutral 1000 / 550 / 450 (warm stone) |
| Surfaces | surface/base white, sunken stone, dark = true black |
| Radius | 4 badge, 12 field, 16 card, 20 media, pill controls |
| Primary CTA | action/primary = neutral 1000 pill |
| Secondary | white pill + elevation/1 ring |
| Motion | standard 150 ms (.4,0,.2,1) for hover and colour; emphasized 300 ms (.15,.5,.5,1) for movement; reveal, marquee and orbit library |
| Accent | electric #0447FF; ember and lilac for gradients only |

**Spacing rule.** 4 px base. 8 between items inside one decision (icon to label, label to field), 24 between decisions (field groups, cards), 48–160 between sections by viewport. Full table in DESIGN-LANGUAGE.md.

**Exception (charts).** Data visualisation may use teal, lilac, ember, green, amber and sky (`dataviz/categorical/2-7`) to separate series; series 1 was ink. Since 1.12 (DEC-19) series 1 follows the colour theme (ink in the default One theme and in Ember, Lilac and Teal; the theme hue in Electric, Violet and Magenta); outside charts electric marks live state and focus. Ember and lilac still appear only inside the Gradient component (a mesh, never a round orb).

**Why.** The owner wants One to feel like a calm, premium product, not a bank template, and to serve 100+ industries rather than only finance. Neutral, typographic systems travel across industries; colour stays scarce.

**Consequences.** Breaking: dark-first becomes light-first; Fraunces and Hanken are retired; every Theme role is remapped. Version bumps to 1.0.0. Covers, showcase, Make kit and docs are regenerated.

**No third-party brands (amended for 1.10.0).** No library, description, variable, golden screen, kit guideline, skill or repo file names another company or product as a reference, sample business or inspiration. Patterns are described by what they do ("compact navigation that floats over full-bleed pages"). The only names allowed are the ones the system needs to work or to honour a licence: the platforms it runs on and their official kits (Apple iOS, iPadOS and macOS kits, used only in Golden for Apple-platform mock-ups; the Material 3 kit for Android chrome), the tool (Figma, Figma Make), the font families (Geist, Geist Mono, Inter) and the icon set (Lucide, ISC licence). Sample content uses invented businesses and `.example` domains.
