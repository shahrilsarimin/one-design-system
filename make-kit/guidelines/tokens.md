# Tokens (v1.12.0)

Hierarchy: **Primitives** (raw values, hidden) → **Brand** (One) → **Theme** roles (Light default · Dark · High contrast) → **Component** tokens. Modifiers: **Viewport** (Mobile · Tablet · Laptop · Desktop), **Platform** (iOS · Android · Web), **Density**, **Typography** (Default · Large text), **Motion** (Standard · Expressive · Reduced).
Use the highest tier that fits: component token → theme role → never a primitive. CSS variable = token path with `/` replaced by `-` and a `--` prefix (`color/surface/base` → `--color-surface-base`).

## Colour roles

| CSS variable | Light | Dark | Use |
|---|---|---|---|
| `--color-surface-base` | #FFFFFF | #000000 | Page canvas. Light: white. Dark: true black. |
| `--color-surface-raised` | #FFFFFF | #191C1F | Cards on the canvas, list rows, inputs. Light cards carry elevation/ring; dark cards #191C1F. |
| `--color-surface-sunken` | #F5F3F1 | #1F1F1F | Stone wells and feature cards (#F5F3F1), segmented tracks, code blocks. |
| `--color-surface-overlay` | #FFFFFF | #1F1F1F | Menus, popovers, dialogs, sheets. |
| `--color-surface-inverse` | #000000 | #FFFFFF | Inverse bands (true black sections on light pages), tooltips, toasts. |
| `--color-surface-brand` | #F5F3F1 | #191C1F | Muted brand band: a tint of the theme hue (stone in One, electric 50 in Electric), the theme's darkest step on dark. |
| `--color-surface-hover` | #F5F3F1 | #1F1F1F | Row and ghost-button hover fill (rgba black 5% equivalent). |
| `--color-surface-selected` | #EBE8E4 | #2E2B28 | Selected row, active nav item, pressed ghost button. |
| `--color-surface-hover-on-sunken` | #EBE8E4 | #2E2B28 | Hover and pressed fill for controls that sit on stone (sunken) surfaces: segmented tracks, stone cards, code blocks. |
| `--color-text-primary` | #000000 | #FFFFFF | Headings, body, amounts. Pure black on light. |
| `--color-text-secondary` | #68635C | #A59F97 | Subtitles, meta, descriptions, second line of a headline (warm grey). |
| `--color-text-tertiary` | #8C867E | #777169 | Decorative meta and the grey half of a split headline. Large or non-essential text only (placeholders use text/secondary). |
| `--color-text-disabled` | #A59F97 | #57534E | Disabled labels. Exempt from contrast rules. |
| `--color-text-inverse` | #FFFFFF | #000000 | Text on inverse surface. |
| `--color-text-link` | #000000 | #FFFFFF | Inline links in the theme colour (ink in One, electric in Electric), underlined. |
| `--color-text-on-action` | #FFFFFF | #000000 | Text and icons on the primary pill. |
| `--color-text-brand` | #68635C | #A59F97 | Eyebrows and section labels in the theme colour (sentence case; warm grey in One). |
| `--color-icon-primary` | #000000 | #FFFFFF | Default icon colour: same as text/primary. Icons never take a hue unless they carry status. |
| `--color-icon-secondary` | #68635C | #A59F97 | Icons in meta rows, inactive tabs, trailing chevrons. |
| `--color-icon-tertiary` | #8C867E | #777169 | Placeholder icons inside empty inputs and decorative glyphs. |
| `--color-icon-on-action` | #FFFFFF | #000000 | Icons on the primary pill or a filled icon button. |
| `--color-icon-inverse` | #FFFFFF | #000000 | Icons on inverse surfaces. |
| `--color-icon-disabled` | #A59F97 | #57534E | Disabled icons. Same value as color/text/disabled so a disabled icon reads like its disabled label; exempt from contrast rules. |
| `--color-border-default` | #E5E2DD | #2E2B28 | Hairlines, dividers, card edges (#E5E2DD on light). |
| `--color-border-subtle` | #EBE8E4 | #1F1F1F | Section guide lines and table row dividers. |
| `--color-border-strong` | #8C867E | #777169 | Outlined controls, checkbox and radio edges (3:1). |
| `--color-border-focus` | #0447FF | #7BA6FD | Focus ring: 2 px electric blue (600 on light, 400 on dark, 800 in high contrast) with a 2 px gap in the surface colour (CSS outline-offset; in Figma the focus/ring effect). Blue reads as focus on every fill; the 2 px surface gap keeps it apart from an electric primary pill. |
| `--color-action-primary-bg` | #000000 | #FFFFFF | Primary pill in the theme colour: black in One (white on dark), electric in Electric. One per view. |
| `--color-action-primary-bg-hover` | #1F1F1F | #EBE8E4 | Primary hover (pointer devices). |
| `--color-action-primary-bg-pressed` | #44403B | #E5E2DD | Primary pressed. |
| `--color-action-secondary-bg` | #FFFFFF | #191C1F | Secondary pill: white with elevation/ring on light (Contact sales); graphite on dark. |
| `--color-action-secondary-text` | #000000 | #FFFFFF | Secondary label. |
| `--color-action-secondary-bg-hover` | #F5F3F1 | #1F1F1F | Secondary hover. |
| `--color-action-secondary-bg-pressed` | #EBE8E4 | #2E2B28 | Secondary pressed. |
| `--color-action-danger-bg` | #D20523 | #FE7971 | Destructive action. Always confirmed. |
| `--color-action-danger-bg-hover` | #AC051B | #FEA9A1 | Destructive hover. |
| `--color-action-danger-bg-pressed` | #8A0414 | #FFCDC8 | Destructive pressed. |
| `--color-action-disabled-bg` | #F5F3F1 | #1F1F1F | Disabled control fill. |
| `--color-action-accent-bg` | #0447FF | #7BA6FD | Live-state accent only: the calendar now line and unread dots. Never decoration, selection or a second primary button. |
| `--color-feedback-info-surface` | #F0F8FF | #002238 | Info background. |
| `--color-feedback-info-border` | #0284C7 | #51B1F3 | Info border. |
| `--color-feedback-info-icon` | #076092 | #87CBFE | Info icon. |
| `--color-feedback-info-text` | #054C75 | #B9E0FF | Info message text. |
| `--color-feedback-success-surface` | #EAFDEE | #002710 | Success, synced, paid, confirmed. |
| `--color-feedback-success-border` | #1FA35B | #52C27B | Success border. |
| `--color-feedback-success-icon` | #036D39 | #86D89F | Success icon. |
| `--color-feedback-success-text` | #03572C | #B5EAC3 | Success message text. |
| `--color-feedback-warning-surface` | #FFF5E9 | #2E1A00 | Attention, not alarm: pending, expiring, needs a decision. |
| `--color-feedback-warning-border` | #98640B | #F5A524 | Warning border. |
| `--color-feedback-warning-icon` | #7C5008 | #F2B667 | Warning icon. |
| `--color-feedback-warning-text` | #633F00 | #FCD3A1 | Warning message text. |
| `--color-feedback-error-surface` | #FFF4F3 | #430004 | Error background. |
| `--color-feedback-error-border` | #D20523 | #FE7971 | Error border. |
| `--color-feedback-error-icon` | #AC051B | #FEA9A1 | Error icon. |
| `--color-feedback-error-text` | #8A0414 | #FFCDC8 | Error message text. |
| `--color-dataviz-categorical-1` | #000000 | #FFFFFF | Series 1. The series that matters: ink in One, Ember, Lilac and Teal; the theme hue in Electric, Violet and Magenta. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-categorical-2` | #0D8080 | #81D3D2 | Series 2. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-categorical-3` | #7D5DAA | #C9A7FF | Series 3. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-categorical-4` | #FF4704 | #FC7D5C | Series 4. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-categorical-5` | #036D39 | #52C27B | Series 5. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-categorical-6` | #98640B | #F2B667 | Series 6. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-categorical-7` | #0284C7 | #51B1F3 | Series 7. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-categorical-8` | #8C867E | #A59F97 | Series 8. Other / remainder. v1.0 (DEC-16): ink first, colour only to separate series. |
| `--color-dataviz-grid` | #F5F3F1 | #44403B | Chart gridlines. |
| `--color-dataviz-axis` | #777169 | #A59F97 | Axis lines and tick labels. |

