# Contributing to One DS

One DS is a product with one owner (the design system owner). Contributions follow the governance rules in [specs/08-governance.md](specs/08-governance.md). This page is the practical version.

The repository is private: contributions come from collaborators the owner has invited. Ask the owner for access before opening an issue or a pull request.

## What to contribute
- **Fix:** a wrong token value, a broken variant, a contrast failure, a doc error. Patch release.
- **New component or variant:** needed in 3 or more real screens, not covered by composing existing parts. Minor release.
- **Breaking change:** renamed tokens or properties, removed variants. Major release, with a decision record. Exception until the first external consumer: see [DEC-18](specs/decisions/DEC-18-viewport-names-and-pre-adoption-versioning.md) (minor release with a migration table).

## How
1. **Open an issue** (templates in `.github/ISSUE_TEMPLATE/`) with: the problem in one sentence, screenshots of where it is needed, and which industries or flows use it.
2. **Prototype** with existing components and tokens, marked `DS gap / <name>` in Figma or `// DS gap: <name>` in code.
3. **Spec it** with the checklist under "Building a component that does not exist" in `make-kit/guidelines/patterns.md`, and the Doc frame format in `specs/03-components.md` (CMP-11): purpose, anatomy, usage modes, states (default, hover, pressed, focus, disabled, loading, error, empty), tokens, accessibility (role, keyboard, contrast, touch target), content rules, do and don't.
4. **Build:**
   - Figma: a component set in DS · 02 Core Components on the right page, with every visual property bound to variables (fills, strokes, padding, gap, radius), text styles on every text layer, nested instances for shared parts, and a `Doc · <Name>` card beside it.
   - Repo: add the entry to `scripts/catalog.py`, re-export `figma/core-components.tsv`, add a Code Connect template in `code/figma/` when a code component exists, and a line in `CHANGELOG.md`.
5. **Check:** run `python3 scripts/build_tokens.py` (0 contrast failures), the rest of the build in the order listed in the README, the Contrast Check and Component Readiness plugins, and one Figma Make prompt that uses the new component.
6. **Review:** design, accessibility and content review, then publish the library with a description that matches the changelog.

## Rules that never bend
- Never hardcode a value that a token covers.
- No real bank, e-wallet, fintech, payment network, fund, utility, telco, mall, messaging-app or employer names in examples or screenshots, including text inside images (CI checks text only, so check every screenshot by eye). Use invented names (Klinik Seri Melati, Studio Lima).
- The owner's GitHub handle appears only where GitHub needs it: the repository URL (llms.txt, llms-full.txt and scripts/build_llms.py, which generates them, and SECURITY.md), `.github/CODEOWNERS` and the noreply commit author. The owner's full name appears only in LICENSE. No personal email anywhere.
- Keep this project in the personal Figma team and personal GitHub account; it is separate from any employer work.

## Licence of contributions

By opening a pull request you confirm that you wrote the contribution or have the right to submit it (the Developer Certificate of Origin, https://developercertificate.org; sign off your commits with `git commit -s`), and you grant the copyright holder a perpetual, worldwide, royalty-free licence to use, modify, relicense and distribute it as part of One DS. You keep the copyright in your contribution.
