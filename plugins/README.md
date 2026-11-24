# One DS Figma plugins (v1.6)

Four development plugins that keep files on-system, and 21 chart plugins (one per Core chart) that fill a chart with your data. Each folder has `manifest.json`, `code.ts` and `ui.html`.

| Plugin | What it checks |
|---|---|
| Contrast Check | WCAG 2.2 AA for every text layer on a solid background in the selection (4.5:1, 3:1 for large text); text over gradients or images is skipped and counted |
| Component Readiness | Description (purpose, Use, Avoid), auto layout, unbound colours, gaps, padding, radii and stroke weights, text without styles, frames that copy a library component, default layer names, property naming, variant count (100 max), single-option axes, size values as words, complete variant matrix, states |
| Content Stress Test | Longer text (default 1.3x), very long words, large numbers, a Malay sample, empty values; Restore brings back the exact original, styled ranges included |
| One · <chart> (21) | Not a check: one plugin per chart (Line, Bar, Area, Donut and pie, Sparkline, Funnel, Heatmap, Stacked bar, Combo, Scatter, Histogram, Waterfall, Gauge, Bullet, Calendar heatmap, Treemap, Radar, Box plot, Sankey, Gantt, Candlestick). The panel shows only the inputs that chart needs: a row per bar, slice, step or task (Add row for as many as needed, × to remove), with value and % where the chart uses them, plus Type, Viewport, title, subtitle, series names, unit and position, what the marks show (nothing, value, %, both), a closing total label (Waterfall), a today marker (Gantt) and a scale max (Gauge, Bullet). Generate imports the Core set, picks the variant, detaches it and redraws the marks from the rows, so colours, text styles and token bindings stay; Update selected rewrites a chart the plugin made (the rows are saved on it). Rows are checked before drawing (numbers, order for Box plot, high and low for Candlestick, start and length for Gantt). Source: `charts/engine.js` (drawers), `charts/glue.js` (plugin main), `charts/ui.html` (shared panel); `python3 bundle.py` writes `out/<chart>.ts`, which is uploaded as each plugin's code.ts; plugin ids in `charts/ids.json`. Needs DS · 02 Core Components enabled in the file |
| Token Swapper | Scan reports raw colours, gaps, padding and radii (reads only, imports nothing); Bind matches them to Theme, Space and System tokens in each layer's own mode. Colours: nearest within the tolerance, exactly scoped tokens first. Numbers: exact value only, preferring the role family (stack gaps in columns, inline gaps in rows, inset for padding, semantic radius names) and then exact scope; it reports a tie when two tokens remain equal |

## Run locally
1. `cd plugins && npm ci && npm run build` recompiles each `code.ts` to `code.js` (compiled `code.js` files are committed, so you can also import straight away).
2. Figma desktop → Plugins → Development → Import plugin from manifest → pick `plugins/<name>/manifest.json`.

All of them only read and write the open file (the chart plugins also import Core components from the enabled library); none use the network.

## Generative plugins in Figma
The four checks and the 21 chart plugins are also published as Figma **generative plugins** in the owner's Figma account library, so they run without importing a manifest:

