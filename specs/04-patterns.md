# Patterns

Patterns encode judgment about flows. Each one is a decision record with numbered rules.

## Rules

- **PAT-01** Build patterns only from published Core components, including the Sections sets.
- **PAT-02** Start every page from the matching Sections set (`Dashboard shell`, `Booking dashboard`, `Settings page`, `Checkout`, `Auth screen`, `Onboarding flow`) in the right `Viewport` variant. Do not change its layout grid.
- **PAT-03** Every data view shows empty, loading and error states.
- **PAT-04** Forms: labels above fields; validate on blur; show an error summary on submit when more than one field fails; keep progress for forms longer than one screen.
- **PAT-05** Irreversible or money-moving actions use the Review & confirm pattern: what, to whom, amount, fee, timing, consequence, action-named button, undo where possible.
- **PAT-06** Search always offers recovery when there are no results (suggestions, clear filters, contact).
- **PAT-07** Onboarding shows value before asking for data or permissions; ask for permissions in context.
- **PAT-08** Notifications have a priority level; users can control non-essential ones.

## Pattern record template

```
# PAT-<AREA>-<NN>: <Name>
Problem: <user job and pain, with evidence links>
Use when / do not use when:
Flow: <link to FigJam or canvas flow>
Rules: PAT-<AREA>-<NN>.1, .2, .3
Content: <copy templates per state>
Accessibility: <focus management, announcements, keyboard path>
Metrics: <what success looks like>
Status: draft | stable | deprecated
```

## Page sets in Core

| Page | Core set | Viewports |
| --- | --- | --- |
| Dashboard | `Dashboard shell`, `Booking dashboard` | Mobile, Tablet, Laptop, Desktop |
| Settings | `Settings page` | Mobile, Tablet, Laptop, Desktop |
| Review and pay | `Checkout` | Mobile, Tablet, Laptop, Desktop |
| Sign in | `Auth screen` | Mobile, Tablet, Laptop, Desktop |
| Onboarding | `Onboarding flow` (Business type, Services, Opening hours) | Mobile, Tablet, Laptop, Desktop |
| Marketing | `Hero split`, `Feature grid`, `Pricing section`, `FAQ section`, `CTA band` and the other Sections | Mobile, Tablet, Laptop, Desktop |
| Empty, loading, error | `Empty state`, `Skeleton`, `Error state` | any |

Step-by-step recipes for these pages and for AI chat are in `make-kit/guidelines/patterns.md`. List and detail: `List item` rows beside a detail pane built from `Stat tile`, `Status timeline` and `Button` (reference: Golden Screens › Lists & detail · Tablet). Search results: `Search field`, removable `Filter chip`s, `List item` rows and an `Empty state` with recovery (PAT-06; reference: Golden Screens › 05 Search results · Fitness).
