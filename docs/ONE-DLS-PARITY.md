# Parity with the reference UI kit (1.12.0, 26 Nov 2026)

The owner asked for One to match or beat a widely sold, re-themable Figma UI kit ("One DLS" in conversation; vendor and product names withheld, DEC-16) on quality and quantity. This file is the evidence: what the kit offers, what One had, what 1.12 added, and where One is ahead. One builds its own version of everything in the One language; nothing is copied from the kit.

The kit's identity comes from breadth, desktop dashboard density, six primary colour themes, light and dark pairs of every template, and many icon sets. It has no logo system, illustration, motion spec, voice or product story. One already beat it on breadth; it fell behind on colour reach, themes, icon count and how often its own brand devices appeared on screens (DEC-19).

## Scorecard

| Dimension | Reference kit | One 1.11 | One 1.12 | Verdict |
|---|---|---|---|---|
| Component sets | 86 component tiles | 224 sets, 1,000 variants | **227 sets, 1,021 variants** | One ahead (2.6×) |
| Form inputs | 18 form tiles incl. card input, AI input, OTP, counter, file | 38 input sets, no card input, no password field | **41 input sets** (+ Password field, Card input) | One ahead |
| Invoice | Invoice template | none | **Invoice** component (Due, Paid, Overdue × Mobile, Desktop) + Golden screen | Parity, One adds receipt and overdue states |
| Charts and data cards | chart cards, chart metrics | 24 chart sets, Stat tile, Revenue hero, Progress ring, Gauge | same, plus the data-presence rule for home screens | One ahead |
| Colour themes | 6 (neutral, blue, pink, emerald, purple, orange) | 1 | **7 Brand modes**: One (electric), Mono, Ember, Lilac, Violet, Teal, Magenta | One ahead (7 vs 6), all AA in 3 modes |
| Brand colour reach | saturated primary on buttons, active nav, charts | electric only for focus and live state | **electric on the primary pill, selected chips, links, eyebrows, chart series 1** | Parity |
| Light and dark | every template in both | Light, Dark, High contrast modes; Modes page | + **Light & dark pairs page** in Golden, dark twins in the study-financing concept | One ahead (adds high contrast) |
| Premade screens | 10 types (dashboard, 3 AI, sign in, calendar, settings, invoice, code, profile) | 38 Golden screens, no sign in, invoice or developer screen | **42 Golden screens** (+ Sign in, Invoice, Card checkout, Developer settings) | One ahead |
| Icons | 11 sets (outline UI, Lucide, Material, brands, payment, crypto, emoji, flags, social, logotypes, AI) | 241 Lucide + 272 flags | **2,124 Lucide** (the full set, tagged for search) + 272 flags | One ahead on UI icons and flags; brand, payment, social and crypto logos stay out by policy (DEC-16) |
| Typography | Inter only | Geist Light display, split headline, Inter UI, tabular figures | same | One ahead |
| Brand devices | none | logo, grid pattern, glass illustrations, mesh Gradient (rarely on screens) | **one signature moment per key screen** (rule + applied) | One ahead |
| Materials | flat | solid surfaces, mesh Gradient | + **liquid glass** (regular and clear) on the floating control layer, opaque in High contrast | One ahead |
| Motion | none | transitions on components, reduced-motion mode | same | One ahead |
| Governance | variables, auto layout | tokens, decisions, audits, MCP and Make kit | same | One ahead |
| Accessibility | not stated | AA contrast report, focus ring, touch targets | report now covers 7 themes × 3 modes (1,323 pairs, 0 failures) | One ahead |

## Component tiles mapped

| Kit tile | One |
|---|---|
| Accordion | Accordion |
| Action panel | Action bar, Toolbar |
| Activity | Timeline, Notification item |
| Avatars | Avatar, Avatar group |
| Badges | Badge, Status pill, Tag |
| Banners | Banner, Announcement bar, Alert |
| Breadcrumbs | Breadcrumbs |
| Buttons | Button, Icon button, Button group, Split button, Floating action button |
| Calendar | Calendar, Date picker, Date range picker, Booking slot grid |
| Cards | Card, Feature card, Media card, Product card, Pricing card, Testimonial card |
| Carousel | Carousel, Page control |
| Tables (cells) | Data table and its parts |
| Charts, chart cards, chart metrics | 24 chart sets, Stat tile, Revenue hero, Sparkline, Progress ring, Gauge |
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

Every one of them also appears as a Light and Dark pair on the Golden page "Light & dark pairs · colour themes" (12 pairs in all), and Checkout · Card appears once per colour theme (One, Mono, Ember, Lilac, Violet, Teal, Magenta).

## Left out on purpose

- Company, payment-network, social, crypto and emoji logo sets (DEC-16: no third-party marks; system emoji belong to the OS).
- A second icon family (DEC-17: Lucide only).
- Desktop-dashboard density everywhere: One stays phone-first; density lives in the Dashboard shell, charts and tables.
