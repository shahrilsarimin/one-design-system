---
name: ds-audit-file
description: Audit a Figma file or selection for design system drift - raw values, detached instances, off-library components, default layer names and missing states - and propose fixes. Use before handoff, in the weekly audit, or during the Phase 0 study.
---

# Audit a file for design system drift

## Scan
1. Raw colours, spacing and radii not bound to variables. For each, find the semantic variable that matches (use the DS Token Swapper plugin for bulk fixes).
2. Detached instances and components from libraries other than the DS libraries.
3. Local styles or variables created in a product file (TOK-03).
4. Default layer names (Frame 12, Rectangle 3).
5. Data views missing empty, loading or error states.
6. Text that fails contrast (use DS Contrast Check).

## Report
- Totals per category, then the top 10 worst offenders with their layer names.
- A drift score: share of style values bound to variables.
- For Phase 0, cluster findings into "legitimate need" (the system lacks something) vs "habit" (the system has it).

## Do not
- Fix anything without being asked. Propose first.
- Delete layers.
