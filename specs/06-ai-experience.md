# AI Experience

AI features share one set of components, behaviour rules and patterns, so trust is earned the same way everywhere.

## Rules

- **AI-01** Every AI feature has a behaviour spec (template below) before design starts.
- **AI-02** Show where AI is present: an `Agent status` instance ("AI receptionist · Online") at the top of any AI surface, and the `Chat message` `Sender:AI agent` variant, whose name line says it is AI.
- **AI-03** Factual claims cite a source: a `Link` (`Style:Standalone`) under the answer inside the AI `Chat message`, naming the page or document ("Price list · updated 2 Nov").
- **AI-04** Show a confidence signal when the answer could be wrong in a way that matters.
- **AI-05** Choose the autonomy level by risk. Default to the lowest level that delivers value.
- **AI-06** Any action that moves money, shares data or cannot be undone needs an intent preview and confirmation.
- **AI-07** Every agent action is logged in an activity log built from `Timeline` (`Type:Activity`) or `Status timeline`, with undo where possible (`Toast` `Type:With undo`).
- **AI-08** Offer a human handoff when the spec requires it, when the user asks, or after 2 failed attempts.
- **AI-09** Feedback controls on every AI response; feedback flows into the golden dataset review.
- **AI-10** Explain in the user's terms: "Because you said X, I did Y".

## Autonomy levels

| Level | Name | Required UI |
| --- | --- | --- |
| 1 | Observe and suggest | `Card` with a suggestion and a dismiss `Icon button` |
| 2 | Plan and propose | Intent preview in a `Card` + `Description list`: Proceed, Edit, Do it myself (`Button group`) |
| 3 | Act with confirmation | `Dialog` (`Type:Confirm`) stating amount, who is affected and the consequence |
| 4 | Act autonomously (pre-approved tasks only) | Activity log (`Timeline`), undo (`Toast`), `Notification item` |

## Model choice

| Task | Model class | UX |
| --- | --- | --- |
| Autocomplete, classification | Small, fast | Instant; no loading state |
| Summaries, drafting, Q&A | Mid-size | Stream; show sources |
| Multi-step actions, sensitive decisions | Largest capable | Show steps; confirm before acting |

## Behaviour spec template

```
# Behaviour spec: <feature> (AI-<CODE> v<n>)
Job: <job to be done and user>
In scope: <...>
Out of scope (refuse or hand off): <...>
Sources and citation: <...>
Voice: content rules CNT-AI-01..05
Autonomy: level <n>; actions needing confirmation: <...>
Uncertainty: <what it says when unsure>
Escalation: <when and how it hands off>
Safety: <masking, disclosures, topic limits>
Format: <length, structure>
Model and latency budget: <...>
Evals: golden-behaviour/<code> (<n> items); rubric in evals/
Owner: <squad>; compliance review: <cadence>
```

## Metrics

| Metric | Healthy range (adjust to risk) |
| --- | --- |
| Plan acceptance without edits | Above 85% |
| "Do it myself" overrides | Under 10% |
| Undo rate per task | Under 5% |
| Escalation rate | 5 to 15% |
| Recovery after escalation | Above 90% |
