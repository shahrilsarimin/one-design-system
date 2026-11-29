---
name: ui-design-craft
description: Use when designing, building, redesigning, reviewing, polishing or handing off any UI (screen, component, flow, page, dashboard or app) in Figma, Figma Make or code, on web, iOS or Android, to apply one compiled set of UI craft rules.
---

# UI design craft

One playbook compiled from 40 public UI design skills (Nov 2026), rewritten in plain words, deduplicated and reconciled where they disagreed. Tool-specific skills were reduced to the rules that transfer. It covers how to start, layout, type, colour, surfaces, components, states, content, motion, platforms, accessibility, responsive work, stress tests, review and handoff.

**Order of authority.** The project's design system comes first: tokens, components, DESIGN.md or DESIGN-LANGUAGE, and recorded decisions. These rules fill the gaps and judge the quality. When a rule here conflicts with the system, follow the system and note the conflict in one line. In **One DS**, the "In One" lines map each rule to the system.

**Styles stay opt-in.** Do not apply a named aesthetic (industrial or brutalist, editorial minimal, retro and so on) unless the person asks for it by name. Appendix A holds those rules.

---

## 0. Pick the mode

Work out the mode from the request, say which one you picked, and follow its section.

| Mode | When | Output |
|---|---|---|
| Build (default) | new screen, component, flow or page | brief, state list, design, self-check |
| Review | "review", "critique", "audit", "what's wrong" | read-only findings table and verdict (section 15) |
| Redesign | an existing UI looks generic or dated | targeted upgrades in place, same stack and IA (section 14) |
| Polish | it works but doesn't feel finished | surface, type, motion and state fixes (sections 4 to 9) |
| States | "what states am I missing" | state model with transitions (section 7) |
| Stress test | "will this break", before handoff | worst-case data report (section 13) |
| Adapt | desktop to mobile, or the reverse | new frame beside the original (section 12) |
| Handoff | dev spec, annotations | spec (section 16) |

---

## 1. Before you draw

1. **Read what exists first.** Check the design system (tokens, components, type, spacing, motion), the related screens and any decision log. Ask questions only about what these don't answer. A real brand always beats a generic rule.
2. **Context gate, asked once.** Settle the audience, the one primary action on the screen, the platform and size, and the tone. If the person delegates, infer all four and state them in one sentence, for example "Design read: busy salon owners, one action (confirm booking), iPhone, calm and trustworthy." Ask no more than one question, and only when a wrong guess would be costly.
3. **Scope.** Give each screen a job and one next action. With more than one item, or a vague request, confirm the scope before drawing. One clear item can go ahead.
4. **Frame the problem before the UI.** List the risks, unhappy paths, permission cases and error states. Design the common case (about 80% of use) first, and decide explicitly what is hidden for the rest: smart defaults, progressive disclosure or automation.
5. **Options only when the direction is open.** Explore options only when two structurally different layouts are both plausible and neither the brief nor the system decides between them. Then make 2 or 3 radically different options, not variations. Push each with a different constraint: simplest, most flexible, or best for the common case. Compare them in prose on simplicity, fit to the main task, what each hides, and ease of correct use versus misuse, then recommend one or a combination. A screen that follows an existing pattern goes straight to drawing.
6. **Commit.** Choose one direction and execute it precisely. Intentionality matters more than intensity: quiet and bold can both be right. Name the one memorable element on the screen.
7. **States before pixels.** Write the state list (section 7) before drawing. The happy path is only one state.
8. **Use only system parts.** Never hard-code a new value or draw a look-alike of an existing component. A new component, colour or size is a system decision: propose it, don't apply it locally. For example, a 52 px button instead of the 44 px token is a system change.

In One: read DESIGN-LANGUAGE, the Core component index and the tokens. In Figma Make, Rule 1 (the confirm-first checklist) replaces the context gate.

---

## 2. Layout and hierarchy

- **One focal point per screen**, with an obvious primary action. The scan path follows importance through size, weight, colour and position.
- **Group with space first**, then background shapes, then lines, in that order. The gap between groups is at least twice the gap inside a group (8 within, 16 or more between). Wherever space can do the grouping, drop the separator lines.
- **Spacing scale.** Use a 4 or 8 px scale with no arbitrary values. Use one spacing step per level of subordination, 16 px by default. Make the rhythm between sections consistent.
- **Alignment.** Use a few shared edges and no near misses. Use logical (start and end) properties so layouts mirror in right-to-left languages.
- **Reading order.** Put the most important content first, at the top and leading edge, and flow top to bottom.
- **Interactive things look interactive.** Give them a shape, a border or a consistent zone, and never style a control like the static text beside it.
- **Starting density without a system.** Leave 12 px between filled or bordered controls, and 24 px clearance around borderless text or icon controls. Go tighter only if hit areas don't overlap.
- **Margins and edges.** Backgrounds and media may bleed to the edges. Text and controls stay inside the layout margins and safe areas. Inset full-width buttons by the margin (16 on mobile) with a visible radius. Sticky chrome floats above content and never covers the focused element.
- **Hidden content needs a cue.** Use a disclosure control, or let the next item peek 16 to 32 px past the scroll edge.
- **Cards only when elevation shows real hierarchy.** Otherwise use space, dividers or a background. Never nest cards, and keep framing to two levels at most (no box in a box in a box).
- **Fewer, clearer containers.** Prefer a flatter structure and one strong structural move per screen. Avoid three equal cards in a row. Lists longer than about 5 items need grouping, tabs or another component, not one long divided list.
- **Side-by-side items align.** Align titles, prices, feature lists and buttons across columns, and pin card actions to the bottom.
- **Optical balance.** Bottom padding can be slightly larger than top padding. Nudge icons, play triangles and button text by 1 to 2 px where geometry looks off. Icon-side padding on icon-plus-text buttons is about 2 px less than the text side.