Sequential (heatmaps): `--color-dataviz-sequential-1…5` (sky ramp, low → high). Diverging: `--color-dataviz-diverging-1…5`.

## Component tokens

| CSS variable | Value | Use |
|---|---|---|
| `--button-primary-bg` | var(--color-action-primary-bg) | Primary pill fill: the theme colour (black in One, electric in Electric). |
| `--button-primary-label` | var(--color-text-on-action) | Primary label and icon. |
| `--button-primary-bg-pressed` | var(--color-action-primary-bg-pressed) | Pressed fill. |
| `--button-secondary-bg` | var(--color-action-secondary-bg) | Secondary pill: white + elevation/ring on light. |
| `--button-secondary-label` | var(--color-action-secondary-text) | Secondary label. |
| `--button-ghost-bg-hover` | var(--color-surface-hover) | Ghost and nav-link hover fill. |
| `--button-disabled-bg` | var(--color-action-disabled-bg) | Disabled fill. |
| `--button-disabled-label` | var(--color-text-disabled) | Disabled label. |
| `--button-radius` | var(--radius-pill) | Pill (9999). |
| `--button-height-lg` | var(--size-control-height-md) | Hero and mobile primary CTA (10/24 padding at 16/22 Medium). Follows Density: 48 comfortable, 40 compact. |
| `--button-height-md` | var(--size-control-height-sm) | Default button (Sign up). Follows Density: 40 comfortable, 32 compact. |
| `--button-height-sm` | 32 | Compact actions in toolbars, rows, nav (Log in). |
| `--button-height-xs` | 28 | Inline table and tag actions. |
| `--button-padding-x` | var(--space-inset-card) | Horizontal padding md; lg 24, sm 12, xs 10. |
| `--button-gap` | var(--space-inline-icon) | Icon-to-label gap inside buttons and chips. |
| `--spinner-stroke-md` | 2.4 | Spinner Medium (24 px) track and arc stroke weight. |
| `--spinner-stroke-lg` | 4 | Spinner Large (40 px) track and arc stroke weight. |
| `--progress-ring-stroke` | 6 | Progress ring track and progress stroke weight. |
| `--kbd-height-sm` | 22 | Kbd Small: shortcut chip inline with body text. |
| `--kbd-height-md` | 28 | Kbd Medium: shortcut chip in menus and the command palette. |
| `--field-bg` | var(--color-surface-raised) | Input fill: white on light (with border/default), graphite on dark. |
| `--field-text` | var(--color-text-primary) | Input value. |
| `--field-placeholder` | var(--color-text-secondary) | Placeholder (4.5:1, WCAG 1.4.3). |
| `--field-border` | var(--color-border-strong) | Resting 1px edge (3:1, WCAG 1.4.11). |
| `--field-border-hover` | var(--color-text-secondary) | Hover edge. |
| `--field-border-focus` | var(--color-border-focus) | Field focus: 1px border/focus edge plus the 4px focus/halo effect (color/focus/halo). |
| `--field-border-error` | var(--color-feedback-error-border) | Error edge. |
| `--field-icon` | var(--color-icon-secondary) | Leading icon in inputs (search, mail). |
| `--field-radius` | var(--radius-field) | Input radius. Search fields use the pill. |
| `--field-height` | 44 | Default input height; sm 36, lg 52. |
| `--field-padding` | var(--space-inset-compact) | Horizontal input padding (12, on the 4 px grid). |
| `--search-bg` | var(--color-surface-sunken) | Search pill fill (stone), no border until focus. |
| `--search-radius` | var(--radius-pill) | Search is a pill. |
| `--card-bg` | var(--color-surface-raised) | Card fill (white + ring) or use card/bg-muted for stone feature cards. |
| `--card-bg-muted` | var(--color-surface-sunken) | Stone feature card. |
| `--card-radius` | var(--radius-lg) | Card radius. Large media cards 20, hero panels 24. |
| `--card-padding` | var(--space-inset-card) | Default card padding. For padding that follows the viewport use layout/card-padding. |
| `--row-height` | 64 | List row with avatar and two lines; 48 single line, 40 dense table row. |
| `--row-divider` | var(--color-border-subtle) | Row hairline. |
| `--chip-bg` | var(--color-action-secondary-bg) | Unselected chip: white + ring on light. |
| `--chip-bg-selected` | var(--color-action-primary-bg) | Selected chip: the theme colour (black in One, electric in Electric). |
| `--chip-label-selected` | var(--color-text-on-action) | Selected chip label. |
| `--chip-height` | 32 | Chip and filter pill height. |
| `--badge-radius` | var(--radius-sm) | Badges and tags are small squares; status pills use 9999. |
| `--tabbar-bg` | var(--color-surface-overlay) | Floating tab bar fill (glass on dark, white + ring on light). |
| `--tabbar-icon-active` | var(--color-icon-primary) | Active tab icon. |
| `--tabbar-icon-inactive` | var(--color-icon-secondary) | Inactive tab icon. |
| `--nav-bg` | var(--color-surface-base) | Top navigation bar. |
| `--nav-link` | var(--color-text-primary) | Nav link (Inter 14/20 Regular). |
| `--sidebar-bg` | var(--color-surface-base) | App sidebar. |
| `--sidebar-item-active` | var(--color-surface-selected) | Active sidebar item fill. |
| `--table-header-bg` | var(--color-surface-base) | Table header row. |
| `--table-row-hover` | var(--color-surface-hover) | Table row hover. |
| `--tooltip-bg` | var(--color-surface-inverse) | Tooltip fill. |
| `--sheet-bg` | var(--color-surface-overlay) | Bottom sheet and dialog. |
| `--status-pending` | var(--color-feedback-warning-icon) | Pending step. |
| `--status-done` | var(--color-feedback-success-icon) | Completed step. |
| `--amount-positive` | var(--color-feedback-success-text) | Money in. |
| `--amount-negative` | var(--color-text-primary) | Money out stays neutral. |
| `--media-placeholder-bg` | #0B0B0B | Black image and video placeholder in every theme. Real media replaces it in product. |
| `--media-placeholder-fg` | #A59F97 | Placeholder icon and ratio label on media/placeholder/bg (7.5:1). |
| `--overlay-scrim` | #000000 | Scrim behind dialogs and sheets: black in every theme, shown at opacity/scrim. |
| `--chrome-traffic-close` | #FF5F57 | macOS window close dot (system colour, never themed). |
| `--chrome-traffic-minimize` | #FEBC2E | macOS window minimise dot (system colour). |
| `--chrome-traffic-zoom` | #28C840 | macOS window zoom dot (system colour). |

