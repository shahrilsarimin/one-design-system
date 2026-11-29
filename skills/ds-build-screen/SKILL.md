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

## Screen quality bar (from the 26 Nov 2026 phone-flow audit)
A screen that passes tokens and components can still look unfinished. Every phone screen also meets these:
- **Surface**: app screens sit on `color/surface/sunken`; related rows (List item, Field review row, Payment row, Notification item, Consent row, Aqad-style steps) sit together in a white `section` frame (`color/surface/base`, `radius/lg`, gap 0, dividers between rows, no divider on the last). Nothing white sits on stone with square corners.
- **Device chrome**: every phone screen shows where it runs: the status bar at the top and the home indicator at the bottom (or the bottom navigation, which carries its own safe area), from the official platform kit. Camera and other dark screens set the kit's Dark colour scheme on both.
- **Headline**: the screen's question or outcome in `display`, two lines, the second line in `color/text/tertiary` (on Gradient Blossom both lines use `color/text/primary` and the panel carries Theme Light, because secondary and tertiary grey fall under 4.5:1 on the pink; on a Deep tone both lines are white).
- **No dead space**: Content leaves at most 200 px free above the footer on a 402 × 874 frame. Fill the gap with what the person needs at that moment, never with decoration: what happens next, a summary of what they submitted, why we ask, accepted documents, alternatives, a help row. Keep the primary action in the footer (thumb reach); do not move it up to hide the gap.
- **Full width**: every input, card, list, Segmented control (each option set to Fill) and OTP row (cells spread) fills the content width; only pills, badges, avatars, chips and icon buttons hug.
- **Status screens** (waiting, approved, declined, submitted): status pill → split headline with the committed date → Status timeline or detail section → what happens next → help. Show the main reason and next steps on any partial or negative outcome.
- **Inbox**: Large Top app bar with the unread count as subtitle → Filter chips (All, Unread with count, then 2 to 4 types) → Today group with "Mark all read" in its Section header → Earlier group → notification settings row. One unread signal per row; every row opens its screen.
- **Push notifications**: show the moment a message arrives as a banner at the top of the screen it interrupts. If the platform kit's banner relies on a glass material the renderer cannot draw, use a floating Notification item (surface/base, `radius/2xl`, elevation/3) and say so in the screen note.
- **Signature moment** (DEC-19): every key screen (home or hub, offer or summary, decision or result, success, empty state) carries exactly one above the fold: a Gradient hero (home balance or revenue card, offer or financing summary, onboarding, celebration, covers), a glass illustration (check for success, link for connect and consent; 72 px on phones) or the Grid pattern. Never two on one screen, never on routine form steps, never behind dense text.
- **Primary action**: one black pill per screen (the One theme). Never recolour it by hand; switch the Brand mode (for example Electric) instead.
- **Glass**: only the floating control layer (Bottom navigation, Floating capsule nav, a floating action bar, chips over media or the Gradient). Cards, lists, sheets and dialogs stay solid; High contrast turns glass opaque.

## Check
10. Run ds-audit-file on the result (including the measured screen checks) and fix every finding.
11. Run the DS Contrast Check plugin in Light and Dark.

## Return
- The frame(s)
- Rule IDs applied
- Open questions and any component proposals

## Never
- Detach instances or recreate components by hand.
- Redraw or recolour the logo.
- Guess when the brief is ambiguous.
