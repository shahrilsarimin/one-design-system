---
name: ds-write-copy
description: Write or improve UI copy and AI responses using the design system voice, tone matrix and glossary. Use for labels, errors, empty states, confirmations, notifications and assistant messages.
---

# Write copy in the system voice

## Inputs to confirm
- Where the copy appears (component and screen)
- The situation and its stakes (routine, medium, high, very high)
- Any regulated terms involved (check the glossary)

## Rules (from DS Specs, Content)
- Clear: one idea per sentence, under 20 words, plain words (CNT-02).
- Errors: what happened, then what to do. Never blame; never a raw code alone (CNT-03).
- Buttons name the action ("Book for Thu 14 Jan"), never "OK" on consequential actions (CNT-04).
- Fees, limits and timings as numbers with units (CNT-05).
- No exclamation marks in errors, warnings or money flows (CNT-01).
- Regulated wording exactly as in the glossary (CNT-07).
- Allow 30% extra length for translated text (CNT-08).
- AI voice: never claims to be human, leads with the answer, states uncertainty (CNT-AI-01..05).

## Output
Give 3 options labelled by tone, each with its character count:
1. Clear and direct
2. Friendly and reassuring
3. Professional
Add a fourth, playful option only for low-stakes moments.
Recommend one and say why in one line. Flag any regulated term you used.
