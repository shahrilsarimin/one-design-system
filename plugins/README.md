# One DS Figma plugins (v1.6)

Four development plugins that keep files on-system, and one that fills charts with your data. Each folder has `manifest.json`, `code.ts` and `ui.html`.

| Plugin | What it checks |
|---|---|
| Contrast Check | WCAG 2.2 AA for every text layer on a solid background in the selection (4.5:1, 3:1 for large text); text over gradients or images is skipped and counted |
| Component Readiness | Description (purpose, Use, Avoid), auto layout, unbound colours, gaps, padding, radii and stroke weights, text without styles, frames that copy a library component, default layer names, property naming, variant count (100 max), single-option axes, size values as words, complete variant matrix, states |
| Content Stress Test | Longer text (default 1.3x), very long words, large numbers, a Malay sample, empty values; Restore brings back the exact original, styled ranges included |
| Chart Data | Not a check: inserts or updates a One chart or progress component with your data. Pick a chart (Bar vertical or horizontal, Histogram, Funnel, Line, Area, Sparkline, Donut, Progress bar, Progress ring, Gauge) or Auto, which picks one from the rows (one value: Progress bar; parts of a whole: Donut; a sequence such as months: Line; otherwise Bar). Each row has a label, a value and an optional % (left empty, the share of the total is worked out), and a paste box takes "Label, value, %" lines from a sheet. Set the X and Y axis titles, the unit (RM, %, visits) and whether it goes before or after the number, and choose what the bars show: nothing, the value, the percent or both. It imports the Core set, picks the Viewport variant, detaches it and rewrites the named layers (bars, labels, y-axis ticks, axis titles, series path, arcs, track and fill), so colours, text styles and token bindings stay. The data is saved on the chart, so selecting it and pressing Update selected reopens the rows. Needs DS · 02 Core Components enabled in the file |
| Token Swapper | Scan reports raw colours, gaps, padding and radii (reads only, imports nothing); Bind matches them to Theme, Space and System tokens in each layer's own mode. Colours: nearest within the tolerance, exactly scoped tokens first. Numbers: exact value only, preferring the role family (stack gaps in columns, inline gaps in rows, inset for padding, semantic radius names) and then exact scope; it reports a tie when two tokens remain equal |

## Run locally
1. `cd plugins && npm ci && npm run build` recompiles each `code.ts` to `code.js` (compiled `code.js` files are committed, so you can also import straight away).
2. Figma desktop → Plugins → Development → Import plugin from manifest → pick `plugins/<name>/manifest.json`.

All five only read and write the open file (Chart Data also imports Core components from the enabled library); none use the network.

## Generative plugins in Figma
The same five tools are also published as Figma **generative plugins** in the owner's Figma account library, so they run without importing a manifest:

| Plugin | Generative plugin id | Try in a new file |
|---|---|---|
| DS Contrast Check | 7727f7d4-2016-41b7-91d7-7571e6da2b17 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=7727f7d4-2016-41b7-91d7-7571e6da2b17&try-tool-resource-type=gen_tool&type=design&mode=design) |
| DS Component Readiness | bedafb5e-27f6-4b05-9c9f-d0c6dff732a4 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=bedafb5e-27f6-4b05-9c9f-d0c6dff732a4&try-tool-resource-type=gen_tool&type=design&mode=design) |
| DS Content Stress Test | 324dd2af-7bc0-43d7-8d9e-d6c13a886cd3 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=324dd2af-7bc0-43d7-8d9e-d6c13a886cd3&try-tool-resource-type=gen_tool&type=design&mode=design) |
| One DS · Chart Data | c6be03a9-a60f-4c5c-b234-ebc2e5228651 | [open](https://www.figma.com/file/new?try-tool-resource-content-id=c6be03a9-a60f-4c5c-b234-ebc2e5228651&try-tool-resource-type=gen_tool&type=design&mode=design) |
| DS Token Swapper | 4feaa5c0-7b7e-4c2b-a3ed-7c77bcea375b | [open](https://www.figma.com/file/new?try-tool-resource-content-id=4feaa5c0-7b7e-4c2b-a3ed-7c77bcea375b&try-tool-resource-type=gen_tool&type=design&mode=design) |

The source here is the reference; change it here first, then update the generative plugin with the same `code.ts` and `ui.html`. The four checks were synced on 23 Nov 2026 (One DS 1.4.0; their code is unchanged in 1.5.0 and 1.6.0). Chart Data was added in 1.6.0 and rebuilt in 1.7.0 (row editor, axes, unit, Auto): the account-library build uses `ui.tool.html` (PropsKit controls, which Figma injects only for account-library plugins) as its `ui.html`, and its `RELAUNCH` constant is the plugin id instead of `open`; `code.ts` is otherwise the same file. The account library lints unused caught errors, so name them `_e`. Its manifest cannot request team library access, so the hosted Token Swapper binds only variables the file already has when the library is not readable; the repo build (with `teamlibrary` permission) also imports them.
