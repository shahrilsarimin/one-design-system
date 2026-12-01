# Components: Standards

A component is done when a designer, an engineer and an agent can each use it correctly without asking anyone.

## Definition of done (publish gate)

- **CMP-01** Auto layout throughout; resizes correctly from shortest to longest content.
- **CMP-02** Every fill, stroke, radius, gap and padding bound to a semantic variable.
- **CMP-03** All applicable states built (see matrix).
- **CMP-04** Properties follow naming rules; every axis has two or more options, in reading order; every combination is built (except ones that cannot exist); under 100 variants per set, otherwise split.
- **CMP-05** Slots for flexible content areas, with preferred instances set.
- **CMP-06** Accessibility annotations: role, accessible name, focus order, keyboard behaviour, touch target.
- **CMP-07** Contrast passes in every theme, platform and viewport mode.
- **CMP-08** Content rules: character limits and truncation behaviour; stress-tested with long and translated text.
- **CMP-09** Description filled: a purpose sentence, "Use:" (when to use) and "Avoid:" (when not to), plus rule IDs where they apply.
- **CMP-10** When a code component exists, its Code Connect template exists, parses (`npx figma connect parse`) and type-checks in CI. Publishing to Dev Mode is deferred: it needs an Organization or Enterprise plan, and the templates are ready for it.
- **CMP-11** A "Doc · <name>" frame sits beside the set in Core (anatomy, variants, states, tokens, do, don't, In Make) and the entry exists in `COMPONENTS.md` with its Figma variant names.
- **CMP-12** Passes the `ds-audit-file` skill and the Token swapper plugin finds no raw values. (Add Check designs if you move to an Organization plan.)
- **CMP-14** Layer names: components and their top-level regions use sentence case role names (`Content`, `Footer`, `Section`, `Headline`); inner layers use lowercase role names (`label`, `leading-icon`). Container padding binds the `inset` family; gaps bind `stack` (vertical) or `inline` (horizontal).
- **CMP-13** Reviewed by a designer, an engineer and an accessibility reviewer.

## Property naming

The names below are the ones used in DS · 02 Core Components; `figma/core-components.tsv` lists every set with its exact variant and property names.

| Type | Convention | Example |
| --- | --- | --- |
| Variant axis | Title case axis and values; sizes are words and run Large, Medium, Small, Extra small; viewports run Mobile, Tablet, Laptop, Desktop; numbers ascend | `Style:Primary`, `Size:Large`, `State:Disabled`, `Viewport:Mobile` |
| Boolean | `Show <part>` | `Show icon start`, `Show subtitle`, `Show actions` |
| Text | role name, title case | `Label`, `Title`, `Message`, `Step label` |
| Instance swap | role name, title case | `Icon`, `Leading icon`, `Icon start` |
| Private base | leading dot | `.Button/Base` |
| Layers | role, not shape | `label`, `leading-icon`, `content` |

A text or boolean property never reuses the name of a variant axis (Figma rejects it at publish), and a text property is never bound to a layer whose copy changes per variant (Progress ring shows its percentage per `Value` and exposes `Show value` instead).

**Matrices.** Every combination of a set's axes is built, so any choice in the properties panel resolves to a real variant. The only exception is a combination that cannot exist (Segmented control cannot select option 4 of 2). A set never has an axis with a single option: give it a second real option or make the difference a boolean. Options read in order: sizes Large to Small (Extra small last), viewports Mobile, Tablet, Laptop, Desktop, and numbers ascending (0, 25, 50, 75, 100). The Component Readiness plugin checks matrices, single-option axes and option order.

## States matrix

| Category | States |
| --- | --- |
| Interaction | default, hover, focus-visible, pressed, disabled, read-only |
| Selection | unselected, selected, indeterminate |
| Validation | neutral, error, warning, success |
| Data | empty, loading, partial, populated, overflow |
| System | offline, permission denied, stale, error with retry |
| AI | generating, streaming, needs review, low confidence, failed, cancelled |

## Accessibility baseline (WCAG 2.2 AA)

- Text 4.5:1, large text and UI parts 3:1, every theme and brand.
- Visible focus ring, 3:1 contrast; never removed.
- Touch targets `platform/touch-target`: 44 × 44 pt on iOS, 48 × 48 dp on Android, 40 × 40 px on web; never under the WCAG 2.2 minimum of 24 × 24 CSS px.
- Never colour alone for meaning.
- Works at 200% text size; supports dynamic type.
- Respects reduced motion.
- Announces changes that happen without a page load (validation errors, toasts, AI streaming status, saved states) through a live region: `role="alert"` for errors, `role="status"` (polite) for everything else; roles and accessible names follow the native element first.

## Description template (paste into every component)

```
<Purpose in one sentence.> Use: <situations>. Avoid: <situation> (use <alternative component>). Tokens: <component tokens>. Make: </ Tailwind equivalent>.
```

## Where components live

All 223 components are built and published in DS · 02 Core Components across Actions, Inputs, Navigation, Data display, Feedback & overlays, Charts and Sections; OS and browser chrome comes from the official Apple kits (Apple-platform mock-ups only) or the Material 3 kit. Industry needs are met by composing these shared sets, never by an industry-specific component; `docs/COVERAGE.md` maps every item of the master inventory. New components follow the contribution path in `specs/08-governance.md`; Figma Make builds missing ones from `make-kit/kit-files/components.md` → "Building a component that does not exist".