In One: use `layout/margin` (16 mobile, 32 tablet and laptop, 40 desktop), the `space/stack/*` and `space/inline/*` steps, `section` groups on stone, and one black pill per view.

---

## 3. Typography

- **Families.** Use two families at most, plus mono for code and data: one display and one body, or one family in several weights. Pair them on a contrast axis, never two similar faces.
- **Scale.** Use about 5 to 7 steps, each at least about 1.2 apart. Heading sizes go down as the level goes down. Use semantic names (`body/md`, `heading/sm`), not raw sizes.
- **Line height.** Display text 1.0 to 1.2 (about 1.05 to 1.1 for large headings). Body 1.5 to 1.6. Anything that wraps to 3 or more lines gets at least 1.4. Tall scripts and diacritics need looser leading.
- **Tracking.** Negative on large text (down to about -0.02 to -0.04 em, never tighter). About 0 on body. Slightly positive on small labels and caps.
- **Measure.** Long text runs 60 to 75 characters per line (65ch). Body text that wraps is never centred. Centre only short heroes and section titles.
- **Wrapping.** Balance headings, use pretty wrapping on descriptions, and leave long prose alone. Break long strings (emails, URLs) when needed. Labels and badges don't wrap.
- **Numbers.** Use tabular figures wherever numbers change or line up (balances, tables, timers). Never truncate numbers, amounts, dates or anything people compare.
- **Weights.** Below 18 px, use weight 400 or heavier. Weights below 300 are for display text of 28 px or more only.
- **Minimums.** Body text is 16 on mobile (15 at the absolute floor). Captions are at least 12 (11 for a platform caption style). Inputs on mobile web are at least 16 px so iOS doesn't zoom.
- **Hierarchy by weight, size and leading together**, then colour. Hero headlines run 2 to 3 lines at most. Cut words before you add lines or shrink the type.
- **No italic or gradient text on large headings.** Use sentence case for headings and buttons. Don't set long text in all caps.
- **Typographic care.** Use the real ellipsis character and curly quotes, and non-breaking spaces in units and shortcuts ("10 MB"). Loading labels end in an ellipsis ("Saving…").

In One: Geist with Light display headlines, the `display/*`, `heading/*`, `body/*`, `label/*` and `numeric/*` styles, and responsive styles bound to Viewport. Split headlines put the second line in `color/text/tertiary`.

---

## 4. Colour and contrast

- **Contrast (WCAG AA).** Body text needs 4.5:1. Large text (24 px, or 19 px bold) and UI parts or icons need 3:1. Placeholder, helper and disabled-but-readable text also need 4.5:1 where people must read them. Aim for about 7:1 on critical text. Measure the rendered colours, never guess.
- **Never colour alone.** Pair status colour with an icon, a label or a shape.
- **Restraint.** Use a neutral base and one accent with a clear job, applied the same way everywhere. Pick a strategy on purpose:
  - restrained: tinted neutrals with an accent on 10% or less
  - committed: one saturated colour on 30 to 60%
  - full palette: 3 or 4 named roles
  - drenched: the surface is the colour
- **One grey family.** Don't mix warm and cool greys. Neutrals may lean slightly toward the brand hue.
- **Grey text on coloured or tinted surfaces washes out.** Use the darkest text role, or a darker shade of the surface hue. The classic failure is light grey body text on an off-white tint.
- **Text on art and gradients.** Use only the strongest text colour directly on decorative art, and check contrast where the text actually sits, including the brightest glow under it. Put secondary text on a card or a scrim.
- **Dark mode.** Avoid pure black backgrounds and pure white body text. Dark surfaces use tonal elevation. Keep the brand recognisable and the hierarchy the same as in light mode. Test both modes, plus increased contrast and reduced transparency.
- **One theme per page.** Sections don't flip between light and dark, and there is no lone dark band on a light page unless it is a deliberate signature moment.
- **Shadows** imply one light source and can be tinted to the surface hue. Never use pure black at high opacity on light surfaces.
- **Avoid** default purple-to-blue "AI" gradients, neon glows, oversaturated accents and rainbow palettes.

In One: use colour roles only (`color/text/*`, `color/surface/*`, `color/border/*`, `role/*`), never hex. The primary pill follows the Brand theme. On Gradient Blossom only `color/text/primary` sits directly on the pink, and the panel carries Theme Light. Deep tones take white headline text where contrast passes.

