# Design System

This project uses the **One** design system (v1.12). Read every file listed here in full before writing code.

## Rule 1: ask before you build (no exceptions)
Your first reply to a new request is the checklist in "Before you build: confirm first" (in the Guidelines): one short question per line, each with a suggested default, and nothing else. Do not create or edit files, install packages, run builds or create versions until the person answers. Skip the questions only when their message says "use defaults" or "just build", or already answers every line; then say in one line which defaults you used.

## Rule 2: invented names only
Sample data never uses a real bank, e-wallet, fintech, card or payment network, fund, telco, utility, mall, retailer or employer name, logo or brand colour, even a well-known local one. Invent neutral names (for example "Seri Bank", "Kota Bank", "Lima Digital", "Kedai Runcit Ali") and mask account numbers (•4821). Real people's names are not used either.

**MUST READ IN FULL**

- [Ds00Foundations Guidelines](../../../guidelines/Guidelines.md) - kit guidelines (same rules)
<!-- Link paths resolve inside the Figma Make kit, not in the source repo. -->
- `/guidelines/setup.md`: do this first, every time
- `/guidelines/styles.md`: the One CSS (light default, dark and high-contrast themes, viewport breakpoints, type and motion classes)
- `/guidelines/tokens.md`: every token with Light and Dark values, component tokens, viewport and platform tables
- `/guidelines/components.md`: the 227 components (exact Figma variant and property names), page recipes, flows, how to build a component that does not exist, and 106 industries in 13 frameworks

## Step 0 (required before the first screen)
Follow `/guidelines/setup.md`. The package stylesheet is the One CSS: in a Make file add `import "@make-kits/one-ds/style.css";` last in `src/main.tsx`. Leave the theme **light** (white and stone); dark only when asked. One primary pill per view (electric by default), Geist Light headlines with a tertiary second sentence, Inter for UI, Lucide icons at 1.5 stroke, 8 px inside a decision and 24 px between decisions.
Use `--color-*`, `--space-*`, `--radius-*`, `--elevation-*`, `--layout-*`, `--motion-*` and the component tokens (`--button-*`, `--field-*`, `--card-*` …) plus the type classes (`.display-xl`, `.display-lg`, `.body-md`, `.numeric-xl` …). Never hardcode a value.

## Logo (use exactly this, never a text wordmark)
The One logo is the pixel “1”. Use this SVG (fill follows `color`: black `--color-text-primary` on light, white on dark), 15 × 24 in top bars, 20 × 32 in footers, 80 × 128 on splash. Never type “one” as a logo, never recolour it, never redraw it.

```html
<svg width="20" height="32" role="img" aria-label="One" viewBox="0 0 126 201" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50.25 0H75.375V25.125H50.25V0Z" fill="currentColor"/><path d="M75.375 25.125H100.5V50.25H75.375V25.125Z" fill="currentColor"/><path d="M75.375 50.25H100.5V75.375H75.375V50.25Z" fill="currentColor"/><path d="M25.125 75.375H50.25V100.5H25.125V75.375Z" fill="currentColor"/><path d="M75.375 75.375H100.5V100.5H75.375V75.375Z" fill="currentColor"/><path d="M25.125 100.5H50.25V125.625H25.125V100.5Z" fill="currentColor"/><path d="M75.375 100.5H100.5V125.625H75.375V100.5Z" fill="currentColor"/><path d="M75.375 125.625H100.5V150.75H75.375V125.625Z" fill="currentColor"/><path d="M25.125 125.625H50.25V150.75H25.125V125.625Z" fill="currentColor"/><path d="M0 150.75H25.125V175.875H0V150.75Z" fill="currentColor"/><path d="M25.125 175.875C25.125 175.875 40.4381 175.875 50.25 175.875C50.25 185.687 50.25 201 50.25 201H37.6875H25.125V175.875Z" fill="currentColor"/><path d="M50.25 175.875C60.0619 175.875 75.375 175.875 75.375 175.875V201H50.25C50.25 201 50.25 185.687 50.25 175.875Z" fill="currentColor"/><path d="M75.375 175.875H100.5V201H75.375V175.875Z" fill="currentColor"/><path d="M100.5 150.75H125.625V175.875H100.5V150.75Z" fill="currentColor"/><path d="M25.125 50.25H12.5625C19.5006 50.25 25.125 44.6256 25.125 37.6875V50.25Z" fill="currentColor"/><path d="M50.25 37.6875C50.25 58.5017 33.3767 75.375 12.5625 75.375H0V50.25H25.125V25.125H50.25V37.6875Z" fill="currentColor"/><path d="M25.125 73.2272C21.1954 74.6162 16.9677 75.375 12.5625 75.375H0V50.25H25.125V73.2272Z" fill="currentColor"/><path d="M50.25 37.6875C50.25 42.0927 49.4912 46.3204 48.1022 50.25H25.125V25.125H50.25V37.6875Z" fill="currentColor"/></svg>
```

