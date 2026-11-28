---
name: ds-document-component
description: Generate the documentation for a design system component from its real properties - description field, usage rules, states matrix, accessibility notes and a Specs entry. Use after building or changing a component.
---

# Document a component

1. Read the component set: variant properties and options, booleans, text, instance swaps, slots, bound variables.
2. Write the **description field** using this template, and set it on the component set:
   ```
   Purpose: <one line>
   Use when: <situations>
   Do not use when: <situation> -> <alternative component>
   Rules: CMP-<NAME>-01, -02
   ```
3. Draft the **Specs entry** in the AI-ready format: purpose, use when, do not use when, variant selection table, numbered rules with IDs, tokens used, accessibility (role, name, keyboard), motion, code (Code Connect snippet), good and bad examples.
4. Build the **states matrix** frame on the component page from instances (not the main component).
5. Run DS Component Readiness and list anything still failing.

When a script edits a description, set the full plain text. In the use_figma runtime `description` reads back HTML-escaped (`"` as `&quot;`), so appending to the value you read stores the escapes as visible text; unescape first, and after writing check that the read-back has no `&amp;quot;`, `&amp;lt;` or `&amp;#39;`.

Ask before inventing rules the team has not agreed. Mark guesses as "proposed".
