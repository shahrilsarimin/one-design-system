# Figma file map (the One DS Figma team, team::1302973534936484981)

## Active (One DS v1.11)

| File | Type | Version | Key | Contents |
| --- | --- | --- | --- | --- |
| DS · 00 Foundations | Design (library) | 1.16.0 | nogTU3FZA9gsDOVowkJERG | 11 variable collections (Brand has 7 colour-theme modes: One electric default, Mono, Ember, Lilac, Violet, Teal, Magenta; Viewport has 5 modes incl. Foldable 669, viewport/variant/2- to 5-step strings for mode-driven variant switching and viewport/frame-width, whose Mobile value follows platform/phone-width; Platform has platform/name and platform/phone-width: iOS 402, Android 412, Web 390), 41 text styles (label/xs and caption/xs; responsive/* bound to Viewport, incl. responsive/title; platform/* for device chrome), 9 effect styles (elevation/0-4, focus/ring in ink, focus/halo soft ink, glass/regular and glass/clear on Figma's Glass effect), icon sizes size/icon/xs to xl (12 to 32), the layout/columns grid style bound to grid/* variables, live doc boards (colour with the Colour themes board, type, space & radius, elevation with the Glass material board, motion, grids, accessibility) |
| DS · 01 Brand | Design (library) | 1.4.0 | PapcFUCH1zWzCXKOSVi7Uy | Logo (pixel 1), App icon template, mesh gradients, black imagery placeholders, Grid pattern, glass illustrations, brand boards (primary = theme pill and one signature moment per key screen since 1.4.0), Iconography, Applications (store shots built from Core instances), a Sandbox page for explorations |
| DS · 02 Core Components | Design (library) | 1.20.1 | N3Vi9ZgJbnfcNKDOgpXxJY | 227 components (223 sets, 1,021 variants with complete matrices, 4 single components; 49 with slots): Password field, Card input and Invoice (1.19.0), liquid glass on the floating control layer (Bottom navigation, Floating capsule nav Light, Media card play, Revenue hero Gradient chips, Product card add; 1.20.0), Gradient (One Gradient shader), Image placeholder, 24 chart sets with Desktop, Tablet and Mobile (each with its own data plugin), Keypad key, Keypad (iPhone, iPhone Duo), Bottom navigation (one capsule, 4 tabs plus search or a highlighted centre action, Mobile and Foldable; a floating rail on Tablet; sidebar on Desktop), Donut and pie in Full and Half (two Half cards side by side on a phone), holdings components (Change indicator, Holding chip, Institution card, Data table Rankings); OS and browser chrome comes from the official Apple and Material 3 kits, not from Core; Loader and Loading screen (full-platform shimmer); a Parts (not published) page with the sub-components that big components are built from; motion bound to Spinner, Loader, Skeleton, overlays and Agent status; Wheel picker for phone times and dates of birth; no Deprecated page (legacy removed in 1.18.0); Sections in Mobile 390 / Tablet 834 / Laptop 1280 / Desktop 1440; every doc card has a Platforms row showing each platform's target size and behaviour; 49 sets use slots (for example Drawer, Dialog, Card, Data table Rows, Institution card Holdings); product-neutral sample copy (Seri Studio) |
| DS · 07 Icons | Design (library) | 1.4.0 | WljZagDSMq7wZqcpVvWbkz | 2,124 icons (241 curated on Lucide (One set), 1,883 more on Lucide · full set A to Z): Lucide drawn at 1.5 stroke and outlined to one vector named icon (24 frame, Scale constraints, fill bound to icon colour), plus icon/generic for templates that should not reveal a business type; Flag (272 countries and regions, 24 px, Country property, page Flags); Brand mark placeholder |
| DS · Golden Screens (eval references) | Design | 1.15 | NxpH1ZaVw5Op5sgR884n2j | 42 responsive reference screens (width bound to viewport/frame-width, Viewport properties bound to viewport/variant, Platform and Viewport modes set on pages and sections): 20 flows (incl. Tablet landscape 1194 × 834) plus an Overlays page (12 screens: scrim + coachmark, popup, camera + contextual help on iOS, Android, iPhone Duo and Web), an iPhone Duo · Foldable page (6 screens and Apple bezel presentation from Apple's official iOS and iPadOS 27 UI kit, Apple-platform mock-ups only) a Modes page (drop a screen into a Light, Dark or High contrast × viewport section) and a Light & dark pairs · colour themes page (12 key screens beside their dark twins; Checkout · Card in all seven Brand modes) for one business (Seri Studio, a services studio: owner Nurul Huda, customer Aisyah), labelled iOS · Customer or iOS · Owner. Built only from library components (no local components); screen titles and greetings are text layers with library text styles and colour variables. How-to guide, Changelog |
| DS · 00 Foundations (Make kit) | Figma Make kit `@make-kits/one-ds` | 1.8 | Vvl7ebxWzAKpEXQvmspJ96 | Guidelines, tokens, components, One CSS |

## Deleted in 1.6.0

The v0.1 starter files were never part of v1.x and were moved to the Figma trash in 1.6.0, together with one-off drafts and duplicated Community files. Their content lives in the active files: patterns and marketing sections in Core › Sections, platform differences in the Platform and Viewport variable modes, AI features in Core (Prompt composer, Chat message, Agent status, AI label), specs in `specs/`, explorations on the Brand › Sandbox page.

| File | Key | Now lives in |
| --- | --- | --- |
| DS · 03 Patterns | qRCMQlmk7TBIOkyj4DKPsQ | Core › Sections (page recipes in make-kit/guidelines/patterns.md) |
| DS · 04 Platform Kits | E8WFljUXeujZzEOXV3M2WA | Foundations › Platform collection (iOS, Android, Web) |
| DS · 05 AI Experience Kit | oZKdBUZwoHxryyWnGlC888 | Core › Prompt composer, Chat message, Agent status, AI label, Toast (With undo) |
| DS · 06 Marketing Kit | W5OQ0nvzyJc3c7GBMkRDDt | Core › Sections (Hero split, Hero statement band, Pricing section, FAQ section, CTA band, Footer) |
| DS · Specs | BMjGw1GQ2CJgz01LiZBTcY | `specs/` in this repo |
| DS · Lab, Phase 0 Study Board, Onboarding Deck | CPsYGA0vLJbshNNHafp9ZT, tNiOmFGTwSxUI4hYfYDzDu, w3tbqxYZQN9fypLvkUDI0S | Brand › Sandbox page (explorations); the board and deck were history |

## References

| File | Key | Use |
| --- | --- | --- |
| One reference (owner's original screens) | VRknu8oI5PLaR7n49ur5ac | Read-only source for logo geometry, the grid pattern and sampled values (DEC-14, skill ds-reference-fidelity) |

## Figma agent skills
ds-build-screen, ds-review, ds-write-copy, ds-audit-file, ds-document-component, ds-annotate-a11y, ds-apply-motion, ds-implement, ds-token-sync, ds-ai-feature-review, ds-product-mindset, ds-reference-fidelity (see `skills/`).