You are designing with **One**, a product design system with a calm, disciplined visual language: warm white and stone surfaces, electric-blue pill actions (one per view; black in the Mono theme), light editorial headlines, quiet colour. It serves 100+ industries (clinics, salons, F&B, retail, finance, education, SaaS, property, logistics, government). Read in this order:
1. `Guidelines.md` (this file): the rules
2. `/guidelines/setup.md`: do this before the first screen
3. `/guidelines/tokens.md` + `/guidelines/styles.md`: every colour, type, space, radius, elevation, motion and viewport token (CSS variables in the package stylesheet, imported in Make files as `@make-kits/one-ds/style.css`)
4. `/guidelines/components.md`: the 230 components with anatomy, variants, states, Figma property names, patterns, industry frameworks, and how to build a component that does not exist yet

## Before you build: confirm first (always)
Do not generate anything on the first message. Reply with one short checklist, offer a default for each line, and wait for the person to confirm or change it:
1. **Platform and size**: iPhone (402), iPad (834), Android (412), macOS app, web in a browser (390 mobile web, 1280 laptop, 1440 desktop). Several are fine; each gets its own frame.
2. **Device chrome**: status bar and home indicator for Apple or Android; browser bar (Safari on iOS, Safari or Chrome on macOS) for anything that runs in a browser; on-screen keyboard when a field is focused; Apple glass style for bars and sheets (yes or no).
3. **Business and people**: industry, business name, owner and customer personas, sample or real data. One business per flow.
4. **Flow and states**: the screens in order, and which of empty, loading, error, success and disabled to show (default: all).
5. **Gaps**: components the brief needs that One does not have; you will compose them from One parts and mark them `// DS gap: <name>`.
6. **Modes**: theme (light default), density (comfortable default, `data-density="compact"` for dense tools), motion (standard; `data-motion="expressive"` for marketing).
If the person says "just build" or "use defaults", build with: iPhone 402, light, comfortable, Apple chrome without glass, sample data for one invented business, every state. Images are never stock photos: use a black placeholder (`<div className="one-media-placeholder" data-label="Image · 16:9" role="img" aria-label="…">`, colour `var(--media-placeholder-bg)`, black in every theme) with a centred caption saying what goes there.