---

## 5. Surfaces, radius, depth and icons

- **Concentric radii.** Outer radius = inner radius + padding (8 + 8 = 16). Treat layers as separate when the padding is more than about 24. Use one radius system per product. Cards stay at about 12 to 16 at most (never 32 or more on cards, sections or inputs). Pills are for buttons, chips and tags.
- **Depth.** Use layered, semi-transparent shadows for elevation, not borders faking depth. Borders are for dividers, structure, and selected or focus states. Never combine a 1 px border with a wide, soft shadow on the same element.
- **Image outlines.** Use 1 px at 10% opacity, black in light mode and white in dark mode, inset by 1 px. Never use a tinted grey.
- **Materials (glass, blur).** Use them on the floating control layer only, never decoratively. Use heavier, darker materials for structure and lighter ones for controls. Never stack a light translucent surface on another. A modal gets a dimming scrim and pushes the background back. A non-blocking panel gets no scrim. Text on glass needs higher contrast and slightly heavier weight. Under reduced transparency, glass becomes near-solid.
- **Scroll-edge fades instead of 1 px dividers** where floating UI overlaps content.
- **Icons.** Use one library and one stroke weight per product, at native sizes (16, 20, 24). Stroke follows the text weight next to it: 1.5 beside regular, 2 beside semibold. Size icons at 1 to 1.25 em beside text. Use outlines by default and fill only for the active or selected state. Icons use the current colour, and states come from colour or opacity, not separate assets. Mirror direction icons (arrows, send) in right-to-left layouts, but never logos, checkmarks or media controls. Avoid cliché metaphors such as a rocket for launch or a shield for security.

In One: use `radius/*` (pills for actions), `elevation/0-4`, `glass/regular` and `glass/clear` (floating controls only), and Lucide at a 1.5 stroke bound to `border-width/icon`.

---

## 6. Components and controls

- **Every interactive component ships its states:** default, hover, focus-visible, active or pressed, disabled, loading, and where relevant error, success and selected.
- **Hover, active and focus are more prominent than rest.** Hover applies only on hover-capable devices with a fine pointer. Touch gets press feedback instead.
- **Buttons.** Use one primary per view, then secondary, then tertiary or text. Labels start with a specific verb and fit on one line. Keep primary labels to 1 to 3 words. Never use "OK!" or a bare "Yes" or "No" on consequential actions. Confirmation buttons restate the consequence ("Delete 3 files"). Use one label per intent across the product, never both "Contact us" and "Get in touch". Every button leads somewhere or is visibly disabled with a reason.
- **Disabled controls explain why** when it isn't obvious. Often a guidance state is better than a disabled control.
- **Forms.** Use full-width fields with labels above (a placeholder is not a label). Put errors below, next to their field. Set the right type, input mode, autocomplete and name. Never block paste. A checkbox or radio and its label share one hit target. Validate inline (on blur or as people type), not only on submit. On submit, focus moves to the first error. Keep submit enabled until the request starts, then show progress. Warn before leaving with unsaved changes. Short pairs (postcode and city) may share a row.
- **Choosing a control.**
  - Segmented control: 2 to 5 visible exclusive options.
  - Switch: a binary setting that applies immediately.
  - Radio buttons or a select: choosing from a list.
  - Menu: secondary actions.
  - Sheet: a secondary task.
  - Dialog: a critical decision only.
  - Inline edit, slide-over or expandable section: instead of a modal for simple edits.
- **Destructive actions.** Use undo or a confirmation, never immediate deletion. Prefer an optimistic update with undo over a confirmation dialog when the action is reversible.
- **Feedback.** Success is quiet: confirm the outcome without celebration, and save toasts for transient news. Toasts with an action or an error stay until dismissed. Errors are inline where they happened.
- **Tooltips.** Open after about 800 ms on hover and immediately on focus. Once one tooltip is open, neighbouring ones open instantly.

In One: use Core components and their properties only. The primary pill is black in the default theme, and Danger is for destructive actions.

---

## 7. States (design the whole model)

- **Families to check.**

  | Family | States |
  |---|---|
  | Data | loading, first-time empty, empty after filtering, populated, partial, stale, optimistic, failed, retry |
  | Interaction | hover, focus, pressed, selected, expanded, dragged, in progress, done, rejected |
  | Form | empty, filled, editing, valid, invalid, required missing, autofilled, read-only, submitting, submitted, save failed |
  | Content | short, long, empty text, huge and tiny numbers, null, truncated, translated |
  | System | no permission, not found, offline, timeout, server error, rate limited, maintenance, session expired |
  | Recovery | retry, undo, restore, draft saved, reconnected |

