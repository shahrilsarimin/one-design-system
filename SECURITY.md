# Security

One DS contains design tokens, documentation, reference React components, Figma plugins and Figma scripts. It holds no secrets, credentials or customer data, and none may be added (CI and review check for this).

## Reporting a problem
If you find a security issue (for example a plugin that sends data off the canvas, an injection risk in a Figma script, or a committed secret), do not open a public issue. The repository is private, so only invited collaborators can see it and GitHub private vulnerability reporting is not available. Report it privately to the owner through the GitHub profile of @shahrilsarimin (or as a draft security advisory if you have admin access) and include the file, the steps to reproduce and the impact. You will get an answer within 7 days.

## Rules for contributors
- No API keys, tokens or personal data in any file, including plugin source (plugin source is readable by anyone who runs it).
- Plugins work on the current file only and make no network requests.
- Examples use invented names and never real customers. No real bank, e-wallet, fintech, payment network, fund, utility, telco, mall, messaging-app or employer names.

## Known development-only advisories

None. `code/package.json` `overrides` pin glob, minimatch and zod to patched releases, so `npm audit` reports 0. Dependabot (`.github/dependabot.yml`) watches for upstream fixes.

