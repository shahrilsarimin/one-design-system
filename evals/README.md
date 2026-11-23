# One DS evals

Three datasets score whether agents build with One correctly: `golden-screens.json` (screens), `golden-copy.json` (UX copy) and `golden-behaviour.json` (assistant behaviour). Judges live in `judges/`; the runner is `run.py`.

## Status (1.6.0)

- 55 items: every one is `draft` or `planned`, and none has `reviewed_by` yet. Draft results are reported as draft.
- No scored run is committed. Scoring calls a model (needs `ANTHROPIC_API_KEY`) and a person must review each item before its results count, so the first baseline is an owner task, not something CI can produce.
- CI runs `python3 evals/run.py --check` on every change: judges exist, rule IDs exist in `specs/`, expected components exist in `figma/core-components.tsv`, and IDs are unique.

## Producing the first baseline

1. Review each item (read the prompt, the expected components and rules, and the linked Golden frame), then record it in `evals/reviews.json`, for example `{"GS-PAY-001": {"status": "ready", "reviewed_by": ["your-handle"]}}`. `reviewed_by` is a list. Do not edit the dataset files by hand: `scripts/make_evals.py` regenerates them and merges `reviews.json`, and `run.py --check` fails a `ready` item with no reviewer.
2. Generate one output per item into `evals/outputs/<item id>.md`: once with no design system context and once with the Figma MCP server, specs and skills (see `baseline-prompts.md`).
3. Run `python3 evals/run.py --outputs evals/outputs`. A run passes only when every dataset has outputs for at least 90% of its items, every high or very high stakes item passes, and at least 90% of the rest pass. Judge calls retry three times and time out after 60 s.
4. Commit `evals/results/<date>.json` as the baseline and note the scores in the CHANGELOG.
