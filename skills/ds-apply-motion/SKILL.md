---
name: ds-apply-motion
description: Add motion to components or screens with Figma Motion using only the design system's semantic motion variables, always with a reduced-motion version. Use when animating transitions, feedback, loaders or AI states.
---

# Apply motion

1. Identify the intent of each change: enter, exit, expand, collapse, feedback, page-transition, attention or ai-thinking (MOT-01).
2. Bind duration to `motion/<intent>/duration` and use the matching easing.
3. Exits are faster than entrances; keep most transitions under 300ms (MOT-03).
4. Never animate layout on data-entry screens (MOT-05). Never block the user (MOT-04).
5. Check the Reduced mode resolves to an instant change or fade (MOT-02).
6. If the motion repeats, make it an animated component so it travels with the component.
7. Return the timeline summary and the CSS export from Dev Mode.

Expressive mode is for onboarding, celebrations and campaigns only (MOT-08).