## Viewport (responsive)

| CSS variable | Mobile | Tablet | Laptop | Desktop | Foldable | Use |
|---|---|---|---|---|---|---|
| `--layout-margin` | 16 | 32 | 32 | 40 | 24 | Page side margin (16 on mobile, 32 on tablet and laptop, 40 on desktop, 24 on foldable). |
| `--layout-gutter` | 16 | 16 | 24 | 24 | 16 | Grid gutter and card-grid gap. |
| `--layout-columns` | 4 | 8 | 12 | 12 | 8 | Grid columns. |
| `--layout-content-max` | 600 | 960 | 1200 | 1280 | 621 | Max content width; centre the container. |
| `--layout-section-y` | 48 | 64 | 96 | 120 | 56 | Vertical padding between page sections. |
| `--layout-hero-y` | 64 | 96 | 128 | 160 | 80 | Top padding of a hero (160 on desktop). |
| `--layout-nav-height` | 56 | 64 | 64 | 64 | 64 | Top navigation bar height. |
| `--layout-sidebar-width` | 0 | 240 | 256 | 280 | 0 | App sidebar width; mobile collapses to a tab bar or drawer. |
| `--type-hero-size` | 36 | 56 | 56 | 64 | 44 | Hero headline size per viewport: 36 Mobile, 56 Tablet and Laptop, 64 Desktop (style responsive/hero; expressive/xl 72 stays for centred statements). |
| `--type-hero-line` | 40 | 60 | 60 | 68 | 48 | Hero headline line height. |
| `--type-section-size` | 32 | 40 | 44 | 48 | 36 | Section headline size. |
| `--type-section-line` | 36 | 44 | 48 | 52 | 40 | Section headline line height. |
| `--type-title-size` | 28 | 32 | 36 | 40 | 30 | Page and screen title size per viewport (style responsive/title). |
| `--type-title-line` | 32 | 38 | 42 | 46 | 36 | Page and screen title line height per viewport. |
| `--type-lead-size` | 16 | 16 | 18 | 18 | 16 | Lead paragraph size per viewport (style responsive/lead). |
| `--type-lead-line` | 24 | 24 | 28 | 28 | 24 | Lead paragraph line height per viewport. |
| `--layout-card-padding` | 16 | 20 | 24 | 24 | 20 | Card padding per viewport (16 mobile, 20 tablet, 24 laptop and desktop). |
| `--layout-edge-inset` | 16 | 20 | 20 | 20 | 16 | Side inset of full-width rows, sheets and drawers (List item, Bottom sheet, Drawer on Mobile, Camera viewfinder): 16 on phones and foldable, 20 from tablet so rows line up with card padding. |
| `--layout-bubble-max-width` | 280 | 440 | 520 | 560 | 320 | Max width of a chat bubble stack (Chat message): 280 mobile, 440 tablet, 520 laptop, 560 desktop, 320 foldable. Text wraps past it. |
| `--layout-pane-width` | 300 | 300 | 360 | 360 | 300 | Side pane width (Split view list pane): 300 on mobile, tablet and foldable, 360 on laptop and desktop. |

