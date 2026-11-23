---
name: ds-token-sync
description: Compare the design system's DTCG token files with the Figma Foundations variables, report drift and regenerate the sync scripts. Use after token changes or as a scheduled check.
---

# Sync tokens between code and Figma

1. Run `python3 scripts/build_tokens.py`. Stop if the contrast report shows any failure.
2. Run `python3 scripts/figma_variables_js.py` and `python3 scripts/figma_tier_js.py` to regenerate the Figma scripts (`figma/js/10` to `12`).
3. Read the Foundations file variables through the Figma MCP server and compare with `tokens/_semantic-roles.json` and `tokens/_resolved-palette.json`:
   - Missing in Figma
   - Missing in code
   - Value or alias mismatch
   - Scope or code syntax mismatch
4. Report the drift as a table. Do not overwrite Figma until a person approves.
5. On approval, run the generated scripts (idempotent: they update by name, never duplicate).
6. Write a changelog entry with a semver bump (major if anything was renamed or removed).
