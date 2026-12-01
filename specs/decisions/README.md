# Decision records

Decisions in force for One DS v1.x. Each record states the decision, why, and the consequences. Records before DEC-14 belonged to the pre-1.0 product and are summarised in the 0.x entries of [CHANGELOG.md](../../CHANGELOG.md).

| ID | Decision | Status |
|---|---|---|
| [DEC-14](DEC-14-reference-is-source-of-truth.md) | The reference design is the source of truth; assets are copied, never redrawn | Partly superseded: visual language by DEC-16, icon choice by DEC-17. The rule that logo, pattern and assets are copied from the reference stays in force |
| [DEC-15](DEC-15-one-brand-many-platforms.md) | One brand; platforms and viewports differ only through variable modes | Accepted; amended by DEC-19 (colour themes are modes of the one brand) |
| [DEC-16](DEC-16-one-visual-language.md) | calm, disciplined light-first language; 8 / 24 spacing rule; chart colour exception | Accepted; primary colour and chart series 1 amended by DEC-19 |
| [DEC-17](DEC-17-lucide-single-icon-set.md) | Lucide at 1.5 stroke is the single icon set | Accepted |
| [DEC-18](DEC-18-viewport-names-and-pre-adoption-versioning.md) | Viewport names (mobile, tablet, laptop, desktop), design frames 390 / 834 / 1280 / 1440, and minor releases for renames before the first external consumer | Accepted |
| [DEC-19](DEC-19-colour-themes-and-signature-moments.md) | Seven colour themes as Brand modes (black pill stays the default, Electric is a theme); one signature moment per key screen; the full Lucide set; liquid glass for the floating control layer | Accepted |
| [DEC-20](DEC-20-audit-closure-rules.md) | Audit closure: 10 px only on tab bar labels; reduced-motion enters fade in 150 ms; Gradient tones are theme-invariant brand art; states live where the interaction lives; one generated registry | Accepted |

New record: copy the format of DEC-17, take the next number, link it here and in the changelog entry of the release that ships it.
