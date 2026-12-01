# One Design System · v1.13.0

An AI-ready product design system with a calm, disciplined visual language and service-business patterns from booking-tool research. One brand, every platform (iOS, Android, Web) and viewport (Mobile 390 → Desktop 1440), built for 100+ industries. Figma is the source of design truth; this repo is the source of token, documentation and Make-kit truth. Variables, text styles and effect styles are generated into Figma from the same scripts (`figma/js/10` to `12`); component sets are built in Figma with the factory in `figma/js/30-core-factory.js` and indexed back into the repo (`figma/core-components.tsv`, `figma/core-keys.json`).

See it in Figma: [Core cover](https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/?node-id=64-306) · [Booking dashboard, Laptop](https://www.figma.com/design/NxpH1ZaVw5Op5sgR884n2j/?node-id=32-993) · [Hero split, Desktop](https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/?node-id=61-97). Figma frames are linked rather than copied as screenshots, so the README never shows an older version than the libraries.

## What is in Figma (the One DS Figma team)

| Library | Contents | File |
|---|---|---|
| DS · 00 Foundations (v1.14.1) | 11 variable collections: Primitives → Brand → Theme (Light, Dark, High contrast) → Component (65 tokens); Viewport, Platform, Space, Density, Typography, Motion, System. 41 text styles (incl. label/xs and caption/xs for dense chips and captions, label/2xs and caption/2xs (10 px) for bottom-navigation tabs, responsive/* bound to Viewport, with responsive/title for page and screen titles, and platform/* for device chrome), 5 elevation styles, the focus/ring style (2 px ink ring outside a 2 px surface gap) and focus/halo (soft ink); Layout grid style layout/columns bound to grid/* variables | [nogTU3FZA9gsDOVowkJERG](https://www.figma.com/design/nogTU3FZA9gsDOVowkJERG/) |
| DS · 02 Core Components (v1.18.2) | 224 components (220 sets with 1,000 variants and 4 single components, 46 unpublished parts) in 7 categories with complete variant matrices (every axis has two or more options and every combination is built), every set documented beside itself and exposing text, boolean, instance-swap or slot properties (49 take slots you drag content into); every padding, gap and radius token-bound; every doc card has a Platforms row for iOS, Android and Web showing each platform's target size and behaviour; Sections and charts in Mobile 390, Tablet 834, Laptop 1280 and Desktop 1440 | [N3Vi9ZgJbnfcNKDOgpXxJY](https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/) |
| DS · 07 Icons (v1.3.0) | 241 icons: Lucide drawn at 1.5 stroke, outlined to one vector each and sized by size/icon (12 to 32), colour bound to icon tokens; icon/generic; Flag (272 countries); Brand mark placeholder (no third-party logos) | [WljZagDSMq7wZqcpVvWbkz](https://www.figma.com/design/WljZagDSMq7wZqcpVvWbkz/) |
| DS · 01 Brand (v1.3.0) | Logo (pixel 1), App icon template (iOS, macOS, Android, Web × Default, Light, Tinted), theme-aware grid pattern, glass illustrations, brand boards incl. Iconography | [PapcFUCH1zWzCXKOSVi7Uy](https://www.figma.com/design/PapcFUCH1zWzCXKOSVi7Uy/) |
| DS · Golden Screens (v1.13) | 38 responsive screens (width follows viewport/frame-width and Viewport properties follow viewport/variant, so a screen dropped into any Modes section resizes and switches variant), each with its device or browser chrome from the official platform kits: iPhone flows, Mobile web 390, Android, iPad portrait and landscape, Laptop, Desktop and Web, an Overlays page (scrim + coachmark, popup, camera + contextual help on iOS, Android, iPhone Duo and Web), an iPhone Duo · Foldable page and a Modes page, plus the How-to guide and a Changelog; every screen maps to an item in `evals/golden-screens.json` | [NxpH1ZaVw5Op5sgR884n2j](https://www.figma.com/design/NxpH1ZaVw5Op5sgR884n2j/) |
| DS · 00 Foundations (Make kit `@make-kits/one-ds`) | Guidelines, tokens, components and the One CSS, attached to every Make file | [Vvl7ebxWzAKpEXQvmspJ96](https://www.figma.com/make/Vvl7ebxWzAKpEXQvmspJ96/) |

Component categories: Actions 8 · Inputs 39 · Navigation 24 · Data display 65 · Feedback & overlays 25 · Charts 24 · Sections 39. OS and browser chrome is not part of One: mock-ups take it from the official Apple kits (Apple-platform mock-ups in Golden only) or the Material 3 kit. Every line of the 2,401-item master inventory maps to these shared sets: [`docs/COVERAGE.md`](docs/COVERAGE.md). Full list with Figma variant names and keys: [`figma/core-components.tsv`](figma/core-components.tsv) and [`COMPONENTS.md`](COMPONENTS.md).

## The language in one paragraph
White and stone (#F5F3F1) surfaces, a black pill for the single primary action (seven colour themes in all, such as Electric), white pill with a 0.5 px hairline ring for secondary, Geist Light headlines with the second sentence in tertiary grey, Inter for UI, Geist Medium tabular numbers, Lucide icons at 1.5 stroke, hairline rings on resting surfaces and soft shadows only on floating layers, electric #0447FF for live state and for the focus ring (2 px, with a gap), which reads on every fill, electric and black pills included. Spacing on a 4 px base: **8 inside a decision, 24 between decisions**, 48–160 between sections. Read [`DESIGN-LANGUAGE.md`](DESIGN-LANGUAGE.md) and the decisions [DEC-15](specs/decisions/DEC-15-one-brand-many-platforms.md), [DEC-16](specs/decisions/DEC-16-one-visual-language.md), [DEC-17](specs/decisions/DEC-17-lucide-single-icon-set.md).

## Repo map

| Path | What it is |
|---|---|
| `tokens/` | DTCG token files generated by `scripts/build_tokens.py` (themes, space, typography, motion, platform, viewport, component), plus `contrast-report.md` (0 failures) and the component catalog JSON |
| `make-kit/` | `styles.css` (the One CSS: light default, dark, high contrast, viewport breakpoints, type and motion classes, bridge), guideline sources, and `kit-files/` ready to paste into the Make kit |
| `figma/` | Figma Plugin API generators: variable sync, tier sync, the Core component factory (`js/30-core-factory.js`), the component index and the file map |
| `scripts/` | `build_tokens.py` → `build_tier_tokens.py` → `build_css.py` → `build_tokens_doc.py` → `catalog.py` → `build_make_kit.py` → `figma_variables_js.py` → `figma_tier_js.py` → `make_evals.py` → `core_factory_keys.py` → `coverage.py` → `build_llms.py`, then the checks `check_css.py`, `evals/run.py --check` and `check_catalog.py` (CI runs all of them and fails if any output changes) |
| `content/` | `glossary.json`: approved product terms with banned alternatives, definitions, a regulated flag and Bahasa Melayu translations |
| `specs/` | Rule pages and decision records ([index](specs/decisions/README.md), DEC-14 … DEC-18) |
| `skills/`, `rules/AGENTS.md` | Skills and rules for design and coding agents, including `ui-design-craft` (one UI craft playbook compiled from 40 public UI design skills) |
| `evals/`, `plugins/` | Golden screens, copy and behaviour evals; five Figma plugins with manifests (contrast, readiness, content stress, token swapper, chart data) |
| `code/` | React reference components and Code Connect templates (`code/figma/*.figma.ts`). Coverage today: 30 of 265 Core components, each with a Code Connect template and axe-checked tests: the 10 from 1.12 plus Icon button, Link, Checkbox, Radio, Switch, Select, Text area, Search field, Tag, Status pill, Avatar, List item, Alert, Toast, Tabs, Top app bar, Bottom navigation, Dialog, Progress bar and Skeleton. The other sets have no code component yet, so CMP-10 does not apply to them. `generated/registry.json` (schema `schemas/component.schema.json`) lists every component with purpose, use and avoid, states, tokens, dependencies, accessibility and code status |
| `docs/` | [`HOW-TO.md`](docs/HOW-TO.md) and its images in `guide-img/`; [`COVERAGE.md`](docs/COVERAGE.md) maps the master inventory (`docs/inventory/`) to One components |

## Build

```bash
python3 scripts/build_tokens.py      # tokens + contrast report (fails on contrast errors)
python3 scripts/build_tier_tokens.py # tokens/platform.*, viewport.*, component.tokens.json
python3 scripts/build_css.py         # make-kit/styles.css
python3 scripts/build_tokens_doc.py  # make-kit/guidelines/tokens.md
python3 scripts/catalog.py           # COMPONENTS.md + make-kit/guidelines/components.md (merges figma/core-components.tsv)
python3 scripts/build_make_kit.py    # make-kit/kit-files/*
python3 scripts/figma_variables_js.py # figma/js/10-11 (Figma variable and style sync scripts)
python3 scripts/figma_tier_js.py     # figma/js/12 (Platform, Viewport, Component collections)
python3 scripts/make_evals.py        # evals/*.json and judges
python3 scripts/core_factory_keys.py # figma/js/30 key tables from figma/library-keys.json
python3 scripts/build_llms.py        # llms-full.txt
python3 scripts/check_css.py         # every custom property valid, every var() defined
python3 evals/run.py --check         # eval datasets well formed
python3 scripts/check_catalog.py     # COMPONENTS.md matches the Figma index
python3 scripts/coverage.py          # docs/COVERAGE.md (inventory → components; fails on unknown names or > 25% section defaults)
```
CI runs the same chain on every push and fails if contrast fails, if any component lacks Figma variant data, if generated files (tokens, kit, docs, Figma scripts, evals) are out of date, if Code Connect templates do not type-check or parse, or if the compiled plugins differ from their sources.

## Using it

- **Designers**: enable the libraries in Assets, insert components, change them through variants and properties, set Theme / Platform / Viewport modes on frames. Each component page has a documentation card beside every set.
- **Figma Make**: the One DS kit is attached; just prompt ("booking dashboard for a small service business"). Missing components are built from the rules in `components.md` → "Building a component that does not exist".
- **Developers**: import `make-kit/styles.css`, use the CSS variables and type classes, `lucide-react` with `strokeWidth={1.5}`, the Make UI primitives styled by the bridge.

## Versioning and governance
Semantic versioning: system 1.13.0 (Foundations 1.20.0, Core 1.27.0, Icons 1.4.0, Brand 1.4.0, Golden Screens 1.15, Make kit 1.9, tokens 1.13.0; each Figma file versions on its own and the system version moves with the tokens); pre-adoption rule in DEC-18. Every change lands as: decision record (if it changes the language) → token or component change in Figma via the generators → regenerated files here → CHANGELOG entry → library publish. Deprecated components move to a Deprecated page as `_Legacy/*`, keep working for two minor releases and are then removed ([governance](specs/08-governance.md)). See [`CHANGELOG.md`](CHANGELOG.md).

## Licences
This repository is source-available (see [`LICENSE`](LICENSE)): you may use `tokens/`, `make-kit/`, `rules/`, `code/react/` and `code/figma/` to build products with One; republishing them as your own system is not allowed. Contributions follow [`CONTRIBUTING.md`](CONTRIBUTING.md).

Fonts: the One CSS starts with an `@import` of Geist, Geist Mono and Inter from Google Fonts so Figma Make works with no setup. In your own product, remove that line and self-host the fonts (for example `@fontsource/geist`, `@fontsource/inter`) to avoid the third-party request; the `--font-*` variables already fall back to system fonts.

Icons: [Lucide](https://lucide.dev) (ISC). Fonts: Geist and Geist Mono (SIL OFL), Inter (SIL OFL). No third-party brand is named or used as a reference (DEC-16); no assets from them are included.
