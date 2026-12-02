# Parity with the reference UI kit (1.12.0, 27 Nov 2026)

The owner asked for One to match or beat a widely sold, re-themable Figma UI kit ("One DLS" in conversation; vendor and product names withheld, DEC-16) on quality and quantity. This file is the evidence: what the kit offers, what One had, what 1.12 added, and where One is ahead. One builds its own version of everything in the One language; nothing is copied from the kit.

The kit's identity comes from breadth, desktop dashboard density, six primary colour themes, light and dark pairs of every template, and many icon sets. It has no logo system, illustration, motion spec, voice or product story. One already beat it on breadth; it fell behind on colour reach, themes, icon count and how often its own brand devices appeared on screens (DEC-19).

## Scorecard

| Dimension | Reference kit | One 1.11 | One 1.12 | Verdict |
|---|---|---|---|---|
| Component sets | 86 component tiles | 224 sets, 1,000 variants | **265 components (261 sets, 1,210 variants)** | One ahead (3.1×) |
| Form inputs | 18 form tiles incl. card input, AI input, OTP, counter, file | 38 input sets, no card input, no password field | **41 input sets** (+ Password field, Card input) | One ahead |
| Invoice | Invoice template | none | **Invoice** component (Due, Paid, Overdue × Mobile, Desktop) + Golden screen | Parity, One adds receipt and overdue states |
| Charts and data cards | chart cards, chart metrics | 24 chart sets, Stat tile, Revenue hero, Progress ring, Gauge | same, plus the data-presence rule for home screens | One ahead |
| Colour themes | 6 (neutral, blue, pink, emerald, purple, orange) | 1 | **7 Brand modes**: One (black pill, default), Electric, Ember, Lilac, Violet, Teal, Magenta | One ahead (7 vs 6), all AA in 3 modes |
| Brand colour reach | saturated primary on buttons, active nav, charts | electric only for focus and live state | black pill stays the default (owner decision, 27 Nov 2026); the **Electric** theme puts electric on the primary pill, selected chips, links, eyebrows and chart series 1 for products that want it | Parity by choice: colour is one Brand mode away |
| Light and dark | every template in both | Light, Dark, High contrast modes; Modes page | + **Light & dark pairs page** in Golden, dark twins in the study-financing concept | One ahead (adds high contrast) |
| Premade screens | 10 types (dashboard, 3 AI, sign in, calendar, settings, invoice, code, profile) | 38 Golden screens, no sign in, invoice or developer screen | **42 Golden screens** (+ Sign in, Invoice, Card checkout, Developer settings) | One ahead |
| Icons | 11 sets (outline UI, Lucide, Material, brands, payment, crypto, emoji, flags, social, logotypes, AI) | 241 Lucide + 272 flags | **2,124 Lucide** (the full set, tagged for search) + 272 flags | One ahead on UI icons and flags; brand, payment, social and crypto logos stay out by policy (DEC-16) |
| Typography | Inter only | Geist Light display, split headline, Inter UI, tabular figures | same | One ahead |
| Brand devices | none | logo, grid pattern, glass illustrations, mesh Gradient (rarely on screens) | **one signature moment per key screen** (rule + applied) | One ahead |
| Materials | flat | solid surfaces, mesh Gradient | + **liquid glass** (regular and clear) on the floating control layer, opaque in High contrast | One ahead |
| Motion | none | transitions on components, reduced-motion mode | same | One ahead |
| Governance | variables, auto layout | tokens, decisions, audits, MCP and Code Connect | same | One ahead |
| Accessibility | not stated | AA contrast report, focus ring, touch targets | report now covers 7 themes × 3 modes (1,323 pairs, 0 failures) | One ahead |

## Component tiles mapped

