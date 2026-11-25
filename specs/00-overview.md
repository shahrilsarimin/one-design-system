# Design System: Overview and How to Use It

Status: v1.6 · Owner: design system owner · Applies to: designers, engineers, AI agents

## What this system is

One source of truth for brand, product UI, content and AI behaviour. It serves three users equally: designers, engineers and AI agents. Agents read every rule literally, so every rule here is written to be followed without guessing.

## The five rules that matter most

1. **SYS-01** Use published components and semantic variables only. Never use raw hex, rgb or px values.
2. **SYS-02** If no component fits, stop and propose one. Never invent or detach.
3. **SYS-03** Every data view has empty, loading and error states.
4. **SYS-04** Every screen passes WCAG 2.2 AA in every theme, platform and viewport mode.
5. **SYS-05** Copy follows the voice and tone rules and the glossary. Regulated wording is never paraphrased.

## Library map

| File | Contents | Change speed |
| --- | --- | --- |
| DS · 00 Foundations | Variables (Primitives, Brand, Theme, Component, Viewport, Platform, Space, Density, Typography, Motion, System), text and effect styles, doc boards | Monthly |
| DS · 01 Brand | Logo, Grid pattern, glass illustrations, brand boards, applications | Per season |
| DS · 02 Core Components | 223 components (219 sets, 4 single components): actions, inputs, navigation, data display, feedback & overlays, charts and sections (page-level patterns in Mobile, Tablet, Laptop and Desktop; the six added in 1.6 in Desktop and Mobile); OS and browser chrome comes from the official platform kits | Fortnightly |
| DS · 07 Icons | Lucide icons at 1.5 stroke, Brand mark placeholder | As needed |
| DS · Golden Screens | Reference screens for evals and onboarding | Each release |
| Make kit `@make-kits/one-ds` | Guidelines, tokens, components and the One CSS for Figma Make | Each release |
| `specs/` (this repo) | These rule pages | Continuous |

The v0.1 starter files (03 Patterns, 04 Platform Kits, 05 AI Experience Kit, 06 Marketing Kit, DS · Specs, Lab) were deleted in 1.6.0; `figma/file-map.md` lists where their content lives now.

## Ownership tiers

- **Core**: owned by the design system owner. Highest quality bar; every change goes through the governance steps in `specs/08-governance.md`.
- **Sections and patterns**: built from Core in the Core file; same owner, same bar.
- **Product files**: compose Core instances; gaps come back as component requests.

A pattern used by 3 or more products, with evidence, can be proposed for promotion one tier up.

## Rule IDs

Every rule has a stable ID so people and agents can cite it.

| Prefix | Area | Page |
| --- | --- | --- |
| SYS | System-wide rules | 00 |
| TOK | Tokens and variables | 01 |
| CNT | Content, voice, tone | 02 |
| CMP | Components | 03 |
| PAT | Patterns | 04 |
| MOT | Motion | 05 |
| AI | AI experience | 06 |
| GRD | Guardrails | 07 |
| GOV | Governance | 08 |

Agents: when you apply or break a rule, cite its ID in your output.

## How to get help

- Requests: open a GitHub issue with the component request template (`.github/ISSUE_TEMPLATE/component-request.md`).
- Contributions: follow `CONTRIBUTING.md`.
- Release notes: `CHANGELOG.md` and the Changelog page in each library.
