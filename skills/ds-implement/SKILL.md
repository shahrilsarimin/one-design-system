---
name: ds-implement
description: Implement a Figma frame in code using the design system's Code Connect components and tokens via the Figma MCP server, then lint until clean. Use when turning designs into production UI.
---

# Implement a design in code

1. Get the frame through the Figma MCP server (`get_design_context` with the node link).
2. For every element, prefer the Code Connect snippet. Import from the design system package; never re-create a component that exists.
3. Use tokens (CSS variables or platform equivalents) for every colour, space, radius, type and motion value. No literals.
4. Implement every state shown or implied: empty, loading, error, disabled, focus.
5. Carry over accessibility annotations: roles, labels, focus order, keyboard handling, announcements.
6. Run the project's lint, type check, accessibility tests and token lint. Fix and re-run until they pass.
7. In the pull request, list the components used, any missing component (file a DS request), and rule IDs applied.

If a Code Connect mapping is missing, say so and ask before writing a one-off.
