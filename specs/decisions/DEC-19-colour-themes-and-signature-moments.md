# DEC-19 · Colour themes, electric as the brand colour, and one signature moment per key screen

Date: 26 Nov 2026 · Status: Accepted (owner direction: "we are too plain and don't have identity … close the gap") · Amends DEC-15 (one brand), DEC-16 (primary CTA, accent, chart exception) and DEC-17 (icon count)

**Context.** A gap study against a widely sold, re-themable Figma UI kit (name withheld, DEC-16) found that One already matches or beats it on component breadth (227 sets against 86 component tiles), screen templates, typography, governance and the agent delivery model. One fell behind on four levers that carry the five-second impression: a brand colour with real reach, switchable colour themes, icon breadth, and how often the brand's own devices (Gradient, glass illustrations, grid pattern) appear on real screens. The plainness came from One's own restraint rules, not from a lack of parts. The full matrix is in `docs/ONE-DLS-PARITY.md`.

**Decision 1: electric is the brand colour.** The primary pill, selected chips, links, eyebrows, the brand surface and chart series 1 take the theme colour. In the default theme (One) that is electric `#0447FF` (600 on light, 300 on dark, 800 in high contrast). The black pill stays available as the **Mono** theme. Electric keeps its old jobs too: live state (`action/accent/bg`) and the focus ring, which stays electric in every theme with its 2 px surface gap.

**Decision 2: colour themes are Brand modes.** The Brand collection holds seven modes: One (electric, default), Mono, Ember, Lilac, Violet, Teal and Magenta. A theme changes only the nine brand roles (`role/primary`, `-hover`, `-pressed`, `on-primary`, `link`, `focus`, `text-brand`, `surface-brand`, `data`). The material never changes: warm stone surfaces, Geist and Inter, pills, radii, spacing, motion and every component stay the same, so themes need no new variants. Set the Brand mode on a page, section or frame in Figma, or `data-brand="mono|ember|lilac|violet|teal|magenta"` in CSS. Chart series 1 follows the theme hue except where that hue is already a categorical series (Ember is series 4, Lilac series 3, Teal series 2); there it stays ink. Every theme passes the contrast check in Light, Dark and High contrast (1,323 pairs, 0 failures, `tokens/contrast-report.md`). These are colour themes of the one One brand, not separate brands: the logo, name and voice never change (DEC-15 still holds).

**Decision 3: one signature moment per key screen.** Every key screen (a home or hub, an offer or summary, a decision or result, a success, an empty state) carries exactly one signature moment above the fold: the Gradient (as a hero panel, a hero card or a full-bleed onboarding background), a glass illustration (check for success and completion, link for connect and consent), or the grid pattern. Never two on one screen, never behind dense text, never on routine form steps. The Gradient is no longer limited to covers and celebrations: it may carry the home hero balance or revenue card and the financing or offer summary card.

**Decision 4: the full icon set.** DS · 07 Icons carries the whole Lucide set (Lucide 1.81): the 241-icon One set stays the recommended starter page, and 1,883 more icons sit on the "Lucide · full set A to Z" page, built the same way (one outlined vector named `icon`, fill on `icon/primary`) with Lucide's search tags in each description. Company and payment-network marks stay out (DEC-16).

**Decision 5: liquid glass for the floating control layer.** Foundations adds `color/glass/fill`, `color/glass/fill-clear`, `color/glass/edge` and the effect styles `glass/regular` and `glass/clear`, built on Figma's native Glass effect and matching the platform's Liquid Glass. Glass is used only where a control floats over content: Bottom navigation (Mobile capsule, Tablet rail), Floating capsule nav (Tone Light) and controls over media (Media card play, Revenue hero Gradient chips, Product card add). Content stays solid. High contrast makes glass opaque with a black edge (reduced transparency).

**Why.**
- A saturated primary is the single biggest driver of recognition in the reference kit; One had the colour but kept it for the focus ring.
- Themes as modes give white-label and seasonal range without one extra variant, and the material stays One's.
- The brand's devices existed but rarely reached product screens; a rule that every key screen carries one makes the identity visible without noise.
- Agents building screens need every glyph to exist so they never draw or substitute icons.

**Consequences.**
- Foundations 1.16.0: glass colours and effect styles, Glass material board on Elevation. Core 1.20.0: glass on Bottom navigation, Floating capsule nav and controls over media.
- Foundations 1.15.0: seven Brand modes, `role/data/*`, `color/dataviz/categorical/1` aliases `role/data`, a Colour themes board. Core 1.19.0 and Golden accept the update, so every Primary turns electric with no component change.
- CSS: `data-brand` blocks for the six non-default themes; `[data-brand="one"]` restores the default inside another theme.
- Docs, Make kit guidelines, skills and the React Button describe the primary as the theme pill (electric by default).
- Revert path: move the Mono mode to the first position in the Brand collection and set `BRANDS` order in `scripts/build_tokens.py`; nothing else changes.
- Minor release (1.12.0) under the pre-adoption rule (DEC-18).