- **Loading.** Use a skeleton when the layout matters, a spinner when only activity matters, and a progress bar when the duration matters. Skeletons match the real layout. Show honest loading, never an endless spinner, and never show a failed load as empty.
- **Empty.** First-time, filtered-to-empty, nothing-yet and no-permission each get their own copy and next step. An empty state says what the area is for, how to fill it, and offers one action. A search empty state names the query and offers a way out.
- **Error.** Say what happened, whether the person can fix it, and what to do next. Be specific: "Activity didn't load. Your balance is safe." with "Try again", not "Something went wrong". If an error keeps recurring, redesign the interaction.
- **Partial data must not look broken.**
- **Transitions.** Define how people move between states: loading to content, editing to saving to saved, failure to retry, empty to first action, filtered-empty to reset. Undefined transitions are where builds drift.
- **Accessibility per state.** Keep focus visible in every state. Announce loading, success and errors politely to screen readers. Check reading order and targets in the empty and partial states too.

In One: use Empty state, Skeleton, Loader, Inline alert and Toast, with error copy from voice.md.

---

## 8. Content and copy

- **Voice.** Use one product voice and one set of terms, in active voice and second person. Keep it plain, without idioms or jokes that don't translate and without gendered phrasing. Match verbs to the device: tap, click or select.
- **Tone follows the stakes.** Warm for success, onboarding and empty states. Neutral for routine actions. Calm and plain for errors and destructive actions. Serious and explicit for data loss and security.
- **Length.** Section headlines are 8 words or fewer, with supporting text of 25 words or fewer. Hero subtext is 20 words or fewer. Quotes run 3 lines at most, with name and role.
- **Real content.** Write believable names, numbers and copy. Never invent statistics, testimonials, logos or customer counts. Use a labelled placeholder ("metric to confirm") instead. No lorem ipsum, no "John Doe" or "Acme", and no round fake figures such as 99.99%.
- **Ban the AI clichés.** Avoid elevate, seamless, unleash, next-gen, game-changer, delve and tapestry. No exclamation marks in success or error messages, and no "Oops".
- **No em dashes or en-dash separators** in visible text. Use one middle dot at most per metadata line. Use sentence case and numerals for counts. Use templated strings with plural rules ("1 member", "3 members"), never concatenated fragments.
- **Links make sense on their own.** No "click here", and no "Learn more" repeated across a page.
- **Honest UI.** Never show "sent" when nothing was sent, or "empty" when the load failed.

In One: follow voice.md, and use invented local names only (Seri Studio and similar). Never use real banks, wallets, telcos or employers.

---

## 9. Motion

- **Decide whether to animate by how often it happens.**

  | Frequency | Examples | Motion |
  |---|---|---|
  | 100 or more times a day | shortcuts, command palette | none |
  | tens of times a day | hover, list navigation | minimal, or none |
  | occasional | modals, drawers, toasts | standard |
  | rare or first-time | onboarding, celebration | room for delight |

  Keyboard-triggered actions never animate.
- **Every animation needs a purpose:** spatial continuity, a state change, an explanation, press feedback, or softening an appearance. Every animated change also has a static cue (colour, icon or label).
- **Easing.** Ease-out for entering and exiting (the default). Ease-in-out for things moving on screen. Linear only for continuous motion such as progress bars and marquees. Never ease-in for UI, and no bounce on UI state.
- **Durations.**

  | Motion | Duration |
  |---|---|
  | press | 100 to 160 ms |
  | hover and colour | 150 ms or less |
  | tooltips | 125 to 200 ms |
  | dropdowns | 150 to 250 ms |
  | modals and drawers | 200 to 300 ms (up to 500 for large sheets) |
  | UI in general | under 300 ms |

  Exits are faster and softer than entrances: a small fixed shift, not the full height.
- **Press feedback** happens on press, not release. Scale to about 0.97 (0.95 to 0.98, never below 0.95) with an ease-out of about 120 to 160 ms. Large controls may shift down 1 px instead.
- **Entrances.** Never animate from scale(0). Start at about 0.95 and opacity 0. Popovers grow from their trigger. Modals stay centred. Enter and exit along the same path.
- **Stagger** only infrequent staged entrances, by 30 to 80 ms per item, keeping the total short, and never block interaction. Don't put the same entrance on every section.
- **Interruptible.** Use transitions or springs for anything rapid or gesture-driven (keyframes restart from zero). Start the next animation from the current on-screen value and carry the gesture's velocity into it. Springs: no bounce by default. Momentum releases may overshoot slightly. A drawer or sheet takes about 0.3 s to respond.
- **Gestures.** Allow about 10 px of movement before committing to a direction. Highlight on touch-down, commit on touch-up, and cancel when the finger drags away. A fast flick dismisses regardless of distance. Rubber-band past the bounds instead of stopping hard. Every gesture has a tap or keyboard alternative.
- **Performance.** Animate only transform and opacity, never `transition: all`. Use will-change only when motion is imminent. Keep blur under 20 px. A crossfade that looks like two objects gets about 2 px of blur.
- **Reduced motion.** Replace movement with an opacity crossfade of about 150 to 200 ms, and keep colour or opacity cues. Turn off parallax, autoplay and loops. Autoplay longer than 5 s needs a pause control. Avoid full-viewport moving backgrounds.
- **Reveal content that is already there.** Never hide content until an animation fires, or it can render blank.
- **Review** at 10% to 50% speed, step through frames, look again the next day, and test gestures on a real device.
- **Serious data stays still.** Charts of money or health don't animate for decoration.

