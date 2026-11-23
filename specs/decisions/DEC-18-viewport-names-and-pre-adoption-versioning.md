# DEC-18 · Viewport names, design frames and pre-adoption versioning

Date: 22 Nov 2026 · Status: Accepted

**Decision 1: viewport names.** Breakpoints and grids use the same four names as the Viewport variable modes and the
component `Viewport` property: **mobile, tablet, laptop, desktop**. Breakpoints are 0 / 640 / 1024 / 1440. Design
frames are Mobile 390 (iPhone mockups 402 × 874, Android 412), Tablet 834, Laptop 1280 and Desktop 1440; every
Section variant uses exactly these widths, and content wider than `layout/content-max` is centred.

**Migration (from the 1.0 System tokens).**

| Old token | New token |
|---|---|
| `breakpoint/compact` (0) | `breakpoint/mobile` (0) |
| `breakpoint/medium` (600) | `breakpoint/tablet` (640) |
| `breakpoint/expanded` (840) | `breakpoint/laptop` (1024) |
| `breakpoint/large` (1200) | `breakpoint/desktop` (1440) |
| `grid/{compact,medium,expanded,large}/{columns,margin,gutter}` | `grid/{mobile,tablet,laptop,desktop}/{columns,margin,gutter}` |
| CSS `--breakpoint-compact` … `--grid-large-*` | `--breakpoint-mobile` … `--grid-desktop-*` |

**Decision 2: pre-adoption versioning.** Until One DS has a consumer outside its owner's own files (no published
product depends on it yet), renames that come out of audits ship in a **minor** release with a migration table like
the one above instead of a major release. From the first external consumer onward, CONTRIBUTING.md applies strictly:
renames and removals are major releases with a decision record. The 1.2.0 release applies this rule: it groups the
viewport rename above, new variants, the List item `Leading icon` property and new tokens (gradient stops,
`color/focus/halo`, `space/overlap/*`) into one minor release.

**Why.**
- Three naming schemes (Material compact/medium/expanded, product mobile/tablet, and pixel widths) confused Make
  prompts and audits. One vocabulary across tokens, modes, variants and docs removes the translation step.
- 1024 is the common laptop breakpoint, but most laptops render 1280 wide, so frames are drawn at 1280 to show the
  layout people actually see; 1440 stays the desktop reference used by ElevenLabs and Revolut marketing pages.
- A major version for a library nobody consumes yet would signal breakage that does not exist.

**Consequences.** `scripts/build_tokens.py` emits only the new names; `figma/js/10-sync-primitives-brand-system.js`
writes them to the System collection; the Make kit guidelines state frames and breakpoints together; covers and
changelogs read v1.2.
