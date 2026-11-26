# How to use One DS (v1.6)

Five short guides: designing in Figma, building with Figma Make, building in code, adding a component, and checking your work. Figma screens are linked to the live frames so they never go stale ([Foundations cover](https://www.figma.com/design/nogTU3FZA9gsDOVowkJERG/?node-id=45-235)); the Make images below are raw output from the kit tests on 22 and 23 Nov 2026.

## 1. Design in Figma

1. In any Figma Design file, open **Assets → Libraries** and enable **DS · 00 Foundations**, **DS · 02 Core Components** and **DS · 07 Icons** (the One DS Figma team).
2. Start from a section or screen component (Sections page: Hero split, Booking dashboard, Dashboard shell, Auth screen, Checkout). Pick the **Viewport** variant that matches your frame: Mobile 390, Tablet 834, Laptop 1280, Desktop 1440 (breakpoints 640 / 1024 / 1440). The variant switches the Viewport variable mode for you, so margins, gutters, section padding and hero type follow.
3. For phones, set the frame's **Platform** variable mode to iOS or Android (touch target, screen margin, bar heights, sheet radius).
4. Use nested instances, never detach. For example, the Sidebar exposes its **Nav item** instances: select the Sidebar and set the active page from the right panel (Bookings page → Bookings active).
5. Follow the spacing rule: 8 inside a decision (label ↔ field, icon ↔ label), 24 between decisions (field ↔ field, card ↔ card).

Reference screen: [Booking dashboard, Laptop viewport](https://www.figma.com/design/NxpH1ZaVw5Op5sgR884n2j/?node-id=32-993) in DS · Golden Screens (stone page, white cards).

Marketing sections follow the same rules on a white page: open the [Hero split, Desktop variant](https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/?node-id=61-97) in Core.

Icons come from DS · 07 Icons (Lucide, 1.5 stroke, coloured by icon tokens):

![Lucide icons](guide-img/icons-lucide.png)

## 2. Build with Figma Make

1. In a new Make file, click the kit chip under the prompt and choose **One DS** (published by the One DS Figma team).
2. Make answers first with a short checklist (platform and size, device chrome and Apple glass, business and people, flow and states, gaps, modes), each with a default; reply to it or say "use defaults" (Rule 1). The kit also forbids real bank, e-wallet, telco and other brand names in sample data, so names are always invented (Rule 2). Then prompt the way a product designer briefs: platform and size, sections in order, the states you need, and any component that does not exist yet. Example that produced the screens below:
   > Desktop booking dashboard for a small service studio (1440 wide). Left sidebar nav, page header with a split headline and a search field, 4 stat tiles, a week calendar, and a right panel with today's queue. Also include a 'Customer journey tracker' that does not exist in the kit, built in the One language and marked as a DS gap. Show loading, empty and error states for the queue panel.
3. Make imports the One CSS with `import "@make-kits/one-ds/style.css";` and builds from `components.md`. Missing pieces are composed from existing parts and marked `// DS gap: <name>` so you can propose them back.
4. Check the result against the checklist in section 5.
5. To update the kit itself (owners only): edit the files in the kit, click **Update kit**, then **Publish**. Every Make file using One DS picks up the new version. The kit card uses the Foundations cover linked at the top of this guide.

![Make: booking dashboard built with the kit. Raw Make output from an earlier kit test (it used the older clinic sample content, since replaced by Seri Studio): its sample times and totals predate CNT-09 (12-hour times, two decimals) and are not reference copy](guide-img/make-test-dashboard.jpg)

The queue panel's error state, generated from the same prompt:

![Make: error state](guide-img/make-test-error-state.png)

iPhone 17 Pro test (fitness studio app). The "Class capacity meter" is a new component Make composed and marked as a DS gap:

![Make: iPhone home. Raw Make output from the kit test: the 9:41 clock is the device default, not reference copy](guide-img/make-test-iphone.jpg) ![Make: booking sheet (sample data; the dates are example values)](guide-img/make-test-iphone-sheet.png)

## 3. Build in code

1. Copy `make-kit/styles.css` into your app and import it last. Light is the default; `document.documentElement.dataset.theme = "dark"` for dark, `"high-contrast"` for high contrast.
2. Use `lucide-react` icons at `strokeWidth={1.5}`, sizes 12 / 16 / 20 / 24 / 32 (`size/icon/xs` to `xl`; 24 is the default), coloured with `var(--color-icon-*)`.
3. Start from the reference components in `code/react/` (Button, Text field, Card, Badge, Stat tile, Nav item, Kbd, Segmented control, Gradient, Image placeholder, and the device chrome StatusBar, HomeIndicator and BrowserBar for mockups). They use One variables, so theme and viewport changes apply automatically. For phone mockups use the CSS device frame (`.one-device-stage`, `.one-device` and its `-status`, `-screen`, `-tabbar`, `-home`, `-scrim`, `-sheet`, `-toast` parts, layered by the `--z-*` tokens).
4. Modes are data attributes on any container: `data-theme`, `data-platform`, `data-text-size="large"`, `data-motion="expressive"` (marketing; ignored when the OS asks for reduced motion) or `"reduced"`, and `data-density="compact"` (40 px fields, 32 px buttons for tables and dashboards).
5. Tokens for other platforms are in `tokens/` as W3C DTCG files: themes, space, type, motion, `platform.{ios,android,web}`, `viewport.{mobile,tablet,laptop,desktop}` and `component.tokens.json`.

## 4. Add a component that does not exist

1. Compose it from existing components and tokens first (rules in `make-kit/guidelines/patterns.md` → "Building a component that does not exist").
2. Mark it `// DS gap: <name>` in code, or name the Figma frame `DS gap / <name>`.
3. Propose it back through [CONTRIBUTING.md](../CONTRIBUTING.md): evidence, anatomy, states, tokens, accessibility. Accepted components get a set in Core, a doc card beside it, a catalog entry, a Code Connect template and a changelog line.

## 5. Check your work (before you share)

1. One primary pill per view (black by default; a Brand theme such as Electric recolours it).
2. Headline in Geist Light with the second sentence in text/tertiary (large text only).
3. Only tokens: no raw hex, px or shadows. In Make output, search for `#` and `px`.
4. Lucide icons coloured by icon tokens.
5. 8 inside a decision, 24 between decisions.
6. Every state: default, hover, pressed, focus, disabled, loading, empty, error.
7. Works at 390 and 1280; on phones, touch targets are at least 44 (iOS) or 48 (Android), and 40 on web.
8. Every button and row leads somewhere (screen, sheet, toast or state), especially the primary action.
9. Device chrome is right for the platform, and toasts, sheets and the home indicator stay inside the device frame.
10. Sample names are invented: no real banks, e-wallets, telcos, utilities, malls, retailers or employers.
11. Run the **One DS · Contrast Check** plugin on the frame, and the **Component Readiness** plugin on any component or component set you added or changed (it checks components, not screens). Both live in `plugins/`.