In One: use the `motion/*` tokens (duration, easing per intent). Spinner, Loader, Skeleton, overlays and Agent status already carry motion, and reduced motion is automatic in the One CSS.

---

## 10. Platforms

### Mobile web that should feel like an app

- Gate hover with `(hover: hover) and (pointer: fine)`. Touch gets `:active`. Remove the tap flash, but give every tappable element its own pressed state.
- Use `100dvh` for app shells, drawers and bottom-pinned UI, and `100svh` for heroes. Avoid `100vh` shells.
- Inputs are 16 px or larger. Never disable zoom. Use the right `inputmode` (numeric for codes, decimal for amounts), `email` and `tel` types, no autocapitalise or autocorrect on usernames and codes, and `enterkeyhint` (send, search, done).
- Set `touch-action: manipulation` on tappable elements. Use `overscroll-behavior: contain` on sheets, drawers and inner scrollers, and never block `touchmove`.
- Use `viewport-fit=cover`, with safe-area insets on fixed headers, bottom bars, toasts and sheets (with a 0 fallback).
- Turn off text selection and the long-press callout on controls only, never on content.
- Carousels keep vertical scrolling. Prefer native scroll-snap.
- Use a `theme-color` for light and one for dark that match the top background, plus `color-scheme`.
- Verify on a real, older phone with the keyboard open and in landscape. Emulation doesn't count as verified.

### iOS

- Clarity, deference to content, and depth through layers and motion. Use system patterns before custom ones, and when unsure use the system default.
- Use 44 × 44 pt targets, an 8 pt grid with 16 pt standard margins, and safe areas. Only backgrounds bleed.
- Use the system type styles (Dynamic Type): Large Title 34, Title 28, Title 2 22, Title 3 20, Headline 17 semibold, Body 17, Callout 16, Subheadline 15, Footnote 13, Caption 12, Caption 2 11. Never disable text scaling. Line spacing is about 120 to 145%.
- Use large titles on top-level screens and inline titles on detail screens. A tab bar has 3 to 5 tabs, each a symbol plus a one-word label. Never hide or disable tabs, and never show a tab bar and a toolbar together. Toolbars hold 2 or 3 items.
- Use sheets (medium and large detents) for tasks, and full-screen covers for immersive flows. Alerts only for critical, blocking information. Use confirmation dialogs for contextual choices.
- Use one prominent button per screen. Toggles apply immediately. Use a menu picker by default and a segmented control for 2 to 5 options.
- Show highlight on tap, use haptics only for meaningful moments, and spring back what was dragged.
- Every element has a VoiceOver label, value and hint where needed. Test Increase Contrast and Reduce Transparency.

### Android (Material 3)

- Use colour roles, never hex. Use dynamic colour where supported, with a brand fallback generated from a seed. A foreground uses the matching "on" role. Dark mode uses tonal surfaces, not pure black.
- **Navigation by window size.**

  | Window | Width | 3 to 5 destinations | 5 or more destinations |
  |---|---|---|---|
  | compact | under 600 dp | bottom bar, labels always shown | modal drawer |
  | medium | 600 to 839 dp | rail | modal drawer and rail |
  | expanded | 840 dp or more | rail | permanent drawer |

  Grids: compact 4 columns, 16 margin. Medium 8 columns, 24 margin. Expanded 12 columns, 24 margin. Cap content at about 840 dp, or use list and detail.
- Type is set in sp: display 57, 45, 36; headline 32, 28, 24; title 22, 16, 14; body 16, 14, 12; label 14, 12, 11. Body is never below 12 sp. Test at 200% font scale.
- Use 48 × 48 dp targets. Keep controls out of the system gesture zones (bottom 20 dp, sides 24 dp). Use a ripple on tappable elements. Long press never offers the only path to an action.
- One FAB at most, at the bottom end, preferably extended with a label. A top app bar has 2 or 3 actions plus overflow. A snackbar has one action at most (Undo) and sits above the nav bar. Dialogs are for critical decisions, with confirm as a text button.
- Predictive back follows the gesture. Confirm leaving only when input is unsaved. Ask for permissions in context with a reason, never at launch.

### Desktop and web apps

- Keep state in the URL (filters, tabs, pagination, open panels). Links support modified and middle clicks. Keep keyboard shortcuts for frequent actions and don't animate them. Use a documented z-index scale. Popovers inside scrolling containers use a portal or the native popover.

In One: use the Platform collection (iOS 402, Android 412, Web 390), `platform/touch-target`, the official platform kits for device chrome, Bottom navigation for Mobile and Foldable, a floating rail on Tablet, and a sidebar on Desktop.

---

## 11. Accessibility (minimum bar, every screen)

