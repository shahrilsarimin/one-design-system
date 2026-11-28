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
7. Measured screen checks for phone frames (run `scripts/figma/screen_audit.js` with use_figma; it reads only):
   - free space in Content above the footer (flag over 200 px, fail on overflow);
   - missing status bar or home indicator / bottom navigation;
   - library instances in a vertical auto-layout that do not fill the content width (pills, badges, chips, avatars and icon buttons excepted);
   - filled cards or frames over 200 × 40 with square corners that are not inside a `section`;
   - raw fills on frames, and text whose fill segments are not bound to a colour variable (check every styled segment, so split-colour headlines are covered).
8. Component, style and variable descriptions that show escaped characters as text (the read-back contains `&amp;quot;`, `&amp;lt;` or `&amp;#39;`).
9. Bound fills that nothing shows: a fill bound to a variable under an opaque fill or gradient, so changing the token changes nothing on screen.

## Report
- Totals per category, then the top 10 worst offenders with their layer names.
- A drift score: share of style values bound to variables.
- For Phase 0, cluster findings into "legitimate need" (the system lacks something) vs "habit" (the system has it).

## Do not
- Fix anything without being asked. Propose first.
- Delete layers.
