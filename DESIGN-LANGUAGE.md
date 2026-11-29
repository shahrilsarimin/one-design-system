# One Design System v1.12 · Design language

One is a universal product system. Its visual language has two halves: **calm craft** (warm stone, black pills, airy Geist Light headlines, Inter UI, hairline rings, quiet motion) and **product discipline** (big centred statements, black bands, phone-first product cards, glass chips, a confident 300 ms curve). Business and booking patterns come from **service-business research** (agent dashboards, chat-app-native flows, audit → build → managed pricing, a quiet site-map footer). The One logo (pixel 1) and the Grid pattern stay.

Values below were set on 22 Nov 2026 (DEC-16).

## 1. The three sources of the language

| Source | What it gives One | Values |
|---|---|---|
| Calm craft (lead) | Warm stone palette, black pill CTAs, white secondary pills with a 0.5 px ring, Inter UI with +1% tracking, light display, stone feature cards, grainy orb gradients, split grey second line in headlines, vertical section guide lines, 150 ms hover | Inter 14/21, 15/22; display 44/48 at -0.88 px, 32/36 Light; text #000, #777169, #A59F97; stone #F5F3F1, #EBE8E4; radius 4 / 16 / pill; gaps 6 / 8 / 12; ring shadow `0 0 0 .5px rgba(0,0,0,.125), 0 1px 1px rgba(0,0,0,.04), 0 2px 4px rgba(0,0,0,.04)` |
| Product discipline | Display in a geometric grotesk Medium, centred section statements, full-bleed black bands, phone product cards with glass chips, outline pills on dark, 20 px cards | Geist Medium 80/80, 48/48, 28/32, 22/26; button 10×24 at 16/22 Medium; ink #1F1F1F, #191C1F; grey #717173; easing `cubic-bezier(.15,.5,.5,1)` 300 ms |
| Service patterns | Booking dashboard (today, upcoming, waitlist, no-shows), agent-online status, activity timeline, chat bubbles, monthly report KPIs, three-step pricing, FAQ accordion, floating capsule nav, typewriter hero word, marquee logos, orbit integrations, site-map footer | Geist 14/20; 36/40 at -1.8 px; radius 10 / 8; gaps 8 / 12; transitions 150-300 ms `cubic-bezier(.4,0,.2,1)`; keyframes pulse, marquee, orbit, accordion |

## 2. Typography

Geist and Inter are open-licence families (SIL OFL). Swap the Brand `font/display` variable if the licensed faces are bought; nothing else changes.

| Role | Style | Use |
|---|---|---|
| Hero | Geist Light, -2% (`responsive/hero`): 36/40 Mobile, 56/60 Tablet and Laptop, 64/68 Desktop, from Viewport `type/hero-size`; `expressive/xl` 72/76 for centred statements | One per page |
| Page and screen title | Geist Light, -1.5% (`responsive/title`): 28/32 Mobile, 32/38 Tablet, 36/42 Laptop, 40/46 Desktop, from Viewport `type/title-size` and `type/title-line` (CSS `.one-type-title`) | Top app bar large title, Page header, Settings, Onboarding and Checkout titles. One per screen |
| Section title | Geist Light 32/36, -1.5% (`display`) | Split headline: line 1 `text/primary`, line 2 `text/tertiary` ("Simple pricing. / Pay for results.") |
| Statement | Geist Medium 48/48, -1.25% (`headline/lg`) | Statement band: centred, on `surface/inverse` or a photo |
| Group title | Geist Medium 28/32 (`heading/lg`), 22/26 (`headline/sm`) | Dialogs, plan names, card groups |
| UI titles | Inter Medium 20/27 (`title/lg`), 17/25 (`heading/md`), 15/22 (`heading/sm`) | Article titles, menu groups, card and row titles |
| Body | Inter Regular 16/24, 15/22, 14/21, 13/18, +1% tracking | 14/21 (`body/sm`) is the default UI text; 15/22 (`body/md`) for reading text |
| Labels | Inter Medium 16/24, 14/20, 13/18 | Buttons, tabs, chips, badges |
| Figures | Geist Medium 40/44, 28/32, 15/22, tabular | Balances, KPIs, prices, table amounts |
| Code | Geist Mono 13/22 | Snippets, IDs, tokens |

Rules: never Bold in body (Medium is the heaviest UI weight); headlines are Light, statements are Medium; sentence case everywhere; eyebrows are 12/16 Medium in `text/brand`, never all caps.