- **Semantics.** Use native elements: a button for actions, a link with an address for navigation. Never a clickable div. Headings in order, landmarks, and a skip link. Prefer native semantics to ARIA, and remove weak ARIA rather than adding more.
- **Names.** Icon-only buttons get a name. Visible label text is part of the accessible name. Decorative images and icons are hidden from assistive tech, but never while focusable. Meaningful images get alt text.
- **Keyboard.** Everything is operable. Escape closes overlays. Arrow keys move inside composite widgets, and Tab moves between widgets. Focus order follows reading order. Focus moves into a modal and returns to its trigger. Only 0 and -1 as tabindex values.
- **Focus.** Show a visible `:focus-visible` ring of at least 2 px at 3:1 contrast, never animated in. Never remove an outline without a replacement. System colours hold in forced-colours mode.
- **Targets.** At least 24 × 24 px (WCAG 2.5.8). Aim for 44 × 44 on touch (48 dp on Android) and 40 × 40 in dense desktop UI. Extend small targets with padding, and never let targets overlap.
- **Zoom and text size.** Test at 200% zoom and the largest text size, with no clipping and no horizontal scroll. Use rem or em spacing so layouts scale with text.
- **Motion, contrast and transparency preferences are honoured** (sections 4 and 9).
- **Walk each core task as three people.** A first-time user. A hurried returning user, one-thumbed on mobile and keyboard-only on web. Someone at the largest text size with a screen reader.

---

## 12. Responsive and adapting

- **Breakpoints go where the content stops fitting**, not at device presets. Keep the wide layout as long as it fits and collapse late. Prefer container queries for components. Test the smallest and largest sizes first: 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920.
- **No horizontal scroll.** Clip overflow at the root instead of hiding it. Grid tracks use `minmax(0, 1fr)`. Text columns get `min-width: 0`. Display headings may break anywhere when a long word would overflow.
- **Plan for text growth** (translations can be 30 to 40% longer). No fixed text boxes, rows wrap, and critical actions never sit where they could clip.
- **Desktop to mobile (390).**
  - Process: build a new frame beside the original and never edit the original. Height grows with content and is never cropped. Keep all the copy, flag headings that wrap to 4 or more lines, and report every removal, crop or reorder.
  - Layout: stack columns in reading order. Use 16 to 20 margins (350 content). Cut section padding by about 40 to 50% (120 becomes 64, 96 becomes 56). Leave 16 to 24 between stacked items.
  - Type: 64 to 72 becomes 36 to 40. 48 to 56 becomes 30 to 32. 32 to 40 becomes 24 to 28. 24 becomes 20. Body stays 16. Left-align long text.
  - Primary CTA: full width, 48 to 56 tall, with stacked CTAs (primary on top) 12 apart.
  - Navigation: a 64 top bar with a menu frame. For an app-like product with 3 to 5 destinations, use a bottom tab bar instead.
  - Tables: cards for 6 simple columns or fewer, or horizontal scroll with a pinned first column.
  - Patterns: FAQs become accordions with the first open. Pricing puts the recommended plan first, with its own feature list. A sticky sidebar CTA becomes a full-width bottom bar above the safe area.
  - Use the library's mobile variants before detaching anything.

In One: use the Viewport modes (Mobile 390, Tablet 834, Laptop 1280, Desktop 1440, Foldable 669), set components to fill their container, and use the responsive type styles.

---

## 13. Stress test with worst-case data

Feed realistic worst cases at the data boundary (fixture, props or API), never by editing the markup. Spread the failures across the first visible rows.

- **Map every rendered value:** source, type, limit, optional or not. Include counts, relative times, badges, data-driven button labels, tooltips, avatars and list length. Flag mismatches between front-end and back-end limits.
- **Cases to try:**
  - long names and suffixes
  - unbreakable emails and URLs
  - one-letter names, emoji and non-Latin scripts
  - missing optional fields
  - huge counts and extreme numbers
  - zero items and exactly one item
  - 1,000 or more rows
  - long translated labels
  - missing or broken avatars
  - tall scripts (Thai, Vietnamese)
  - text containing markup symbols
- **Test conditions:** the real container width, 320, the widest layout, 200% zoom, dark mode and right-to-left.
- **Fix patterns.**
  - Fixed-size avatars and icons don't shrink.
  - Text columns shrink. The trailing action stays.
  - Badges don't wrap: decide what gives way instead.
  - Top-align rows once text wraps.
  - Derive initials from first and last word, with a fallback icon.
  - Omit the line for a missing field instead of showing a dash.
  - Use plural rules, locale formatting and null guards (no NaN or undefined).
  - Truncated text can always be read in full somewhere.
  - Virtualise or paginate long lists.
  - Escape user text once and never inject it as HTML.
- **Truncation policy.**
  - Wrap identifying text (names, titles). Two lines are fine. Four means the column is too narrow.
  - Truncate secondary metadata at the end.
  - Middle-truncate file names, emails, paths and hashes.
  - Clamp card previews.
  - Never truncate numbers.
- **Report:** what broke (worst first, with the value and the fix), decisions for the person, and what held up. Severity: Broken (unreadable, unreachable or wrong), Ugly (readable but visibly wrong) or Fragile (one realistic change from breaking).

---

## 14. Remove the generic look (AI tells and anti-patterns)

**Task blockers rank first:**
- frequently used controls moved or buried
- popups or promos blocking the task
- untrue content (a failed load shown as empty, invented stats)
- layout shift and slow lists
- missing loading, empty, error and offline states

