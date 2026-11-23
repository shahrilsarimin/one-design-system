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

Adoption (insert vs detach), token coverage, Code Connect coverage, accessibility defects, AI build success and adherence on golden screens, design-to-dev cycle time, satisfaction.