| Kit tile | One |
|---|---|
| Accordion | Accordion |
| Action panel | Action bar, Toolbar |
| Activity | Timeline, Notification item, List card (Activity) |
| Avatars | Avatar, Avatar group |
| Badges | Badge, Status pill, Tag |
| Banners | Banner, Announcement bar, Alert |
| Breadcrumbs | Breadcrumbs |
| Buttons | Button, Icon button, Button group, Split button, Floating action button |
| Calendar | Calendar, Date picker, Date range picker, Booking slot grid |
| Cards | Card, Feature card, Media card, Product card, Pricing card, Testimonial card, Profile card, File card, List card |
| Carousel | Carousel, Page control |
| Tables (cells) | Data table and its parts |
| Charts, chart cards, chart metrics | 24 chart sets, Chart card (19 plots × Default, Inverse), Metric card (10 charts × 3 tones), Series stat, Stat tile, Revenue hero, Sparkline, Progress ring, Gauge |
| Code snippet | Code block, Code display |
| Colour picker | Colour picker, Colour swatch picker |
| Command menu | Command palette, Kbd |
| Date picker | Date picker, Date range picker, Wheel picker |
| Dialog, modals | Dialog, Bottom sheet, Drawer |
| Dropdown | Menu, Select, Combobox |
| Empty states | Empty state, Error state, Result |
| Forms: inputs base, with icons, addons | Text field, Search field, Phone field, Amount input, Inline edit |
| Forms: select, multiselect | Select, Combobox, Multi-select tags, Cascader |
| Forms: checkbox, radio, switch | Checkbox, Radio, Switch, Option card |
| Forms: slider, counter | Slider, Stepper |
| Forms: payment card input | **Card input (new)** |
| Forms: password | **Password field (new)** |
| Forms: AI input | Prompt composer |
| Forms: OTP | OTP input, Keypad |
| Forms: file | File upload, File item |
| Forms: textarea, rich text | Text area, Rich text editor, Mention input |
| Icons | DS · 07 Icons (2,124) and Flags (272) |
| Invoice | **Invoice (new)** |
| Loader | Spinner, Loader, Loading screen, Skeleton |
| Lists | List item, Description list, Payment row |
| Mockups | official Apple and Material 3 kits (One does not draw device chrome) |
| Navbars | Top navigation, Top app bar, Mega menu, Floating capsule nav |
| Notifications | Notification item, Toast, Inbox template |
| Pagination | Pagination |
| Popover, tooltip | Popover, Hover card, Tooltip |
| Player | Audio player, Video player |
| QR code | QR code |
| Sidebars | Sidebar, Navigation rail, Bottom navigation (Desktop sidebar) |
| Slider | Slider |
| Steps | Stepper (wizard), Status timeline |
| Tabs | Tabs, Segmented control |
| Tasks | Setup checklist, Kanban card |
| Toasts | Toast |

## Premade screens mapped (Golden)

| Kit template | Golden screen |
|---|---|
| Main dashboard | Dashboards · Laptop / Booking dashboard |
| AI interfaces (3) | AI assistant panels · iOS |
| Sign in | iOS · Customer / 09 Sign in (new) |
| Calendar | Lists & detail · Tablet, iOS booking flow |
| Settings | Settings · Web |
| Invoice | iOS · Customer / 10 Invoice (new) |
| Code | Settings · Web / Developer settings · Studio workspace (new) |
| Profile | iOS · Owner / 07 Profile · Settings |
| (none) | iOS · Customer / 11 Checkout · Card (new) |

Every one of them also appears as a Light and Dark pair on the Golden page "Light & dark pairs · colour themes" (12 pairs in all), and Checkout · Card appears once per colour theme (One, Electric, Ember, Lilac, Violet, Teal, Magenta).

## Page-by-page study (27 Nov 2026)

Every page of the reference file was opened and every component set on it listed (89 component pages, 11 dashboard pages, 7 playground pages; icon and logo pages counted but not mapped one by one). **New** marks the 14 sets added in Core 1.22.0; **1.23.0** marks the chart, metric and list cards added after the owner asked for every chart and card design, one for one.

