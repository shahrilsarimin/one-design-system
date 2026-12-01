# Governance and Contribution

## Contribution path

- **GOV-01** Request: open an issue with evidence (screens, usage count, user problem); the steps are in CONTRIBUTING.md.
- **GOV-02** Triage weekly: duplicate, App tier, Platform tier or Core candidate.
- **GOV-03** Build on a branch against the definition of done (CMP-01..13).
- **GOV-04** Review: designer, engineer, accessibility, content. Run `ds-review` first.
- **GOV-05** Add golden screens items for the new component and run the eval suite.
- **GOV-06** Publish with semver notes; update Specs, the catalog, the Figma index, Code Connect templates (`code/figma/`) and skills in the same release.
- **GOV-07** Announce in the DS channel and the monthly release review.

## Versioning

Semver for libraries and packages: major = breaking, minor = new, patch = fix. Deprecate with the replacement named; keep for two minor releases; then remove. Skills, rules files, datasets and judge prompts are versioned too.

## File hygiene rules and their exemptions
Every text layer uses a library text style and every paint a variable, with three named exemptions. Each exempt layer carries the reason in its layer name so audits can tell it from a mistake:
- **Cover art.** File covers set display type above the product scale (52 to 104 px). Layer names end in "cover art (above the type scale, no text style by design)".
- **Scaled mockups.** Store shots and print mockups in Brand › Applications are scaled copies of real screens; Figma drops text styles when text is scaled. Frame names end in "scaled mockup" or "print artwork".
- **Chart plugin output.** The 21 chart plugins draw a detached frame because a plugin cannot edit inside an instance; the frame keeps tokens and text styles bound and is named "<Chart> · plugin output".
- **Archives.** Pages named "Deprecated · Archive" keep history as it was and are not maintained.

## Rituals

| Ritual | Cadence |
| --- | --- |
| Triage | Weekly |
| AI output audit | Weekly |
| Office hours | Weekly |
| Release review | Monthly |
| DS council | Monthly |
| Health report | Quarterly |

## Service levels

| Request | Response | Resolution |
| --- | --- | --- |
| Critical bug (blocks shipping, accessibility failure) | 1 business day | 1 week |
| Bug | 3 business days | Next minor release |
| New component | 1 week triage | Roadmap decision within a month |
| Question | 1 business day | Same week |

## Metrics we report

Every metric names the tool that measures it on the current Professional plan, so none depends on a feature the plan lacks.

| Metric | Measured by |
| --- | --- |
| Token coverage | `scripts/figma/screen_audit.js` and the Core audit script (unbound fills, strokes, gaps, padding) |
| Description coverage | Core audit script (Use and Avoid lines present); `scripts/check_tokens.py` for tokens |
| Code parity | `generated/registry.json`: components with `code.component` and a Code Connect template |
| Accessibility defects | `tokens/contrast-report.md`, axe tests in `code/tests`, the WCAG 2.2 rules GRD-09 to 14 |
| AI build success | `evals/results/<date>.json` (golden screens, copy, behaviour) |
| Adoption | Figma library analytics (insertions, detachments), available on Professional |
| Design-to-dev cycle time | PR timestamps from handoff to merge |

Check designs and Dev Mode Code Connect join this list when the plan moves to Organization.

## Review sign-off

Every library change records its reviewers in the pull request: design, engineering, accessibility and content, each by name. An agent audit is evidence for a review, never the review itself. Owner: Shahril Sarimin. Backup owner: to be named (open, owner decision).