## 3. Colour

- **Light is the default theme**. Dark (true black) and High contrast are modes, never separate components.
- App screens: page stone `--color-surface-sunken` `#F5F3F1` with white `--color-surface-raised` cards (`elevation/1` ring). Marketing pages: page white `--color-surface-base` with stone feature tiles. Hover `#F5F3F1`, hover `#F5F3F1` (on stone: `surface/hover-on-sunken` `#EBE8E4`), selected `#EBE8E4`, hairline `#E5E2DD`.
- Ink is pure black; secondary text `#68635C`, tertiary `#8C867E` (large or decorative only).
- **Primary action = the black pill** in the default One theme (white on dark); a Brand mode such as Electric recolours it (DEC-19). One per view. Secondary = white pill + `elevation/1` ring. Ghost = text with hover fill. Selected chips, links, eyebrows and chart series 1 take the same theme colour (DEC-19).
- **Electric `#0447FF`** marks live state (`action/accent/bg`: the calendar now line, unread and live dots) and focus. **Focus is blue in every theme**: a 2 px electric ring (600 on light, 400 on dark, 800 in high contrast) with a 2 px gap in the surface colour, so it reads on white, stone and a black or coloured primary pill alike (`focus/ring` effect in Figma, `outline` + `outline-offset` in CSS). Progress and switches on stay ink (white on dark). Never decoration and never a second primary button.
- **Gradient**: the one decorative colour field in One (hero visuals, feature media, CTA panels, covers). Core 1.26 has six tones from the owner's artwork, each a base from Brand `gradient/*` (the same in every theme), one light radial, two soft glows and duotone grain. **Blossom** (default) is pale pink: only ink text (`color/text/primary`) sits directly on it and the panel that holds that text carries Theme Light, because secondary grey falls under 4.5:1 where the glow is brightest. **Indigo, Sunset, Ocean, Forest and Berry** (Deep) take white headline text where it passes, for dark hero bands, covers and campaign art. It never reads as one round orb, never sits behind body copy or form fields, and appears at most once per viewport. Since 1.12 it may carry the home hero and an offer or financing summary, one per screen (see Signature moments). The Soft tones (Dusk, Ember, Lilac, Mist, on a theme-aware stone base) were retired in Core 1.26; every instance moved to Blossom.
- **Images**: designs and Make builds use the black Image placeholder (`media/placeholder/bg`, black in every theme) with a ratio label until real media exists; no stock photos.
- **Device chrome**: every screen shows where it runs, with its status bar, home indicator, navigation bar, keyboard or browser bar taken from the official Apple kits (Apple-platform mock-ups only) or the Material 3 kit. One does not draw OS chrome.
- Status: success green `#1FA35B`, warning amber `#F5A524`, error red `#F41A2F`, info sky `#0284C7`. Always icon + word, never colour alone.

### Colour themes (1.12, DEC-19)
Seven themes live as modes of the Brand collection: **One** (the black pill, default), **Electric**, **Ember**, **Lilac**, **Violet**, **Teal** and **Magenta**. A theme changes only the nine brand roles: primary, primary hover and pressed, on-primary, link, focus (always electric), eyebrow (`text/brand`), brand surface and chart series 1 (ink in One, Ember, Lilac and Teal; the theme hue in Electric, Violet and Magenta). Warm stone surfaces, type, radii, spacing, motion and components never change, so no theme needs a variant. Set the Brand mode on a page, section or frame in Figma; in CSS put `data-brand="electric|ember|lilac|violet|teal|magenta"` on `html`, a section or a component (`data-brand="one"` restores the default inside another theme). All seven pass WCAG AA in Light, Dark and High contrast (`tokens/contrast-report.md`).

### Signature moments (1.12, DEC-19)
Every key screen (home or hub, offer or summary, decision or result, success, empty state) carries **exactly one** signature moment above the fold:
| Moment | Use for | Asset |
|---|---|---|
| Gradient hero | Home balance or revenue card, offer or financing summary, onboarding, celebration, covers | Core Gradient (Blossom with ink text; Deep tones Indigo, Sunset, Ocean, Forest, Berry for dark bands) behind or inside a hero card, radius 24 |
| Glass illustration | Success and completion (check); connect and consent (link) | Brand Illustration/glass/check, /link at 72 px on phones |
| Grid pattern | Brand moments without a figure: splash, empty states, section headers on marketing pages | Brand Pattern/grid, masked, never behind body text |
Never two on one screen, never on routine form steps, never behind dense text. Data presence on home screens: at least two non-list modules (a hero figure plus a chart, stat tiles, a progress ring or quick actions) before the first list.

