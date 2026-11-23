

---

## One setup (after the steps above)
- The package stylesheet (`import "@make-kits/one-ds/style.css"` in Make files) is the One CSS: light theme on `:root`, `[data-theme="dark"]`, `[data-theme="high-contrast"]`, iOS platform values on `:root` with `[data-platform="android"]` and `[data-platform="web"]` overrides, `[data-text-size="large"]`, `[data-motion="expressive" | "reduced"]`, `[data-density="compact"]` (40 px fields, 32 px buttons), viewport media queries at 640 / 1024 / 1440, px units, type classes (`.display-xl`, `.display-lg`, `.display`, `.headline-lg`, `.heading-sm`, `.body-md`, `.label-md`, `.numeric-xl` …) and motion classes (`.one-reveal`, `.one-marquee`, `.one-orbit`, `.one-pulse`, `.one-skeleton`).
- Use `--color-*`, `--space-*`, `--radius-*`, `--elevation-*`, `--motion-*`, `--layout-*`, `--button-*`, `--field-*`, `--search-*`, `--card-*`, `--chip-*`, `--badge-*`, `--nav-*`, `--sidebar-*`, `--table-*`, `--tabbar-*`, `--platform-*`. Never hardcode a value.
- Icons: `lucide-react`, `strokeWidth={1.5}`, sizes 16 / 20 / 24, colour from `--color-icon-*`.
- Phone mockups: use `.one-device-stage` and `.one-device` (402 × 874, radius 55, 62 px status bar, 34 px home indicator, 20 px side margins) with `.one-device-status`, `.one-device-screen`, `.one-device-tabbar`, `.one-device-home`, `.one-device-scrim`, `.one-device-sheet` and `.one-device-toast` inside, so chrome and overlays never escape the frame.
- Verify before finishing: run the 10-item "Before you finish" checklist in `Guidelines.md` (one black pill, split Geist Light headline, tokens only, Lucide, 8 / 24 spacing, every state, 390 and 1280, every button leads somewhere, chrome and overlays inside the device frame, invented names).
- Radius: One defines `--radius-sm` to `--radius-2xl` with its own values, and the shadcn bridge sets `--radius: 12px`, so Tailwind's `rounded-xl` and `rounded-2xl` may not give 12 and 16. Use the token directly: `rounded-[var(--field-radius)]` for inputs, `rounded-[var(--card-radius)]` for cards, `rounded-full` for pills.

