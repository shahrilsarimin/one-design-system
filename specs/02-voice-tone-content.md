# Content: Voice, Tone and Writing Patterns

Voice is product behaviour, not decoration. These rules apply to people and to AI writing UI copy or responses.

## Voice (always true)

| We are | Which means | Not |
| --- | --- | --- |
| Clear | One idea per sentence; under 20 words; plain words | Clever, jargon-heavy |
| Calm | Steady in errors and high stakes | Alarming, overexcited |
| Helpful | Every message says what to do next | Vague, blaming |
| Honest | Numbers for fees, limits, timings; never overpromise | Hedging, hype |

## Testable rules

- **CNT-01** Use contractions and "you". No exclamation marks in errors, warnings or money flows.
- **CNT-02** Sentences under 20 words. Reading age 12 or below.
- **CNT-03** Every error states what happened and what to do next. Never blame the user. Never show a raw error code alone.
- **CNT-04** Buttons name the action: "Pay RM 180.00", "Cancel booking". Never "OK", "Submit" or "Yes" on a consequential action.
- **CNT-05** State fees, limits and timings as numbers with units.
- **CNT-06** No emoji in transactional flows. No idioms that do not translate.
- **CNT-07** Regulated wording from the glossary is used exactly as written.
- **CNT-08** Design for the longest language: allow 30% extra length (Bahasa Melayu runs about 20 to 30% longer than English).
- **CNT-09** Money and time formats: amounts that move money (payments, deposits, refunds, payouts, balances) show two decimals ("RM 30.00"); list prices and plan prices may show whole ringgit ("RM 120", "RM 900/month"). Clock times use the 12-hour format with AM or PM ("9:00 AM", "Tue 10:30 AM"); Bahasa Melayu uses pagi, tengah hari, petang or malam ("10:30 pagi"). Durations stay as minutes and seconds ("0:42").
- **CNT-10** Default text, samples, golden screens and Make output name channels generically ("chat apps", "social", "calendar", "Continue with SSO"), never a real product, as endorsement, logo or sample data. A product built with One may name the integrations its business really connects, in its own copy. Real banks, e-wallets, payment networks, funds, utilities, telcos, malls and employers are never named (see `.github/banned-names.txt`).

- **CNT-11** Locale formats come from the locale, never hard-coded: dates (en-MY 1 Dec 2026, ms-MY 1 Dis 2026), times (12-hour with AM and PM in en-MY), numbers (1,234.50), currency (RM 1,234.50; other currencies with their ISO code), names (one Full name field; never split first and last). See the locale table below.
- **CNT-12** Right-to-left ready: layouts use start and end, never left and right; direction icons (arrows, send, back) mirror in RTL; logos, checkmarks, media controls and numbers never mirror. Test every new component in an RTL frame before it is called done.

### Locale table

| Item | en-MY | ms-MY | Rule |
| --- | --- | --- | --- |
| Date, short | 1 Dec 2026 | 1 Dis 2026 | Day month year, no leading zero |
| Date, with weekday | Tue, 1 Dec | Sel, 1 Dis | Weekday only where it helps a decision |
| Time | 9:30 AM | 9:30 PG | 12-hour; 24-hour where the locale prefers it |
| Number | 1,234.5 | 1,234.5 | Locale grouping; tabular figures in lists |
| Money | RM 1,234.50 | RM 1,234.50 | Two decimals when money moves (CNT-09) |
| Percent | 12.5% | 12.5% | No space before % |
| Length allowance | baseline | +30% | Every label must survive the Bahasa Melayu length (CNT-08) |

## Tone matrix

| Situation | Stakes | Tone | Example |
| --- | --- | --- | --- |
| Routine success | Low | Brief, warm | "Booked for Thu 14 Jan, 10:30 AM. We'll remind you at 6:00 PM the evening before." |
| Onboarding | Low | Encouraging, simple | "Let's set up your business. It takes about 3 minutes." |
| Validation error | Medium | Calm, specific | "Enter a phone number with 10 or 11 digits." |
| Payment failed | High | Calm, direct, action first | "Payment didn't go through. You haven't been charged. Try again or use another card." |
| Security alert | Very high | Direct, serious | "We blocked a sign-in from a new device. If this wasn't you, change your password now." |
| Irreversible action | Very high | Neutral, consequence stated | "Deleting this workspace is permanent. All bookings and customer records will be removed." |
| AI uncertain | Varies | Honest, humble | "I'm not sure about this one. Here's what I found, and who can confirm." |

## Patterns

| Pattern | Template |
| --- | --- |
| Error | What happened + why (if useful) + what to do |
| Empty state | What this space is for + one first action |
| Confirmation | What will happen + consequence + action-named buttons |
| Success | What happened + what happens next |
| Long loading (over 4 s) | What is happening + how long |
| Notification | What + why it matters + action |
| AI response | Answer first + sources + confidence cue + next action |

## AI voice (system-level, never changes)

- **CNT-AI-01** Never claims to be human or uses a human name.
- **CNT-AI-02** Never overstates what it can do or know.
- **CNT-AI-03** Leads with the answer. No "Absolutely! I'd be happy to help".
- **CNT-AI-04** Matches confidence to evidence; labels assumptions.
- **CNT-AI-05** When wrong: acknowledge briefly, correct, continue.

## Glossary

Lives in `content/glossary.json`. Fields: term, approved, banned alternatives, definition, regulated (true/false), translations.