Breakpoints: Tablet ≥ 640, Laptop ≥ 1024, Desktop ≥ 1440 (the stylesheet switches these variables in media queries). Foldable (iPhone Duo inner display, 669) is opt-in: `data-viewport="foldable"`.

### Variant switching (Figma)

| Variable | Mobile | Tablet | Laptop | Desktop | Foldable | Use |
|---|---|---|---|---|---|---|
| `viewport/variant/2-step` | Mobile | Desktop | Desktop | Desktop | Mobile | For sets with Viewport Mobile/Desktop: Mobile below the 834 Tablet breakpoint (Mobile and Foldable), Desktop from Tablet up. |
| `viewport/variant/3-step` | Mobile | Tablet | Desktop | Desktop | Mobile | For sets with Viewport Mobile/Tablet/Desktop (Bottom navigation). Foldable reads Mobile. |
| `viewport/variant/4-step` | Mobile | Tablet | Laptop | Desktop | Tablet | For sets with Viewport Mobile/Tablet/Laptop/Desktop. |
| `viewport/variant/5-step` | Mobile | Tablet | Desktop | Desktop | Foldable | For sets with a Foldable variant (Bottom navigation, Keypad). |
| `viewport/frame-width` | 390 | 834 | 1280 | 1440 | 669 | Screen frame width per mode; bind a screen frame's width to resize it with the mode. Mobile aliases platform/phone-width (iOS 402, Android 412, Web 390; 390 listed here is the Web value), Tablet 834, Laptop 1280, Desktop 1440, Foldable 669. |
| `platform/name` (Platform) | iOS / Android / Web | | | | | Platform collection: bind a Platform variant property to this so it follows the frame's Platform mode. |

