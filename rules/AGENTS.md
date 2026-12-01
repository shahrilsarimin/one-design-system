# Design system rules for coding agents

Copy this file into every product repo that uses One DS as `AGENTS.md` (or `CLAUDE.md`, or your editor's rules file).

## Always

- Build UI from One DS: the React reference components in `code/react` (package name `@one-ds/react`; it is vendored, not on npm: copy `code/react` into the app or import it by path), the One CSS `make-kit/styles.css` (in Figma Make: `import "@make-kits/one-ds/style.css"`), and Lucide icons at `strokeWidth={1.5}`. Never re-create a component that exists.
- Get designs through the Figma MCP server. Prefer Code Connect snippets over generated markup.
- Use tokens for every colour, space, radius, type and motion value: `var(--color-*)`, `var(--space-*)`, `var(--radius-*)`, `var(--motion-*)`. No hex, rgb or px literals in styles.
- Choose tokens by intent: `--color-feedback-error-surface`, not "light red".
- Spacing: 8 inside a decision, 24 between decisions (`--space-stack-sm` / `--space-inline-sm` inside, `--space-stack-lg` between stacked decisions, `--space-inline-xl` between side-by-side ones); sections use `--layout-section-y`.
- Implement empty, loading and error states for every data view.
- Carry over accessibility: roles, labels, focus order, keyboard, `role="alert"` for errors, `role="status"` for progress. Touch targets at least `--platform-touch-target` (44 iOS, 48 Android, 40 web; never under 24).
- Respect `prefers-reduced-motion`: use the Reduced motion values.
- Money uses tabular figures: `font-variant-numeric: tabular-nums`.
- Copy follows the content rules in `specs/` and the One DS voice. Regulated wording comes from `content/glossary.json` unchanged.
- Cite rule IDs from DS Specs (for example TOK-01, PAT-05) in pull request descriptions when they shaped a decision.

## Never

- Invent a component, token or icon. If something is missing, stop and write a DS request in the pull request.
- Copy styles from a screenshot. Ask for the Figma link.
- Disable focus outlines or lint rules.
- Hard-code user-facing strings that exist in the glossary.

## Before you finish

Run your product repo's own checks (names vary per repo) and fix until all pass:

```bash
npm run lint        # include a token lint: no literal colours or spacing
npm run typecheck   # One DS: cd code && npx tsc --noEmit -p .
npm run test:a11y   # automated accessibility checks (axe or similar)
```
In Figma, run the One DS Contrast Check plugin on the frames you changed, and the Component Readiness plugin on the component sets you changed.

## Where things are

| What | Where |
| --- | --- |
| Rules for people and agents | One DS repo: `specs/` and `make-kit/kit-files/Guidelines.md` |
| Tokens | Source: `scripts/build_tokens.py`; generated: `tokens/*.tokens.json` and `make-kit/styles.css` |
| Components and Code Connect | One DS repo: `code/react`, `code/figma/*.figma.ts`, `COMPONENTS.md` |
| Component registry (pick components from here first) | One DS repo: `generated/registry.json`, schema `schemas/component.schema.json`; 265 entries with purpose, use and avoid, alternatives, states, tokens, dependencies, accessibility and code status |
| Glossary | One DS repo: `content/glossary.json` |
| Eval results | One DS repo: `evals/results/` (first baseline 2026-12-01, with context, self-judged, draft) |
| Golden screens (eval references) | Figma: DS · Golden Screens |

## Figma MCP setup (once per machine)

```bash
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
# start a new session, type /mcp, choose figma, Authenticate
```