### Glass material (1.12, DEC-19)
Liquid glass, matching the platform's own material on iOS 26 and later, is for the **floating control layer only**: the Bottom navigation capsule and Tablet rail, the Floating capsule nav (Tone Light), a floating action bar, and chips or controls that sit over photos, video or the Gradient.
| Material | Fill | Edge | Effect style | Use |
|---|---|---|---|---|
| Regular | `color/glass/fill` (white 64% light, ink 56% dark) | 1 px inside `color/glass/edge` | `glass/regular` (Figma Glass: frost 12, refraction 0.7, depth 20, dispersion 0.2, soft shadow) | Navigation and controls floating over content |
| Clear | `color/glass/fill-clear` (white 16% light, black 24% dark) | 1 px inside `color/glass/edge` | `glass/clear` (frost 2, refraction 0.8, depth 24, dispersion 0.3) | Chips and controls over media and the Gradient |
Content (cards, lists, sheets, dialogs, tables) stays solid: glass is never a background for reading. High contrast turns glass opaque with a black edge, the reduced-transparency fallback; in CSS `.one-glass` and `.one-glass-clear` use `backdrop-filter` and fall back to `--color-surface-raised` under `prefers-reduced-transparency`.

### Icon colour
| Context | Token |
|---|---|
| Default icon, nav, toolbar | `icon/primary` (= text/primary) |
| Meta rows, inactive tabs, chevrons, input leading icons | `icon/secondary` |
| Placeholder, decorative | `icon/tertiary` |
| On the primary pill or a filled icon button | `icon/on-action` |
| On inverse bands | `icon/inverse` |
| Status | `feedback/*/icon` |
| Disabled | `icon/disabled` |
Icons are Lucide 1.5 px (DEC-17), outlined to one vector per icon so they scale with the frame, sized 12 / 16 / 20 / 24 / 32 from `size/icon/xs` to `size/icon/xl` (24 is the default and the touch-target content size), and always bound to one of these tokens; never a raw fill, never a hue for decoration.

## 4. Spacing architecture (4 px base)

| px | Token | Use it for |
|---|---|---|
| 2 | `inset/2xs`, `stack/2xs` | Badge vertical padding, focus offset, hairline separation |
| 4 | `inset/xs`, `stack/xs`, `inline/xs` | Tag padding; title → subtitle inside one label group; badge icon → text |
| 6 | `stack/tight`, `inline/icon`, `button/gap` | Icon → label in buttons and chips |
| 8 | `inset/sm`, `stack/sm`, `inline/sm` | Chip and icon-button padding; label → input; items in a menu; buttons in a group |
| 12 | `inset/compact`, `stack/related`, `inline/md` | Input side padding, table cells; related items in a card; avatar → text |
| 16 | `inset/md`, `stack/md`, `inline/lg` | List-row side padding, mobile card padding; between list rows; mobile grid gap |
| 20 | `inset/card`, `layout/margin` (mobile) | Card padding; mobile page margin |
| 24 | `inset/lg`, `stack/lg`, `inline/xl` | Dialog and desktop card padding; groups inside a section; desktop grid gap |
| 32 | `inset/xl`, `stack/group`, `layout/sm` | Section header → content; tablet and laptop page margin |
| 40-48 | `stack/xl`, `stack/2xl`, `layout/md` | Subsections; desktop page margin (40); mobile section gap (48) |
| 64-120 | `layout/lg`, `layout/xl`, `layout/2xl` | Between page sections: 64 tablet, 96 laptop, 120 desktop (`layout/section-y`) |
| 160 | `layout/hero` | Hero top padding on desktop |

**The 8 vs 24 rule:** 8 separates things that belong to one decision (a label and its field, two buttons, chips). 24 separates decisions (one form group from the next, one card group from the next). 12 sits between: things related but separately readable (title, body and meta in a card). If unsure, ask "can the user act on these separately?" Yes → 16 or more. No → 8 or less.

## 5. Shape and depth