| Plugin | Generative plugin id | Try in a new file |
|---|---|---|
| DS Contrast Check | 7727f7d4-2016-41b7-91d7-7571e6da2b17 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=7727f7d4-2016-41b7-91d7-7571e6da2b17&try-tool-resource-type=gen_tool&type=design&mode=design) |
| DS Component Readiness | bedafb5e-27f6-4b05-9c9f-d0c6dff732a4 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=bedafb5e-27f6-4b05-9c9f-d0c6dff732a4&try-tool-resource-type=gen_tool&type=design&mode=design) |
| DS Content Stress Test | 324dd2af-7bc0-43d7-8d9e-d6c13a886cd3 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=324dd2af-7bc0-43d7-8d9e-d6c13a886cd3&try-tool-resource-type=gen_tool&type=design&mode=design) |
| DS Token Swapper | 4feaa5c0-7b7e-4c2b-a3ed-7c77bcea375b | [open](https://www.figma.com/file/new?try-tool-resource-content-id=4feaa5c0-7b7e-4c2b-a3ed-7c77bcea375b&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Bar chart | c6be03a9-a60f-4c5c-b234-ebc2e5228651 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=c6be03a9-a60f-4c5c-b234-ebc2e5228651&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Line chart | 9df4a163-23ef-490a-a468-43333f636d13 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=9df4a163-23ef-490a-a468-43333f636d13&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Area chart | e57d779f-1581-4414-b20b-32de16dd0e4d | [open](https://www.figma.com/file/new?try-tool-resource-content-id=e57d779f-1581-4414-b20b-32de16dd0e4d&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Donut and pie | a56e1672-4829-482e-9553-108d13a8cf8f | [open](https://www.figma.com/file/new?try-tool-resource-content-id=a56e1672-4829-482e-9553-108d13a8cf8f&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Sparkline | 1dc3ace1-0da6-4828-ab3e-59f9ec035d65 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=1dc3ace1-0da6-4828-ab3e-59f9ec035d65&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Funnel | 101ae9e6-fa3c-4962-b5a5-982b15e1ed76 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=101ae9e6-fa3c-4962-b5a5-982b15e1ed76&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Heatmap | 9fdf5ba1-5178-405c-87a9-c505ee086443 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=9fdf5ba1-5178-405c-87a9-c505ee086443&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Stacked bar chart | 8dd97332-8845-42fe-9b7a-2c41a3655c76 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=8dd97332-8845-42fe-9b7a-2c41a3655c76&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Combo chart | ea8537dd-c6b6-442a-94e7-14452c0a6417 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=ea8537dd-c6b6-442a-94e7-14452c0a6417&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Scatter plot | f240a60b-38d8-4917-9bad-0e803633546a | [open](https://www.figma.com/file/new?try-tool-resource-content-id=f240a60b-38d8-4917-9bad-0e803633546a&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Histogram | 3c08be38-29fa-4b75-955e-a796daecc5e6 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=3c08be38-29fa-4b75-955e-a796daecc5e6&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Waterfall | 790b06d3-198a-4a24-8c1b-1d75fb54b717 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=790b06d3-198a-4a24-8c1b-1d75fb54b717&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Gauge | b44f4025-011e-40bb-a490-28bf3edca6c6 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=b44f4025-011e-40bb-a490-28bf3edca6c6&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Bullet chart | 9fc910c0-8c17-4225-9ea0-729dd5d41ffc | [open](https://www.figma.com/file/new?try-tool-resource-content-id=9fc910c0-8c17-4225-9ea0-729dd5d41ffc&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Calendar heatmap | 0dd5db4c-1475-47c4-8839-cf86fa9e3db1 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=0dd5db4c-1475-47c4-8839-cf86fa9e3db1&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Treemap | b6361fbb-4487-40e4-8b55-b1bef89f6df7 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=b6361fbb-4487-40e4-8b55-b1bef89f6df7&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Radar | d40782ee-678d-4eb1-90c9-44b4857ff3a1 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=d40782ee-678d-4eb1-90c9-44b4857ff3a1&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Box plot | c7bcb3f1-4404-44b8-8c09-0c0cb0abd8ab | [open](https://www.figma.com/file/new?try-tool-resource-content-id=c7bcb3f1-4404-44b8-8c09-0c0cb0abd8ab&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Sankey | 1ab85833-d4ac-4a07-a599-cf8ef21751e3 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=1ab85833-d4ac-4a07-a599-cf8ef21751e3&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Gantt | a9dfa386-04d8-4ade-8090-bf0fb102f002 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=a9dfa386-04d8-4ade-8090-bf0fb102f002&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One · Candlestick | 2064c80d-48c8-4cb2-93a3-c5828ae9b6bf | [open](https://www.figma.com/file/new?try-tool-resource-content-id=2064c80d-48c8-4cb2-93a3-c5828ae9b6bf&try-tool-resource-type=gen_tool&type=design&mode=design) |

The source here is the reference; change it here first, then update the generative plugin with the same `code.ts` and `ui.html`. The four checks were synced on 23 Nov 2026 (One DS 1.4.0; their code is unchanged in 1.5.0 and 1.6.0). The single Chart Data plugin (1.6.0 to 1.8.0) was replaced in 1.9.0 by one plugin per chart, built from `charts/` (`python3 bundle.py`, then upload `out/<chart>.ts` as code.ts and `charts/ui.html` as ui.html); the account library lints the build, so each bundle starts with `/* eslint-disable */` and `// @ts-nocheck`, and the relaunch command is the plugin id. The account-library manifest cannot request team library access, so the hosted Token Swapper binds only variables the file already has when the library is not readable; the repo build (with `teamlibrary` permission) also imports them.
