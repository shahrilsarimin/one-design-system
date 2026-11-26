# One · Vision, philosophy and design direction (v1.6)

## Vision
Anyone building a product, in any of 100+ industries, can ship a screen that feels calm, trustworthy and finished on the first try, on every platform, from one design language.

## Two halves, one language
One pairs **calm craft** (white and stone canvases, light display type, one black pill action, soft mesh gradients) with **product discipline** (numbers as the interface, one dominant thing per screen, visible status, fast and reversible flows). See DEC-16.

| | Calm craft gives us | Product discipline gives us |
|---|---|---|
| Canvas | White and stone #F5F3F1, generous space | Dense data that still breathes |
| Type | Geist Light headlines with a tertiary second sentence | Geist Medium tabular numbers as headlines |
| Action | One black pill (a Brand theme may recolour it), white pill + ring for secondary | One primary action per screen, everything else secondary |
| Status | Live states in electric only | Sending → Sent → Completed, never silent |
| Delight | Mesh gradients and slow reveals | Earned moments only, no fake urgency |

## Ten principles
1. **Every screen has one job.** One cognitive task, one primary action (the black pill). Everything else is secondary or hidden.
2. **Numbers are the interface.** The amount, the count or the time is the headline (numeric/xl). Words explain it.
3. **8 inside a decision, 24 between decisions.** Space carries the structure, not lines and boxes.
4. **Show the machine's state, not the machine.** Booked → Confirmed → Checked in. Synced, syncing, stale. Never silent, never technical.
5. **Decide for them, let them undo.** Smart defaults. Ask only what is genuinely needed. Make it reversible.
6. **Errors are recovery paths.** What happened, why, what to do next, in one action.
7. **Consent is a feature.** Say what is read, what is never done and how to stop, in plain words, before asking.
8. **Calm over hype.** White and stone canvas, black ink, colour only for meaning. No dark patterns.
9. **Local by default.** Currency, language length (+30% for longer languages), local names and imagery from the market you serve.
10. **Systems, not screens.** Every screen is built from the library; every new pattern is proposed back to it.

## The five-second test (run on every screen)
1. What is this? (one headline or number)
2. Is it current? (status or freshness)
3. What can I do? (one primary action)
4. What happens next? (next step)
5. Can I undo or fix it? (recovery)

## Design direction
- **Canvas**: white surface/base, stone #F5F3F1 surface/sunken, black ink, warm greys for secondary and tertiary text. Dark and High contrast are full themes, used when asked.
- **Voice in type**: Geist Light display with the second sentence in text/tertiary; Inter for everything read or tapped; Geist Medium tabular for numbers; Geist Mono for code.
- **Shape**: pill actions, chips and search; 12 px fields; 16 px cards; 8 px menu items, tiles and tooltips.
- **Colour**: ink and stone first; the primary is the black pill; electric #0447FF marks live states and the focus ring; six colour themes (such as Electric) recolour the primary, links and eyebrows without touching the material; ember and lilac live inside the Gradient component, one signature moment per key screen.
- **Icons**: Lucide at 1.5 stroke, 12 / 16 / 20 / 24 / 32 from `size/icon/*`, outlined to one vector that scales with its frame, coloured by icon tokens (DEC-17).
- **Motion**: reveal, marquee, orbit, pulse and skeleton classes; all loops stop and reveals appear instantly under prefers-reduced-motion.

## One brand, many platforms
There is one brand. iOS, Android and Web differ only through the **Platform** collection (touch target, margins, bar heights, sheet radius), and mobile, tablet, laptop and desktop through the **Viewport** collection. Components never fork per platform (DEC-15).
