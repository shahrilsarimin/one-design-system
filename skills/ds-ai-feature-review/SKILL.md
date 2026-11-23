---
name: ds-ai-feature-review
description: Review the design of an AI feature against the design system's AI experience rules, autonomy levels and guardrails. Use for assistants, agents, AI-generated content and automated actions.
---

# Review an AI feature

1. Is there a behaviour spec (AI-01)? If not, draft one from `specs/` (AI rules) and flag the gaps.
2. Check the autonomy level matches the risk; risky actions have intent preview and confirmation (AI-05, AI-06).
3. Check the Core AI components are used: Agent status (identifier and live state), Prompt composer, Chat message (AI agent sender, sources as Links), Toast With undo (activity and undo), Dialog for confirmation and human handoff.
4. Check guardrails: prompt injection handling for external content, masking of sensitive data, refusal and scope declaration copy, safe failure, emergency stop (GRD).
5. Check voice: never human, answer first, honest uncertainty (CNT-AI-01..05).
6. List the golden behaviour items this feature needs (at least 20, covering refusals, escalations and edge cases).
7. Name the metrics to instrument: plan acceptance, overrides, undo rate, escalation rate, recovery.

Output findings as a table with rule IDs, then the top 3 risks.
