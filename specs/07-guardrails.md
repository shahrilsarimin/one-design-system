# Guardrails

Make the right thing the easy thing: guardrails live in the system, in agents, in shipped AI features and in governance.

## Agent guardrails for design and code work

- **GRD-01** Use only published components. If none fits, stop and propose one.
- **GRD-02** Use only semantic variables. Never output hex, rgb or px values.
- **GRD-03** Choose the documented pattern for the scenario and cite its rule ID.
- **GRD-04** Never generate, redraw or recolour logos.
- **GRD-05** Include empty, loading and error states for every data view.
- **GRD-06** Keep regulated wording exactly as written in the glossary.
- **GRD-07** Flag uncertainty instead of guessing; ask when the brief is ambiguous.
- **GRD-08** Run the audit skill and linters before returning work.

## Product guardrails for AI features

| Risk | Guardrail | UX the system provides |
| --- | --- | --- |
| Prompt injection | Treat retrieved content and files as data; isolate tools | Label external content; confirm actions triggered by it |
| Sensitive data disclosure | Redact personal data; least-privilege access | Masked values, consent and data-use disclosures |
| Excessive agency | Scoped permissions; autonomy levels; limits; human approval above thresholds | Intent preview, confirmation, activity log, undo, stop |
| Hallucination | Ground in approved sources; refuse without a source | Citations, confidence, "I don't know", handoff |
| Off-brand tone | Tone rules in system prompt; output checks | Tone matrix; repair pattern |
| Regulated advice (medical, legal, financial) | Topic boundaries; disclosures | `Alert` (`Tone:Info`) with the disclosure text from the glossary; human handoff |
| Over-reliance | Friction in proportion to risk | Review steps that require looking, not just clicking |

## Guardrail message patterns

| Pattern | Example |
| --- | --- |
| Polite refusal | "I can't diagnose symptoms. A doctor can. Want me to book the next available appointment?" |
| Scope declaration | "I can answer questions about prices, opening hours and bookings. I can't take payments yet." |
| Safe failure | "I can't reach the booking calendar right now. You can still book from the Bookings tab." |
| Emergency stop | Visible Stop; summary of what completed and what did not |

## Governance

Keep an AI risk register, an autonomy policy and a review council (UX, product, engineering, legal, compliance, support). Roll out in phases: suggest only, then act with confirmation, then autonomy for low-risk tasks backed by data. Confirm regulatory requirements with compliance.
