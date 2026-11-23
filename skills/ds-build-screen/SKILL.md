---
name: ds-build-screen
description: Build a product screen from a brief using only the design system's published components, page templates, patterns and semantic variables. Use when asked to design, mock up or build any product screen or flow.
---

# Build a screen with the design system

## Before you start
1. Read the brief. If platform (iOS, Android, Web), viewport (Mobile 390, Tablet 834, Laptop 1280, Desktop 1440), theme, user goal or risk level is missing, ask one short question.
2. Open `specs/` in the repo (and `make-kit/guidelines/patterns.md`). Find the matching page recipe and pattern. Note their rule IDs (PAT-..).
3. Search the libraries (DS · 00 Foundations, DS · 02 Core Components including the Sections page, DS · 07 Icons) for every component you plan to use.

## Build
4. Start from the matching Section or shell component (Dashboard shell, Booking dashboard, Auth screen, Settings page, Checkout). Do not change its grid (PAT-02).
5. Use only library components. If none fits, stop and write a proposal instead of inventing one (SYS-02).
6. Apply semantic variables only. Never use raw hex, rgb or px values (TOK-01).
7. Add empty, loading and error states for every data view (SYS-03).
8. Money-moving or irreversible actions use Review & confirm (PAT-05).
9. Write copy with the ds-write-copy skill. Regulated wording stays exactly as in the glossary.

## Check
10. Run ds-audit-file on the result and fix every finding.
11. Run the DS Contrast Check plugin in Light and Dark.

## Return
- The frame(s)
- Rule IDs applied
- Open questions and any component proposals

## Never
- Detach instances or recreate components by hand.
- Redraw or recolour the logo.
- Guess when the brief is ambiguous.
