---
name: ds-reference-fidelity
description: Use before creating or changing any brand asset, token, component or doc board when a reference design exists (for One: the owner's reference file, listed in figma/file-map.md under References). Extract, don't invent.
---

# Reference fidelity (learned from the v0.3 drift, 22 Nov 2026)

v0.3 invented a green logo pixel, a wordmark lockup, a pixel-field pattern, pixel spot illustrations,
glow/graphite materials, a logo animation and an AI loader. None existed in the reference. v0.4 removed them.
This skill makes the agent extract first and invent nothing.

## Order of work
1. **Audit the reference (read-only).** Run a histogram script on the reference node: solid fills (with opacity and
   text vs shape), strokes, fonts (family, style, size, line height, tracking), radii, effects, auto-layout gaps and padding,
   image hashes, icon component names. Attach the result (JSON) to the pull request or the Figma branch description, so reviewers can trace every value.
2. **Map, don't guess.** Every token value must trace to a sampled value or a documented accessibility fix. Record the
   source count in the token description (e.g. "#858788, 87× in reference").
3. **Assets are copied, never redrawn.** Logo = supplied SVG via createNodeFromSvg, unchanged geometry. Patterns =
   rebuilt node for node from serialized geometry (positions, opacity, blur, masks). Illustrations = supplied PNGs only.
   Icons = Lucide from DS · 07 Icons (1.5 stroke, colour bound to icon tokens, DEC-17). Never redraw icons.
4. **Components match the reference anatomy first**, then add states the reference lacks (focus, error, disabled) using
   existing roles. Note every addition as "added for accessibility" in the description.
5. **Anything new goes to the Sandbox page** in DS · 01 Brand (`PapcFUCH1zWzCXKOSVi7Uy`) as a frame labelled EXP · exploration, never into the libraries,
   until the owner approves it.
6. **Motion:** transitions only unless the owner asks for animation.

## Checks before publishing
- [ ] No asset, colour, font or effect without a source in the reference audit or an approved Sandbox exploration
- [ ] Contrast check passes (scripts/build_tokens.py)
- [ ] Screenshot of the new board next to the matching reference screen
- [ ] Changelog entry names what was taken from where

## Known limits
- Raster images cannot be moved between files by hash or shell upload in this environment; leave a sized slot and ask the
  owner to drop the supplied PNG in (or paste from the reference file).