Bind an instance's Viewport property to a `viewport/variant/*` variable, then set the instance's own Viewport mode to Auto (clear it): templates and sections carry an explicit mode on each variant, and an instance inherits it unless cleared.

## Platform

| CSS variable | iOS | Android | Web | Use |
|---|---|---|---|---|
| `--platform-touch-target` | 44 | 48 | 40 | Minimum hit area. HIG 44pt, Material 48dp, web 40px (WCAG 2.2 target size 24px minimum). |
| `--platform-screen-margin` | 16 | 16 | 32 | Horizontal page margin (16 on iOS and Android, 32 on web). |
| `--platform-content-max` | 402 | 600 | 1280 | Max content width. |
| `--platform-nav-bar-height` | 44 | 64 | 64 | Top app bar height (excluding status bar). |
| `--platform-tab-bar-height` | 83 | 80 | 0 | Bottom tab bar incl. home indicator. Web uses top nav instead. |
| `--platform-sheet-radius` | 24 | 28 | 24 | Top radius of bottom sheets and dialogs. |
| `--platform-phone-width` | 402 | 412 | 390 | Phone screen width per platform: iOS 402 (iPhone 17 Pro), Android 412, Web 390. viewport/frame-width uses it in Mobile mode. |
| `--platform-keyboard-height` | 291 | 280 | 0 | Numeric keyboard height used in layouts (reference: iOS numeric keyboard 291). |