Radius: 4 badges, tags and checkboxes; 8 menu items, tiles and tooltips; 12 inputs; 16 cards; 20 media and feature cards; 24 hero panels, sheets, desktop dialogs; pill for buttons, chips, search, toggles, segmented controls (track and selected item), avatars.
Depth: `elevation/0` flat · `elevation/1` ring (white cards, inputs, secondary pills, chips) · `elevation/2` menus, popovers and tooltips · `elevation/3` dialogs, toasts and the command palette · `elevation/4` bottom sheets and drawers (an upward shadow). Stone cards carry no shadow.

## 6. Layout and platforms

| Viewport | Breakpoint range | Columns | Margin | Gutter | Content max | Section gap | Hero top |
|---|---|---|---|---|---|---|---|
| Mobile | 0-639 | 4 | 20 | 16 | 600 | 48 | 64 |
| Tablet | 640-1023 | 8 | 32 | 16 | 960 | 64 | 96 |
| Laptop | 1024-1439 | 12 | 32 | 24 | 1200 | 96 | 128 |
| Desktop | 1440+ | 12 | 40 | 24 | 1280 | 120 | 160 |

In Figma, apply the `layout/columns` grid style to a frame and set its Viewport mode: columns, margin and gutter are bound to the `grid/*` variables, so the grid changes with the mode (the Grids board in Foundations shows all four).

Design frames: Mobile 390 (iPhone mockups 402 × 874, Android 412), Tablet 834, Laptop 1280, Desktop 1440. Set the **Viewport** mode on a frame and every layout token follows; set **Platform** (iOS / Android / Web) for touch targets (44 / 48 / 40), bars and sheets. Apps: mobile uses a floating tab bar; tablet and up use a sidebar (`layout/sidebar-width`); web marketing uses the top nav with a mega menu.

## 7. Motion

| Intent | Duration | Easing | Where |
|---|---|---|---|
| Hover, colour, press | 150 ms | `cubic-bezier(.4,0,.2,1)` | Buttons, rows, links |
| Enter / exit | 200 / 150 ms | decelerate / accelerate | Toasts, menus, tooltips |
| Expand, sheets, page | 300 ms | `cubic-bezier(.15,.5,.5,1)` | Accordions, sheets, carousels, route changes |
| Scroll reveal | `--motion-attention-duration`: 400 ms standard, 500 ms expressive (the MOT-03 ceiling for large surfaces), instant when reduced; 16 px rise, 60 ms stagger | decelerate | Section content on marketing pages |
| Typewriter word | 60 ms per character, 1.8 s hold | linear | One hero keyword, max one per page |
| Marquee | 30 s per loop, pause on hover | linear | Logo clouds only |
| Orbit | 20 s per turn | linear | Integration diagrams only |
| AI thinking | 1 s pulse | linear | Agent status dot, generating states |
Under `prefers-reduced-motion` all loops stop and reveals appear instantly. No bounce, no confetti, no looping attention-seekers outside the four named loops.

## 8. Composition patterns

1. **Split hero**: headline left in Geist Light, subcopy right in Inter 15/22 secondary, two pills under the headline (black + white ring).
2. **Stone showcase**: a stone panel (`surface/sunken`, radius 24) holding a segmented control on top and media below.
3. **Statement band**: full-bleed black band, centred `headline/lg`, one white pill, optional outline chips below.
4. **Phone product card**: Image placeholder or Gradient, a centred figure in `numeric/xl` white, a glass chip, a payment row floating at the bottom.
5. **Feature grid**: stone cards, 32 px icon tile top-left, title `heading/sm`, body `body/xs` secondary, 16 px gap.
6. **Agent dashboard**: sidebar with counts, list with search and segmented week filter, detail panel with a status timeline and a chat transcript.
7. **Pricing**: plan cards in stone, the featured plan as a black inverse card with a white Secondary pill (one high-emphasis pill per view), price in `numeric/lg`, feature list with icons.
8. **Footer**: brand blurb column, 3-5 link columns in 14/21, and a legal row with a status dot. No oversized brand wordmark.

## 9. Extending the system (when a component does not exist)

Compose it from existing parts and tokens, in this order: 1) pick the nearest existing component and nest it; 2) use only tokens from sections 3-5; 3) match the anatomy rules: pill for anything you press, 12 radius for anything you type into, 16 for containers; 4) Inter 15/22 for content, Inter Medium 14/20 for labels, Geist only for titles and figures; 5) icon tokens from section 3; 6) state set: default, hover, pressed, focus (2 px electric ring with a 2 px gap outside the control; fields use a 1 px electric edge plus the 4 px blue halo), disabled, loading, error; 7) name it `Category / Name` and flag it as a DS gap for review.