| Reference page | Its sets | One version |
|---|---|---|
| Accordion | groups 1 to 5, items 1 to 3 | Accordion |
| Action panel | action list card, action list, action panel | **Action panel** (List, Grid) |
| Activity | feed, content, form, icon, footer | **List card** Activity (1.23.0), Timeline (Activity), Comment, Mention input |
| Alerts | default, with buttons, list with buttons | Alert, Banner |
| Avatars | text, image, group, logo, profile, verify icon | Avatar, Avatar group, Persona, **Profile card** (verified mark) |
| Badges | default, square, icon × rounded, pill | Badge, Tag, Status pill |
| Banners | banner | Banner, Announcement bar |
| Breadcrumbs | item, arrow, group | Breadcrumbs |
| Button | primary, black, white, dark, outline, ghost, danger, success, warning, soft versions | Button (Primary, Secondary, Ghost, Danger); success, warning and soft fills stay out (one primary per view, status colours are for feedback) |
| Buttons group | rounded, pill | Button group, Segmented control |
| Calendar | month and week blocks, head, date, cells, event | Calendar (Week, Month), Booking slot grid |
| Cards: content | file list, company card, user card, file card | **Profile card** (Person, Company), **File card** (Tile, Row, List) |
| Carousel | carousel, dots | Carousel, Page control |
| Cells (tables) | 34 cell types (text, buttons, icons, count, tab, input, badges, logo, chart, progress, switch, radio, checkbox, image, social, brand, crypto, country, payment, avatar) | **Table cell** (12 types), Data table; brand, crypto and payment logo cells stay out |
| Charts, charts (white), chart components | line, area, step, column 1 to 6, bar, double, stacked, negative, candle, pie, donut, progress, half progress, map, legend, amount, columns mini, progress card, step, dot | Line chart, Area chart, Bar chart, Stacked bar chart, Waterfall, Candlestick, Donut (Full, Half), Gauge, Scatter plot, Map, Chart legend, Chart tooltip, Chart header, Stat tile; amount is **Series stat** (1.23.0); columns mini, step and progress card live in Metric card (Columns, Steps) and **List card** (Progress) |
| Chart cards | 19 chart cards, each in white and dark (line, line step, line area, line gradient, column types 1 to 6, bar, bar double, bar stacked, bar negative values, candle, pie, donut, progress, progress half) | **Chart card** (1.23.0): Line, Line step, Line area, Line gradient, Column, Column grouped, Column stacked, Column track, Column target, Column dense, Bar, Bar double, Bar stacked, Bar negative, Candle, Pie, Donut, Progress (rings), Progress half × Default and Inverse, 38 variants with title, period, Series stats, plot, legend and footer |
| Chart metrics | metric, colour metric, metric chart (dark and white), metric map (dark and white), steps, area, line, line 2, column, progress, progress pie, chart pie | **Metric card** (1.23.0: None, Sparkline, Area, Compare, Columns, Progress, Ring, Steps, Pie, Map × Default, Stone, Inverse); the colour cards map to Stone and Inverse, and a hue comes from the Brand mode instead of a card per colour |
| Code snippet | code snippet | Code block |
| Colour picker, Forms: colour | picker, swatches | Colour picker, Colour swatch picker |
| Command key, command menus | key, key group, 11 menus (users, country, payment, icons, controls) | Kbd, Command palette |
| Date picker | single, range, double, mobile | Date picker, Date range picker |
| Dialog, Modal, Popups | popup, horizontal popup, 12 modals (welcome, date range, PIN, two-factor, files, switchers, radio list, form, payment) | Dialog (Confirm, Destructive, Form), Bottom sheet, Drawer; modal contents are Dialog plus OTP input, Option card, File upload, Card input |
| Divider | horizontal, vertical | Divider |
| Dropdown | items, menus, head and footer, dividers | Menu |
| Empty states | empty states | Empty state, Result, System states template |
| Forms: inputs (base, pro, custom) | default, icons, select, pill and rounded, black and white | Text field, Select, Search field (dark surfaces through the Theme mode) |
| Forms: double inputs, input groups | horizontal and vertical pairs, left, right and double addons | **Input group** (Prefix, Suffix, Both, Pair horizontal, Pair vertical) |
| Forms: radio, checkbox, switcher | plain, text, card, text card | Radio, Checkbox, Switch, Option card, Consent row |
| Forms: text area, editors | text area, editor, footer | Text area, Rich text editor, Prompt composer |
| Forms: payment card, mail, OTP | payment card input, add mail input, OTP | Card input, Multi-select tags, OTP input |
| Forms: AI | chat form, mini form, create form, attachment | Prompt composer, Suggested prompts, AI answer, File item |
| Forms: file input, file upload, add avatar | file input, upload forms, file item, add avatar | **File field**, File upload, File item, **Avatar upload** |
| Forms: counter | counter input, counter button | Stepper |
| Loader, Progress | loader; line, circular, half circle, percent, dots | Loader, Spinner, Progress bar, Progress ring, Gauge, Page control |
| List, Links | list card, list, item; link | **List card** (1.23.0: People, Items, Progress, Ranked, Activity × Default, Inverse), List item, Card, Link |
| Messages | message, content, add message, reactions | Chat message, Message actions, Prompt composer, **Reactions** |
| Misc | dark mode toggle, upload, close, scroll, map | **Theme toggle**, File upload, Icon button, Map; scrollbars come from the platform |
| Mockups | browser, iPhone, iPad | official Apple and Material 3 kits (DEC-16) |
| Navbars, navbar menus | 2 navbars, 3 menus, 7 menu groups | Top navigation, Mega menu, Nav item |
| Navigate head | 19 page heads | Page header, Top app bar, Section header |
| Notifications | 5 notification panels | **Notification panel**, Notification item, Inbox template |
| Pagination, footers | 3 paginations, footer | Pagination, Footer |
| Player | audio, video | Audio player, Video player |
| Popover, Tooltip | popover; tooltip, dot | Popover, Tooltip, Coachmark |
| Profile | user, company, with image | **Profile card**, Profile header, Profile template |
| QR code | QR code | Code display (QR), QR code |
| Sidebar components, sidebars | 22 sidebar parts (incl. file storage), 9 sidebars | Sidebar, Nav item, Navigation rail, **Usage meter** (storage) |
| Sign in, sign up, password, activation | sign in 1 and 2, sign up 1 and 2, forgot password, new password, check email, reset done, two-factor, activation | **Auth card** (seven steps), Auth screen |
| Slider | slider, percent, runner | Slider (Value, or From and To, from the Properties panel since 1.21.0) |
| Status, Steps | status; 5 step groups, dots | Status pill, Agent status, Stepper (wizard), Status timeline |
| Tabs, tabs switch | card, rounded, icon, pill tabs; 24 switcher groups | Tabs (Underline, Pill), Segmented control |
| Tasks | task card, task list, new task, description | Kanban card, Kanban board, **Task item** |
| Toasts | toast | Toast |
| Icons (11 sets), logotypes | Material, Lucide, outline, brands, payment, emoji, crypto, AI, flags, social, logotypes | Lucide (2,124) and Flags (272); brand, payment, crypto, social and logotype marks stay out (DEC-16) |
| Dashboards (main, AI, users, tasks, sign in, calendar, settings, invoice, 404, code, profile) | 11 dashboard pages, Light and Dark | Golden Screens (42) and the Light & dark pairs page; 404 is Result (Not found); task board is Kanban board |

## Left out on purpose

- Company, payment-network, social, crypto and emoji logo sets (DEC-16: no third-party marks; system emoji belong to the OS).
- A second icon family (DEC-17: Lucide only).
- Desktop-dashboard density everywhere: One stays phone-first; density lives in the Dashboard shell, charts and tables.