## Type (class = style name with `/` → `-`)

| Class | Font | Weight | Size / line | Use |
|---|---|---|---|---|
| `.expressive-xl` | Geist | Light | 72/76 | Hero headline on desktop marketing pages (at full size). Geist Light. |
| `.display-xl` | Geist | Light | 56/60 | Hero headline on laptop and tablet; page title on desktop. Geist Light. |
| `.display-lg` | Geist | Light | 44/48 | Fixed 44/48 headline for section heroes on desktop (44/48 at -0.88px); page heroes use responsive/hero. Geist Light. |
| `.display` | Geist | Light | 32/36 | Screen and section title (32/36 Light). Pair with a second line in text/tertiary for the split headline. |
| `.headline-lg` | Geist | Medium | 48/48 | Bold section statement, centred on a black or white band. Geist Medium. |
| `.heading-lg` | Geist | Medium | 28/32 | Sheet, dialog and card-group titles; pricing plan names. Geist Medium. |
| `.headline-sm` | Geist | Medium | 22/26 | Card titles in feature grids, plan names in compact cards. Geist Medium. |
| `.title-lg` | Inter | Medium | 20/27 | News and article titles, large list headers. Inter Medium. |
| `.heading-md` | Inter | Medium | 17/25 | Group headers, product names in mega menus. Inter Medium. |
| `.heading-sm` | Inter | Medium | 15/22 | Card and row titles. Inter Medium. |
| `.body-lg` | Inter | Regular | 16/24 | Lead paragraphs, input values. Inter, +1% tracking. |
| `.body-md` | Inter | Regular | 15/22 | Default reading text and hero subcopy. Inter. |
| `.body-strong` | Inter | Medium | 15/22 | Emphasis inside body. Inter Medium (never Bold in body). |
| `.body-sm` | Inter | Regular | 14/21 | Most UI text: descriptions, table cells, menu items (14/21, its most used style). Inter. |
| `.body-xs` | Inter | Regular | 13/18 | Dense meta, card descriptions. Inter. |
| `.label-lg` | Inter | Medium | 16/24 | Large button and segmented labels (16/22 Medium). |
| `.label-md` | Inter | Medium | 14/20 | Default button, tab, chip and nav labels. Inter Medium. |
| `.label-sm` | Inter | Medium | 13/18 | Small buttons, badges, tags, filter chips. Inter Medium. |
| `.caption` | Inter | Regular | 12/16 | Helper text, legal, timestamps, chart ticks. |
| `.label-xs` | Inter | Medium | 11/14 | Dense chips, badges and compact labels: 11/14 Medium (14/18 in Large text). Bottom-navigation tab labels use label/2xs. |
| `.caption-xs` | Inter | Regular | 11/14 | Dense captions and chart axis labels: 11/14 Regular (14/18 in Large text). Bottom-navigation tab labels at rest use caption/2xs. |
| `.label-2xs` | Inter | Medium | 10/12 | Active bottom-navigation tab labels: 10/12 Medium (13/16 in Large text). |
| `.caption-2xs` | Inter | Regular | 10/12 | Bottom-navigation tab labels at rest: 10/12 Regular (13/16 in Large text). |
| `.overline` | Inter | Medium | 12/16 | Eyebrow above a title. Sentence case, text/brand colour. |
| `.numeric-xl` | Geist | Medium | 40/44 | Hero figures: balance, KPI headline, price (for example RM 3,420.00). Geist Medium, tabular. |
| `.numeric-lg` | Geist | Medium | 28/32 | Secondary figures: chart centres, stat tiles, plan prices. Geist Medium, tabular. |
| `.numeric-md` | Geist | Medium | 15/22 | Amounts in rows and tables. Geist Medium, tabular. |
| `.code-sm` | Geist Mono | Regular | 13/22 | Code, API snippets, token names (Geist Mono 13/22). |

