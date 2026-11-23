---
name: ds-annotate-a11y
description: Add accessibility annotations to frames - roles, accessible names, focus order, keyboard behaviour, announcements and touch targets - so engineers and coding agents implement them. Use before handoff.
---

# Annotate accessibility

For each interactive element and each landmark in the selected frames, add a Dev Mode annotation with:

1. **Role** (button, link, heading level, textbox, dialog, alert, status, tab, list)
2. **Accessible name** (visible label or the text a screen reader should say)
3. **Focus order** number; note focus traps for dialogs and sheets and where focus returns on close
4. **Keyboard**: Enter, Space, Escape, arrow keys as relevant
5. **Announcements**: what is announced for errors, loading and success (role=alert or role=status)
6. **Touch target**: at least `platform/touch-target` (44 pt iOS, 48 dp Android, 40 px web); flag anything smaller
7. **Motion**: confirm a reduced-motion alternative exists

Then list failures: missing labels, colour-only meaning, contrast issues, small targets. Cite SYS-04 and CMP-06.