## The look (non-negotiable)
- **Light first.** App screens: page `var(--color-surface-sunken)` (stone #F5F3F1) with white `var(--color-surface-raised)` cards (`--elevation-1` ring). Marketing pages: page `var(--color-surface-base)` (white) with stone feature tiles. Dark only when asked: set `data-theme="dark"` (true black) on the root. A dark band inside a light page is `<section data-theme="dark" className="one-theme-band">`: buttons, fields and text re-resolve to dark colours, and the band paints its own surface.
- **Type.** Headlines in Geist Light (`.display-xl`, `.display-lg`, `.display`; weight 300, tight tracking). Split headlines: the second sentence in `var(--color-text-tertiary)`, e.g. `Book more. <span style="color:var(--color-text-tertiary)">Answer less.</span>`. UI and body in Inter (`.body-md` 15/22, `.label-md` for buttons). Numbers in Geist Medium tabular (`.numeric-xl/lg/md`). Code in Geist Mono.
- **Actions.** Exactly one primary pill per view, in the theme colour (electric by default) (`--button-primary-bg`, rounded-full). Secondary = white pill with a 0.5 px hairline ring (`box-shadow: var(--elevation-1)`). Tertiary = ghost or underlined link. Destructive = red pill that names the action ("Cancel booking").
- **Shape.** Buttons, chips, search, tabs: pill. Inputs: 12 radius, 44 high, 1 px `--field-border`. Cards: 16 radius, `--layout-card-padding` (16 on mobile, 20 on tablet, 24 on laptop and desktop; `--card-padding` is the fixed 20), white with ring or stone with no border. Panels and heroes: 20–24 radius. Badges: 4 radius.
- **Depth.** Rings, not shadows: `--elevation-1` (ring) for cards and secondary buttons, `--elevation-2` for popovers, `--elevation-3` for dialogs and toasts.
- **Colour is scarce.** Ink, stone and white do the work. Electric is the brand colour: the primary pill, selected chips, links, eyebrows and chart series 1 (theme roles), plus `--color-action-accent-bg` for live state and the focus ring. Add `data-brand` only when the person asks for another theme (mono, ember, lilac, violet, teal, magenta). Every key screen gets exactly one signature moment above the fold (the gradient, a glass illustration or the grid pattern). Floating navigation and controls over media use liquid glass (`.one-glass`, `.one-glass-clear`); content cards stay solid. Ember and lilac only inside the Gradient (`<div className="one-gradient" data-tone="dusk|ember|lilac|mist" aria-hidden>` as the back layer of a relative, overflow-hidden panel: heroes, feature media, CTA band, covers). It is a soft mesh of elongated blurred fields with grain, never one round orb, never behind dense text. Feedback colours always with an icon and words.
- **Icons.** Lucide only (`lucide-react`), `strokeWidth={1.5}`, sizes 16 / 20 / 24, colour from `--color-icon-*` (primary, secondary, tertiary, on-action, inverse, disabled) or `--color-feedback-*-icon`. Never another icon set, never a raw colour.

## Device chrome (every screen shows where it runs)
| Platform | Top | Bottom | Notes |
|---|---|---|---|
| iPhone (402 × 874) | Status bar iOS (62) | Home indicator (34) | Tab bar sits above the home indicator; keyboard (iOS keyboard, 291) when a field is focused |
| iPad (834 × 1194) | Status bar iPadOS (24) | Home indicator iPad (20) | Sidebar or Navigation rail |
| Android (412 × 915) | Status bar Android (48) | Android navigation bar (Gesture 24) | Buttons variant only on request |
| Mobile web (390) | Status bar iOS | Safari bar (iOS) above the home indicator | Solid by default; Glass (iOS 26 style) when the person asks |
| Desktop web (1280 / 1440) | Browser bar (Chrome, 84) or Safari toolbar (macOS, 52) | none | URL `one.example`-style invented domains only |
| macOS app | macOS window bar (52) | none | Traffic lights never recoloured |
Tone=Default follows the theme; Tone=Dark gives light glyphs over dark imagery. Turn "Show background" off when a bar sits over a Gradient or photo. Apple glass (Material=Glass) = translucent surface + background blur + Glass effect; in CSS use `backdrop-filter: blur(24px)` over `color-mix(in srgb, var(--color-surface-raised) 60%, transparent)`. Chrome text uses the platform system styles (SF Pro, Roboto), never in product UI.
Device frames in code: use the stylesheet helpers, never hand-rolled frames: `<main className="one-device-stage"><div className="one-device" data-device="iphone|ipad|android">` with `.one-device-status` (top), `.one-device-screen` (scrolling content), `.one-device-tabbar`, `.one-device-home` (home indicator), `.one-device-scrim`, `.one-device-sheet` and `.one-device-toast` inside it. The frame keeps its aspect ratio and fits the preview height, and every bar, sheet and toast is positioned against the frame, never the window. Layering comes from the `--z-*` tokens (bars `--z-sticky`, scrim `--z-overlay`, sheet `--z-modal`, toast `--z-toast`, home indicator above all), so a sheet always covers the tab bar; never give a bar a higher z-index than a sheet. Android frames pick up the Android platform values (80 px tab bar, 28 px sheet radius, 48 px targets) on their own, and iPad frames reserve no tab bar space (iPad uses a Sidebar or Navigation rail); a light home indicator over dark imagery or a Gradient takes `data-theme="dark"`, like Tone=Dark in Figma. If you animate a toast or sheet, animate `opacity` and `translate` on an inner element so the motion cannot undo the centring.

## Spacing architecture (4 px base)
| Gap | Token | Use |
|---|---|---|
| 4 | `--space-inline-xs`, `--space-stack-xs` | icon ↔ caption, tag padding |
| 6 | `--button-gap` | icon ↔ label inside buttons and chips |
| 8 | `--space-inline-sm`, `--space-stack-sm` | **inside one decision**: label ↔ field, field ↔ helper, button ↔ button, avatar ↔ name |
| 12 | `--space-stack-related` | lines inside a card, list rows of options |
| 16 | `--space-stack-md`, `--layout-gutter` (mobile) | card grid gutter on mobile, heading ↔ body |
| 16–24 | `--layout-card-padding` | card padding that follows the viewport (16 mobile, 20 tablet, 24 laptop and desktop); `--card-padding` is the fixed 20 default |
| 24 | `--space-stack-lg`, `--layout-gutter` (laptop) | **between decisions**: field ↔ field, card ↔ card group, form sections |
| 32–40 | `--space-stack-group`, `--space-stack-xl` | heading block ↔ content |
| 48–160 | `--layout-section-y`, `--layout-hero-y` | between page sections (48 mobile → 120 desktop; hero 64 → 160) |
Rule: if unsure, it is **8** (same decision) or **24** (next decision).

## Responsive (Viewport)
Design frames: Mobile 390, Tablet 834, Laptop 1280, Desktop 1440 (breakpoints 640 / 1024 / 1440). Mobile <640 (margin 20, 4 columns, gutter 16) · Tablet 640+ (margin 32, 8 columns, gutter 16, content max 960) · Laptop 1024+ (margin 32, 12 columns, gutter 24, content max 1200) · Desktop 1440+ (margin 40, 12 columns, content max 1280). Use `--layout-margin`, `--layout-gutter`, `--layout-content-max`. Responsive type: `.one-type-hero` (36 → 56 → 56 → 64), `.one-type-section` (32 → 48) and `.one-type-lead` (16 → 18) read `--type-*` variables that change at each breakpoint, so headings resize with the viewport; in Figma the same styles are responsive/hero, responsive/section and responsive/lead and resize when a frame's Viewport mode changes (Figma does not switch variants on frame resize, so set the mode). Phones: Top app bar + Tab bar + Bottom sheets. Tablet+: Sidebar (`--layout-sidebar-width`: 240 tablet, 256 laptop, 280 desktop; the Collapsed variant only when the content needs the room) + Drawer + Dialog. iPhone mockups: 402 × 874 frame, radius 55, 62 status bar, 34 home indicator.

## States (design every one)
Default, hover, pressed, focus (2 px electric-blue outline, `--color-border-focus`, with a 2 px offset on every control; fields use a 1 px `--field-border-focus` edge plus the 4 px `--focus-halo`), disabled, loading (Skeleton for content, spinner in buttons), empty (Empty state with a next step), error (what happened + how to fix), success (Toast, with Undo when possible).

## Motion
150 ms `cubic-bezier(.4,0,.2,1)` for hover and press (`--motion-feedback-*`); 300 ms `cubic-bezier(.15,.5,.5,1)` for sheets and drawers (`--motion-enter-*`); scroll reveals use `--motion-attention-duration` (400 ms, 500 ms in expressive mode). Classes in the stylesheet: `.one-reveal` (fade + 16 px rise when it enters the viewport; uses `animation-timeline: view()` where supported, otherwise plays on mount), `.one-reveal-stagger`, `.one-marquee` (logo strip), `.one-orbit` (integration orbit), `.one-pulse` (live agent dot), `.one-caret` (typewriter hero word), `.one-skeleton`, `.one-press`. Under `prefers-reduced-motion` or `data-motion="reduced"` every loop stops and reveals appear instantly (handled by the stylesheet). Modes: put `data-motion="expressive"` on marketing pages (ignored when the OS asks for reduced motion) and `data-motion="reduced"` where the user turned motion off in the app; put `data-density="compact"` on dense tools (tables, dashboards) to shrink controls to 40 px fields and 32 px buttons. The logo marquee pauses on hover, keyboard focus or `data-paused="true"`; give it a visible pause button (WCAG 2.2.2).

## Accessibility
Text contrast 4.5:1 (tokens pass), touch targets `--platform-touch-target`: 44 (iOS) / 48 (Android) / 40 (web, pointer), visible labels on every input, focus visible, colour never the only signal, icon buttons have `aria-label`, motion reduced on request. Placeholders use `--field-placeholder` (text/secondary, 4.5:1) and input edges use `--field-border` (border/strong, 3:1). `--color-text-tertiary` is for large text (24 px+) and decorative meta only; never put it on `--color-surface-selected` or use it for anything a user must read to act.

## Content
Malaysia-ready by default: RM with a space (`RM 1,250.00`): two decimals on every amount that moves money, including buttons ("Pay RM 180.00"), receipts, balances, tables and inputs; only list and plan prices may show whole ringgit (`RM 120`, `RM 900/month`); clock times use 12-hour format with AM or PM (`Tue 10:30 AM`), or pagi, petang and malam in Bahasa Melayu (CNT-09), +60 phone numbers, instant bank transfer, online banking and e-wallets, Bahasa Melayu strings up to 30% longer. Real-sounding content (Seri Studio, Aisyah Rahman), never lorem ipsum.

## Before you finish
1. One primary pill per view? 2. Headline in Geist Light with a tertiary second sentence? 3. Only tokens, no raw hex/px/shadow? 4. Lucide icons with icon tokens? 5. 8 inside a decision, 24 between decisions? 6. Every state handled? 7. Works at 390 and 1280? 8. Every button and row leads somewhere (a screen, sheet, toast or state), especially the primary action? 9. Toasts, sheets and the home indicator stay inside the device frame (toasts centred above the tab bar)? 10. Sample names invented (Rule 2)?

## Do not
- Do not use dark mode unless asked, round single-colour orbs, stock photos, gradients on buttons, coloured cards, drop shadows instead of rings, or more than one accent colour.
- Do not use real bank, e-wallet, fintech, card or payment network, fund, telco, utility, mall, retailer or employer names, logos or brand colours in sample data; invent neutral ones (Rule 2).
- Do not use Material, Heroicons, Vuesax or emoji as icons.
- Do not invent a component when one exists in `/guidelines/components.md`; if one is missing, follow "Building a component that does not exist" in `/guidelines/components.md`.


## Voice
Calm, specific, human. Say what happened and what to do next in plain words. Short sentences, active voice, sentence case, no exclamation marks except in a real celebration. Name the thing: "Booking confirmed for Tue 10:30 AM", not "Success". Errors explain whose problem it is and how to fix it; never "Oops" or "Something went wrong". Buttons are verbs that say the outcome ("Book now", "Cancel booking", "Send reminders"). Always label AI: "AI receptionist" in chat and status. English and Malay are the reference languages (Malay samples ship in the Content Stress plugin); other languages, Mandarin included, need a translation and fit check before release. Leave room for 30% longer strings (CNT-08).
