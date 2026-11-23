---
name: ds-review
description: Review frames or a library update against the design system rules and return findings with rule IDs. Use for design critique, pre-handoff checks, or before publishing a library change.
---

# Review against the design system

Review the selected frames (or the library branch). Report findings; do not change anything unless asked.

## Check in this order
1. **Structure**: published components only, no detached instances, template shell intact (SYS-02, PAT-02).
2. **Tokens**: no raw colours, spacing or radii (TOK-01). Suggest the matching variable.
3. **States**: empty, loading, error present for data views; interaction states on interactive components (SYS-03, CMP-03).
4. **Pattern fit**: the documented pattern is used for the scenario (PAT-..).
5. **Hierarchy**: one clear primary action; scan order matches the task.
6. **Content**: tone matches the stakes; errors say what happened and what to do; buttons name the action (CNT-..).
7. **Accessibility**: contrast, focus order, labels, touch targets, colour not used alone (SYS-04, CMP-06).
8. **Brand level**: expression matches the surface (Functional, Engaging, Expressive; scale in `specs/05-motion.md`).
9. **AI features**: identifier, citations, confidence, confirmation for risky actions, handoff (AI-..).

## Output format
| Severity | Where | Finding | Rule | Fix |
| --- | --- | --- | --- | --- |

Severity: Blocker (ships a defect or risk), Major (inconsistent or confusing), Minor (polish).
End with the top 3 fixes in priority order. Say plainly when something is good.
