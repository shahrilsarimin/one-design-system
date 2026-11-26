# DEC-17 · Lucide is the single icon set

Date: 22 Nov 2026 · Status: Accepted · Supersedes DEC-14's Vuesax icon choice · Amended 26 Nov 2026 (1.12.0, DEC-19): the library carries the full Lucide set, 2,124 icons (the One set stays the starter page; 1,883 more on "Lucide · full set A to Z")

**Decision.** One uses Lucide (ISC licence) as its only icon family. The Icons library ships 239 curated Lucide
icons on the "Lucide (One set)" page: 24 px grid, 1.5 px stroke, round caps and joins, every stroke bound to
`color/icon/primary`. Vuesax and the earlier Lucide fallback pages move to Deprecated as "Legacy ·".

**Colour rule.** Icons never carry a raw colour. Default `icon/primary`; override per instance with
`icon/secondary`, `icon/tertiary`, `icon/on-action` (on primary pills), `icon/inverse`, `icon/disabled`, or
`feedback/{success,warning,error,info}/icon`. Every icon stroke is bound to a variable, so no icon ships without a colour binding.

**Sizes.** 16 (inline, badges), 20 (buttons, inputs, rows), 24 (navigation, empty states). Scale the instance.

**Why.**
- The One language calls for thin, geometric, single-weight line icons; Lucide at 1.5 px matches.
- Figma Make has `lucide-react` built in, so Make output and the Figma library show the same glyphs with no setup.
- 2,400+ icons in the family cover 100+ industries (clinic, salon, F&B, logistics, education, legal, farming).
  Anything outside the curated 239 is used from lucide-react directly with `strokeWidth={1.5}`.
- Open licence, so the kit is safe to publish on GitHub.

**Consequences.** Core components swap icon instances to Lucide. Make guidelines specify
`import { Icon } from 'lucide-react'` with `strokeWidth={1.5}` and `className="size-5 text-[var(--color-icon-primary)]"`.