**Mobile website-isms:**
- a hamburger menu when there are 3 to 5 destinations
- a marketing hero inside an app
- hover-dependent UI
- centred modals where a sheet belongs
- hand-built back buttons

**Web anti-patterns:**
- clickable divs
- no focus ring
- back navigation that loses state
- zoom disabled

**Generic styling:**
- purple gradients with sparkle icons
- white cards with thin grey borders everywhere
- one blue accent on everything
- a tinted-square icon on every row
- tracked uppercase eyebrows above every section
- coloured dots beside labels
- numbered section markers that aren't a real sequence
- the "big number, small label, three stats, gradient" hero
- endless identical icon, heading, text card grids
- gradient text
- coloured edge bars wider than 1 px down the side of cards or alerts
- decorative glass
- sketchy hand-drawn illustrations and paper-grain filters
- fake browser, phone or code chrome built from divs
- pills over photos
- stat chips in the first viewport

**Redesign in place, highest impact and lowest risk first:**
1. Type.
2. Palette cleanup.
3. Hover and active states.
4. Layout and spacing.
5. Replacing generic components.
6. Loading, empty and error states.
7. Type scale polish.

Keep the stack, routes, IA, copy intent and brand. Keep changes small and test after each one. Don't change a healthy screen just to make it different: say it's healthy.

**The slop test.** Would someone say "AI made that" without doubt? Could the theme and palette be guessed from the product category alone? If so, push further. After a redesign, ask a fresh pair of eyes, given only the after screens and a one-line product description: "Could this belong to another product?"

---

## 15. Review and critique

1. **Scope.** Review the named screens. Without a list, review the first-run path and the main returning screen, with 1 or 2 core tasks. Narrow huge scopes to the highest-traffic complete flow and say where the boundary is.
2. **Domains, in order:** accessibility, layout, writing, typography, polish. Report each root cause once, under its owning domain, listing every location.
3. **Evidence.** Measure what you can: contrast, line height, measure, targets, durations. Code findings cite file and line. Visual claims need a render. Otherwise mark them "not verified". Reviews are read-only unless fixes are requested.
4. **Severity.**

   | Severity | Meaning |
   |---|---|
   | HIGH | blocks a task, misleads, hides content or controls, risks data loss, fails AA, or is systemic |
   | MEDIUM | meaningfully hurts comprehension, efficiency, consistency or adaptability |
   | LOW | isolated polish |

5. **Modes.** Quick covers the primary path, HIGH and MEDIUM only, 5 findings at most. Full covers the whole scope including LOW, 15 at most.
6. **Format.** Use a table with columns #, severity, domain, location, before, after, why. Give each fix as a specific value ("raise to 16 px, `body/md`"), never a vague direction. Add a coverage line per domain (findings, clear, or not reviewed and why), "considered but rejected" (1 to 5 items), 2 to 4 strengths, and the single highest-leverage change to make first.
7. **Verdict:** Block (any HIGH remains), Needs changes (only MEDIUM or LOW remain) or Approve (nothing actionable remains, and the coverage you claimed was verified).
8. **Applying fixes.** Apply only safe, clear fixes automatically: contrast, spacing, focus, reduced motion, semantics, alt text. Leave subjective or structural changes as recommendations. Re-verify after editing.
9. **Pinned notes in Figma.** Put review cards on a separate "Review" layer beside the frame, never over it, and leave the frame unedited. Each card has a severity pill (dark text on orange or yellow so the pill passes 4.5:1), a title and a short body. Delete the old review layer before re-running.
10. **Human critique sessions.**
    - Timing: the presenter takes 5 to 10 minutes (problem, user, constraints, the feedback wanted). Clarifying questions take about 5. The feedback round takes 15 to 20. Discussion and owners take about 10.
    - Formats: "I like, I wish, what if", or "observation, impact, suggestion".
    - Match the stage: early work gets direction and framing, mid-fidelity gets IA and flows, high fidelity gets consistency, accessibility, content and edge cases.
    - When receiving feedback, listen, note, clarify and follow up, and watch for recurring patterns.

---

## 16. Handoff spec

Cover these:

- the overview: what it is, and the user's context
- layout: grid, breakpoints and responsive behaviour
- visual specifics, by token name, not raw value
- a token table: token, value and where it is used
- components with their variants, props and special behaviour
- every interaction state: tap or click, hover, active, disabled, loading, error, empty
- gestures
- motion: trigger, animation, duration and easing
- content rules: character limits, truncation, and empty, loading and error copy
- edge cases: minimum and maximum content, long translations, slow network, missing data
- accessibility: focus order, labels and roles, keyboard, announcements
- the rationale behind the decisions, so engineers can make judgment calls

Incomplete state coverage blocks handoff.

---

## 17. Validate before you polish

