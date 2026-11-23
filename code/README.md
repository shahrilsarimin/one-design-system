# One DS · React reference components and Code Connect

`react/` holds small reference implementations of the most used One components, written with One CSS variables (`make-kit/styles.css`) and type classes (device chrome reproduces fixed OS measurements, so its sizes are literal), plus a Code Connect template for each Figma set they cover in `figma/*.figma.ts` (15 templates) (parserless templates, the format Figma maintains after August 2026). In Figma Dev Mode, selecting a Button, Text field, Card, Badge, Stat tile, Nav item, Kbd, Segmented control, Gradient, Image placeholder, Status bar, Home indicator, Browser bar (Chrome), Safari toolbar (macOS) or Safari bar (iOS) in DS · 02 Core shows the matching React snippet. The device chrome components (Status bar, Home indicator and the three browser bars) are for mockups and prototypes only, never for shipping product UI.

| Component | Figma node | Code |
|---|---|---|
| Button | 42:386 | react/Button.tsx · figma/Button.figma.ts |
| Text field | 44:171 | react/TextField.tsx · figma/TextField.figma.ts |
| Card | 53:138 | react/Card.tsx · figma/Card.figma.ts |
| Badge | 54:179 | react/Badge.tsx · figma/Badge.figma.ts |
| Stat tile | 53:521 | react/StatTile.tsx · figma/StatTile.figma.ts |
| Nav item | 70:3023 | react/NavItem.tsx · figma/NavItem.figma.ts |
| Kbd | 73:3177 | react/Kbd.tsx · figma/Kbd.figma.ts |
| Segmented control | 45:336 | react/SegmentedControl.tsx · figma/SegmentedControl.figma.ts |
| Gradient | 233:5342 | react/Gradient.tsx · figma/Gradient.figma.ts |
| Image placeholder | 234:672 | react/ImagePlaceholder.tsx · figma/ImagePlaceholder.figma.ts |
| Status bar | 237:1068 | react/DeviceChrome.tsx (StatusBar) · figma/StatusBar.figma.ts |
| Home indicator | 237:1073 | react/DeviceChrome.tsx (HomeIndicator) · figma/HomeIndicator.figma.ts |
| Browser bar (Chrome) | 240:392 | react/DeviceChrome.tsx (BrowserBar chrome) · figma/BrowserBarChrome.figma.ts |
| Safari toolbar (macOS) | 239:304 | react/DeviceChrome.tsx (BrowserBar safari-macos) · figma/SafariToolbarMacos.figma.ts |
| Safari bar (iOS) | 239:227 | react/DeviceChrome.tsx (BrowserBar safari-ios) · figma/SafariBarIos.figma.ts |

The package name `@one-ds/react` is not published to npm: the components are vendored. Copy `code/react` into the app (or import it by path) together with `make-kit/styles.css`.

Publish the mappings. Code Connect needs an Organization or Enterprise plan; on a Professional plan the templates are ready but cannot be published yet. With a token that has Code Connect write scope:

```
cd code && npm install && FIGMA_ACCESS_TOKEN=... npm run connect:publish
```

Adding a mapping: copy any `figma/*.figma.ts`, change the `// url=` line to the component set (`node-id=` from Figma), read each Figma property with `instance.getString / getEnum / getBoolean / getInstanceSwap` (names exactly as in `figma/core-components.tsv`), map every variant value, and render nested instances with `executeTemplate()`. Validate with `npx figma connect parse` and `npx tsc --noEmit -p .`.
