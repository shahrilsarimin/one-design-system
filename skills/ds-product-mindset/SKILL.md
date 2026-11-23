---
name: ds-product-mindset
description: Use before designing or reviewing any One screen, flow or Make prompt. Applies the One philosophy (Revolut-level product thinking plus the calm, visible trust of ElevenLabs and Mudah AI) so every screen has one job, one number, visible status and a recovery path.
---

# One product mindset

Read `PHILOSOPHY.md` first. Then, for every screen or flow:

## 1. Frame the job (before any UI)
- User intention in their words ("I need to book a check-up"), not the business's internal structure.
- The one decision or action this screen enables. If there are two, split the screen.
- What complexity stays hidden (scheduling rules, staff rotas, payment processing) and what must surface (price, time, who, deposit, fee, whether it can be undone).

## 2. Build the hierarchy
1. The number (numeric/xl) or the question (Geist Light display, second sentence in text/tertiary).
2. Its freshness or source.
3. One primary action (black pill). Secondary actions are white pills with the elevation/1 ring, or text.
4. Advanced details behind a row, sheet or "Details".

## 3. Reduce decisions
Defaults: last-used option, today, saved details. Ask only for what cannot be inferred. Offer quick amounts.

## 4. Make the invisible visible
Use Status timeline for bookings and orders (Booked → Reminder sent → Checked in), Sync badge for synced data, Skeleton for loading, Toast for confirmations.

## 5. Design the emotional moment
Before (uncertainty) → during (is it working?) → after (relief). Review screens answer: what am I about to book or pay for, when, with whom, how much, what happens next, can I cancel.

## 6. States are part of the product
Empty = activation. Error = recovery (what, why, what to do, did money move, one action). Stale = labelled, never hidden.

## 7. Check
Run the five-second test. Run the One rules in `make-kit/guidelines/Guidelines.md`. Build only from library components; log gaps as DS proposals.

## Benchmarks studied
The owner's named references are ElevenLabs and Revolut (visual language: pill actions, big numbers, staged flows, calm light surfaces) and Mudah AI (service-business patterns: booking, agents, owner dashboards). From the wider category we keep patterns, never names: plain-language status, fees shown before confirm, calm motion, one primary action per view. One adds data freshness and consent across many accounts.
