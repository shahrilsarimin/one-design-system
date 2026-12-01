# DEC-20 · Audit closure: small text, reduced motion, brand art, states and the registry

Date: 1 Dec 2026 · Status: Accepted (owner direction: "fix all those gaps, ensure 100%") · Follows the foundation audit of 1 Dec 2026

**Context.** The foundation audit scored One at 67/100 (AI readiness 60, accessibility 71, foundation 69). Most gaps had one clear fix. Five needed a decision, because the right answer was not obvious from the specs.

**Decision 1: 10 px text only on bottom navigation and tab bar labels.** `label/2xs` and `caption/2xs` stay 10 px because iOS and Android set tab bar labels at that size and the icon carries the meaning. Everywhere else text is 12 px or larger (TOK-09).

**Decision 2: reduced motion makes enters a 150 ms fade.** Under reduced motion an element that appears fades in over 150 ms with no movement, so people still see that something changed; every other motion intent is instant and loops stop. The tokens (`motion.reduced`) and DESIGN-LANGUAGE now say the same thing.

**Decision 3: Gradient tones are theme-invariant brand art.** `gradient/blossom` and `gradient/deep-*` hold the same value in all seven Brand modes on purpose: the artwork does not change with the colour theme. The repo writes them into each brand file because each file is a complete mode; that repetition is a build artefact, not token sprawl.

**Decision 4: states live where the interaction lives.** Composite sets (tables, menus, pickers, templates, groups) do not get their own State axis; their description names the nested parts that carry the states. A set that is itself one interactive control gets State (Theme toggle in Core 1.27).

**Decision 5: one generated registry for every AI surface.** `generated/registry.json`, built by `scripts/build_registry.py` from the catalog, the Figma index, the tokens and `content/component-metadata.json`, and validated against `schemas/component.schema.json`, is the single machine-readable source for agents, the Make kit and a future MCP server.

**Consequences.** CI checks token descriptions (`scripts/check_tokens.py`) and the registry schema. WCAG 2.2 criteria have their own rules (GRD-09 to GRD-14). Kanban cards carry a Move to menu as the non-drag alternative.