## System (layering, opacity, borders)

| CSS variable | Value | Use |
|---|---|---|
| `--opacity-disabled` | 0.38 | Disabled content when a dedicated colour is not available. |
| `--opacity-scrim` | 0.56 | Modal and sheet backdrop. |
| `--opacity-state-hover` | 0.08 | Hover state layer. |
| `--opacity-state-pressed` | 0.12 | Pressed state layer. |
| `--border-width-hairline` | 1 | Dividers. |
| `--border-width-default` | 1 | Card and input borders. |
| `--border-width-strong` | 2 | Selected and error borders. |
| `--border-width-focus` | 2 | Focus ring, drawn outside. |
| `--border-width-icon` | 1.5 | Lucide icon stroke (DEC-17). Bind every icon vector stroke weight to this. |
| `--z-base` | 0 | Page content. |
| `--z-dropdown` | 100 | Menus, popovers. |
| `--z-sticky` | 200 | Sticky headers. |
| `--z-overlay` | 300 | Scrims. |
| `--z-modal` | 400 | Dialogs, sheets. |
| `--z-toast` | 500 | Toasts, snackbars. |

Layer device frames and overlays with these: `--z-sticky` (status and tab bars), `--z-overlay` (scrim), `--z-modal` (sheets), `--z-toast` (toasts, home indicator above them).


## Space, radius, elevation, motion

Space (4 px base): `--space-inset-{2xs 2, xs 4, sm 8, compact 12, md 16, card 20, lg 24, xl 32}` · `--space-stack-{2xs 2, xs 4, tight 6, sm 8, related 12, md 16, lg 24, group 32, xl 40, 2xl 48}` · `--space-inline-{xs 4, icon 6, sm 8, md 12, lg 16, xl 24}` · `--space-layout-{sm 32, md 48, lg 64, xl 96, 2xl 120, hero 160}`.
Radius: `--radius-xs 2` (kbd) · `--radius-sm 4` (badges, checkboxes) · `--radius-md 8` (menu items, nav items, tiles, tooltips) · `--radius-field 12` (inputs) · `--radius-lg 16` (cards) · `--radius-xl 20` (media, feature cards, popovers of AI) · `--radius-2xl 24` (hero panels, sheets, dialogs) · `--radius-pill` (buttons, chips, search, switches, avatars).
Elevation: `--elevation-0` none · `--elevation-1` 0.5 px hairline ring (cards, secondary buttons) · `--elevation-2` menus, popovers, tooltips · `--elevation-3` dialogs, toasts, command palette · `--elevation-4` bottom sheets and drawers (upward shadow).
Motion: standard `cubic-bezier(.4,0,.2,1)` 150 ms (hover, press) · emphasized `cubic-bezier(.15,.5,.5,1)` 300 ms (sheets, reveals) · decelerate (enter) · accelerate (exit). Reduced motion swaps to opacity only.