## 10. Properties, nested components and slots

Every Core set exposes what a designer changes, so nobody detaches an instance to edit it:
- **Text** properties for every visible string (labels, titles, helper text), **boolean** properties to show or hide optional parts (`Show icon`, `Show description`), and **variant** properties only for real modes and states.
- **Nested instances** for parts that are components in their own right: a Phone field contains a Flag and exposes it, so the country is picked in the parent's panel; an icon is an **instance swap** (`Icon`, `Chevron icon`) limited to the Icons library.
- **Slots** where the content is open: Button group (Buttons), Avatar group (Avatars), Card (Content), Dialog and Drawer (Body), Bottom sheet (Content), Popover, Empty state, Hover card, Action bar and Page header (Actions), Top app bar (Trailing actions), Form section (Fields), Filter bar (Filters) and Mega menu (Featured). A slot lists its preferred components and keeps the parent's padding and gap, so whatever goes in lines up. Use a slot instead of a fixed number of hidden copies; keep a fixed structure (Tabs, Stepper, Segmented control) where the parts must stay the same.
- In code a slot is `children` or a named node prop (`actions`, `content`), and an instance swap is an icon prop.

## 11. Responsive by mode, parts and motion (v1.8, screens in v1.9)
- **Breakpoints are modes.** Foundations › Viewport has Mobile (0 to 639), Tablet (640 to 1023), Laptop (1024 to 1439), Desktop (1440+) and Foldable (669, the iPhone Duo inner display). A frame's Viewport mode sets margins, gutters, content width and type sizes.
- **Variants follow the mode.** Bind a component's Viewport property to `viewport/variant/2-step`, `3-step`, `4-step` or `5-step` (the set's own options decide which). Clear the instance's Viewport mode (Auto) so it reads the frame's mode. Drop the frame into a Modes section in Golden and the theme, the breakpoint and the variant change together. Bind the frame width to `viewport/frame-width` to resize it with the mode. Figma does not swap variants on resize, so width alone never switches a variant.
- **Theme by section.** A section or frame with an explicit Theme mode (Light, Dark, High contrast) repaints everything inside it; components never hard-code a theme.
- **Parts.** Big components are built from unpublished `_Component / part` sets on the Parts page, each with its own states and text properties (a booking cell, a table cell, a menu item, a calendar day). Edit a cell's state on the nested instance; never detach to restyle one cell.
- **Motion lives on the component.** Loops (Spinner, Loader, Skeleton, Agent status) and enter transitions (Toast, Dialog, Bottom sheet, Popover, Tooltip, Hover card, Menu: fade and 4 to 40 px rise over 200 ms, ease out) are keyframed inside the main component on motion token durations, so every instance plays them. Reduced motion: loops stop, enters become a 150 ms fade.
- **Screens are responsive by mode.** Bind a screen frame's width to `viewport/frame-width` and its surface to `color/surface/base`, stretch its children (constraints or Fill) and bind each Viewport property to the step variable its set needs. Put Platform and Viewport modes on the page or section, never on the screen, so a screen dropped into any Modes section resizes and switches variant. In Mobile mode `viewport/frame-width` follows `platform/phone-width` (iOS 402, Android 412, Web 390). `viewport/variant/2-step` reads Mobile on Foldable (669 sits below the 834 Tablet breakpoint). Hardware-specific frames (the iPhone Duo outer display, landscape inner display, Tablet landscape 1194) keep a fixed width.
- **iPhone Duo.** Outer display uses the Mobile viewport and iPhone components. Inner display uses Foldable: two panes (list and detail) side by side, the centred Foldable bottom navigation, and keypads centred in 420 px for thumb reach. System chrome is never drawn by One: pull Apple's "Status bar - iPhone Duo" from the official iOS and iPadOS UI kit. Held upright (portrait, inner display), use Type=Horizontal tucked into the top-right corner, 24 from the top and right edges, and keep content clear of the top 84. In landscape and on the outer display, use Type=Vertical in an 84 px bar on the right. Apple's bezels, status bars and keyboards appear only in Apple-platform mock-ups (Golden).