- **Fidelity ladder.** Sketch or wireframe to explore (layout only, no colour). Use a mid-fidelity mock for alignment, and a high-fidelity mock or prototype for testing and handoff. Use a static mock when it answers the question, and build a code prototype only for complex interaction or high-risk assumptions.
- **Rank assumptions** by risk and reversibility, then test the riskiest with 3 to 5 people (5 to 7 for a sprint), never only teammates. Measure task completion, time on task, errors and satisfaction. An example bar: 80% or more completion, no critical issues, and SUS above 70. Report the top three friction points with quotes.
- **Define success metrics with product before building.** After launch, compare the results to the hypothesis. Success means behaviour changed, not that files were delivered.
- **Workshops.**
  - Basics: a 2 to 3 sentence goal, 5 to 8 people, concrete outputs, 20 to 30% buffer, breaks every 60 to 90 minutes, and a recap within 24 hours.
  - Activities: problem framing (notes, then clusters, then one statement, then 5 whys, then an impact and effort vote), Crazy 8s, silent brainstorming, journey mapping (persona, phases, touchpoints, emotion, pain points, opportunities).

---

## 18. Learn from corrections

When the person corrects your design (explicitly, by editing it themselves, by nudging repeatedly, or by reverting), turn the correction into a rule:

- Keep it only if a fresh agent working on a different component would make the same mistake.
- Generalise it to the class level: "raised surfaces use the shadow token, not a border", not just "this card".
- State it strictly, with the value or token and always or never, plus a "Why" in the person's own words. Mark your guesses as inferred and ask.
- Prefer a check that runs (a lint rule, a token restriction or a test) over a sentence.
- Propose rules, and write only the ones that are approved. If a rule already exists, make it stricter instead of duplicating it. If two rules contradict each other, show both and let the person decide.

---

## 19. Self-check before showing anything

- [ ] The design read is stated: audience, the one primary action, platform, tone.
- [ ] Only system components and tokens are used, with no hard-coded values and no look-alikes.
- [ ] One focal point, one primary action, grouping by space, between-group gaps at least twice the within-group gaps.
- [ ] The type scale and measure hold. No headline wraps to 4 or more lines. Numbers are tabular.
- [ ] Contrast is measured: 4.5 for body, 3 for large text and UI, and checked on art or glow where text sits.
- [ ] Every interactive element has its states, and the screen has loading, empty, error and partial states with transitions.
- [ ] Copy is specific, honest and real, with no clichés, em dashes or fake numbers.
- [ ] Motion has a purpose, is under 300 ms, eases out, and has a reduced-motion version.
- [ ] Targets, focus, keyboard, screen-reader names, 200% zoom and the largest text all pass.
- [ ] No horizontal scroll at 320 to 1920. Long text and worst-case data hold.
- [ ] It doesn't read as AI-made. It looks like this product, not a template.
- [ ] Score each criterion from 1 to 5: Purpose, Hierarchy, Execution, Specificity, Restraint, Accessibility. Revise anything under 4 before showing.
- [ ] You can say what you did not check, and why.

Close with: what was made, the decisions with their reasons, any system changes and the screens they affect, what the self-check fixed, and open questions.

---

## Appendix A: optional styles (only when the person asks for one by name)

**Industrial or brutalist.**
- One mode per product: light print or dark telemetry, never both in one interface.
- Grid-anchored layout with visible 1 to 2 px rules and zero radius.
- Heavy grotesque display type in caps: tight tracking (-0.03 to -0.06 em) and leading of 0.85 to 0.95.
- Small mono metadata (10 to 14 px, +0.05 to 0.1 em, caps).
- Off-white paper or near-black (not pure) backgrounds, with one signal-red accent.
- No gradients, soft shadows or translucency.
- Optional texture: halftone, scanlines and grain, kept subtle and readable.
- Contrast and accessibility rules still apply in full.

**Editorial minimal.**
- Lots of whitespace and serif display headings over a quiet sans, with body text in off-black on an off-white canvas.
- 1 px hairlines at about 6% black and almost invisible shadows (under 5% opacity).
- Small radii (4 to 6 on buttons, up to 12 on cards).
- Pastel tag pairs with dark text.
- Entrances rise about 12 px over about 600 ms with a strong ease-out, with an 80 ms stagger.

**Expressive marketing pages.**
- Bolder layout variance (asymmetry, overlap, bento grids with no empty cells and 3 to 5 cards).
- One orchestrated entrance or scroll moment instead of many small effects.
- Every clickable card responds to hover.
- One marquee at most.
- Performance stays within LCP 2.5 s, INP 200 ms and CLS 0.1.

## Appendix B: what was compiled

There were 40 skills in one public directory's UI design category: 6 on polish and craft, 6 on taste and removing the generic look, 6 on platforms (iOS, Android, mobile web), 4 on review and critique, 4 on states, stress tests, adapting and handoff, 4 on process (options, wireframes, workshops, AI-native practice), 3 on named styles, 6 on design-tool and agent workflows, and 1 on learning from corrections.

Agent-tool installers and service-specific APIs were reduced to their transferable rules: verify end to end with one labelled test item, show renders after every change, use the real structure and tokens of a design when implementing it, and pass the person's intent through without inventing content.

Where sources disagreed (press scale 0.95 to 0.98, title or sentence case, serif or sans defaults, hero line limits), this playbook picks one value or defers to the design system.
