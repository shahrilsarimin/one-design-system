# Patterns

## Page recipes (compose these from the Sections components)
- **Marketing / landing page** (ElevenLabs): Floating capsule nav or Top navigation → Hero split (split headline, Primary + Secondary, live product visual on a Gradient (Lilac) panel) → Logo strip → Stone showcase (interactive demo) → Feature grid (3 Feature cards) → Hero statement band (black, centred) → Stats band → Testimonial wall → Pricing section → FAQ section → CTA band → Footer (link columns and legal row; logo mark only, no wordmark). Sections 48 (mobile) → 120 (desktop) apart; reveal with `.one-reveal`.
- **Booking dashboard** (Mudah AI): Sidebar (counts, agent status card) → header (title + count, Day/Week/Month segmented, New booking) → 4 Stat tiles (Today, Upcoming, Reminders sent, No-shows) → Calendar week or Booking slot grid → right rail: Agent status (handoff first), waitlist and activity. Mobile: Large Top app bar → filter chips → Agent status → today’s List items → Tab bar + FAB.
- **App dashboard** (any SaaS): Dashboard shell → Stat tiles → Line chart + Donut → Data table → Drawer for details.
- **Business home** (Revolut layout): Top app bar → Revenue hero (+ 4 Quick actions: New booking, Remind, Deposit, More) → Section header → List items (next bookings) → Payment rows (deposits and refunds) → Tab bar.
- **Checkout**: summary first on mobile, method radio cards (card, online banking, e-wallet), total on the button, security caption.
- **Auth**: email-first, SSO or passkey on top, OTP input for codes; a Gradient (Ember) panel with a testimonial on desktop.
- **Onboarding**: Stepper (wizard), one question per step, option cards with icons, Back (ghost) + Continue (primary).
- **Settings**: underline Tabs → side-by-side Form sections → toggle groups (List item Toggle) → danger zone last.
- **AI agent / chat**: Chat messages (customer stone, business black, AI white with ring and an "AI receptionist" badge) → Prompt composer docked at the bottom → Agent status with Take over.

## Flows (every flow has all states)
- **Book**: choose service → Time picker (available times) → details (Form section) → Checkout deposit → Status timeline (Booked → Reminder sent → Checked in → Completed).
- **Order** (retail / F&B): browse Product cards → cart (Stepper per line) → Checkout → tracking Status timeline.
- **Connect an integration**: Provider rows → consent (Consent rows with purpose) → syncing (Sync badge) → connected.
- **Handoff from AI to human**: Agent status "Needs you" → open conversation → Take over → resolve → hand back.
- **Errors**: Inline validation for fields, Alert for page problems, Banner for system problems, Error state for failed screens, Toast for transient failures with Retry.

## Building a component that does not exist
Make may need something not in `components.md` (e.g. a loyalty card, a prescription list, a delivery tracker, a dosage schedule). Build it so it looks like it shipped with One:
1. **Start from the nearest component** and nest real ones inside (a delivery tracker = Card + Status timeline + Avatar + Button; a loyalty card = Card Stone + numeric/xl + Progress bar).
2. **Shape**: pill for anything pressed, 12 radius for anything typed into, 16 for containers, 20–24 for hero panels, 4 for badges.
3. **Surface**: on app screens (stone page) a white `--color-surface-raised` card with `--elevation-1` ring; on marketing pages (white page) a stone `--color-surface-sunken` tile with no border. Never a coloured background.
4. **Type**: titles Geist Light or `.heading-sm`; content `.body-md`; labels `.label-md`; numbers `.numeric-*` tabular.
5. **Spacing**: 8 inside a decision, 24 between decisions, `--card-padding` inside cards.
6. **Colour**: ink first; one accent (electric) only for live state (focus is an ink ring, never blue); feedback colours only with icon + words.
7. **Icons**: Lucide 1.5, 16/20/24, icon tokens.
8. **States**: default, hover (150 ms), pressed, focus ring, disabled, loading (Skeleton), empty, error.
9. **Responsive**: works at 390 (stack, full-width actions) and 1280 (columns).
10. **Accessible**: correct role and accessible name, full keyboard path with a visible focus ring, touch target `--platform-touch-target`: 44 (iOS) / 48 (Android) / 40 (web, pointer), contrast from tokens only (never text/tertiary for text a user must read).
11. Name it like the others (`Category / Name`), describe purpose, anatomy and do/don’t in a comment, and add `// DS gap: <name>` so it can be added to the library.

## Industry frameworks
Every industry maps to one of the frameworks listed at the end of `components.md` (Booking and appointment services, Commerce and retail, Food and beverage, Finance, Health, Education, SaaS and B2B, Media creators and AI, Travel and hospitality, Property, Mobility and logistics, Public and social, Industry and energy). Pick the framework, follow its flow, and use its screens. Example: "physiotherapy clinic" → Booking framework → Booking dashboard + Time picker + Checkout deposit + reminders; "kopitiam" → Food and beverage → menu Product cards + order Stepper + pickup Status timeline; "tuition centre" → Education → schedule Calendar + enrolment Form sections + fee Checkout.
