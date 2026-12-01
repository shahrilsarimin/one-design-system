---
name: one-ds
description: Start here for any One design system task (build, implement, review, audit, document, copy, motion, tokens, accessibility). Loads the shared context once, then routes to exactly one task skill.
---

# One DS · orchestrator

Audit M2 found the skills overlapped: several repeated the same preflight, and two were checklists rather than tasks. This skill holds the shared part once and routes to one task skill. Task skills no longer restate it.

## 1. Preflight (once per task)

1. Read `rules/AGENTS.md` and `DESIGN-LANGUAGE.md`.
2. Pick components from `generated/registry.json` first: match on `purpose` and `useWhen`, check `doNotUseWhen` and `alternatives`, and use only entries whose `figma.key` exists. Code work uses entries with `code.status = implemented`.
3. Apply `ds-product-mindset` (one job, one number, visible state) and, when a reference file exists, `ds-reference-fidelity`.
4. `ui-design-craft` is the quality bar for any visual output. Named styles apply only when asked.

## 2. Route to one task skill

| The request | Task skill | Done when |
|---|---|---|
| Design or mock up a screen or flow | `ds-build-screen` | screen audit clean, states listed |
| Turn a frame into code | `ds-implement` | tests and axe pass, Code Connect parses |
| Critique frames, a library change or an AI feature | `ds-review` (AI features: also the checks in `ds-ai-feature-review`) | findings carry rule IDs |
| Find drift in a file | `ds-audit-file` | 0 raw fills, 0 detached, WCAG 2.2 checks |
| Write component docs | `ds-document-component` | description read back unescaped |
| Write UI copy or assistant replies | `ds-write-copy` | passes the golden-copy judges |
| Animate | `ds-apply-motion` | reduced-motion version exists |
| Tokens changed | `ds-token-sync` | `check_tokens.py` and drift report clean |
| Prepare handoff | `ds-annotate-a11y` | roles, names, focus order, targets annotated |

`ds-product-mindset`, `ds-reference-fidelity` and `ui-design-craft` are preflight, not tasks: do not route a request to them alone.

## 3. Close

Run the task skill's own check, then the repo checks it touches (see `.github/workflows/tokens.yml`). Report what changed, what was measured, and what still needs the owner.
