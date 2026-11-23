# Figma Make kit test (v1.5, 23 Nov 2026)

How the One kit behaves in a fresh Figma Make file, using the same prompt each time:

> Build a home screen for a personal finance app that shows the total balance across a few linked accounts, quick actions, and recent activity.

## Test 1: kit as first published (failed)

| Check | Result |
|---|---|
| Asks before building (Guidelines "confirm first") | **Fail.** Make read the kit and started building right away. |
| Invented sample names | **Fail.** It used real bank names for the linked accounts. |
| Look (light, Geist, one black pill, tokens only) | Pass. |
| Device chrome | Partial: it had an iOS status bar but no home indicator. |

**Fix** (`scripts/build_make_kit.py`, `make-kit/guidelines/setup.md`, `make-kit/guidelines/Guidelines.md`):
- **Rule 1 (ask before you build)** and **Rule 2 (invented names only)** now come first in the kit Guidelines, the package Guidelines and `setup.md`. These are the three files Make reads before anything else.
- The "Do not" list now bans real brand names.

## Test 2: after the fix (passed)

1. Make stopped and asked the six checklist questions, each with a default: platform, chrome, business, states, gaps and modes. It wrote no code until they were answered.
2. Answers given: iPhone 402; Apple chrome with glass; personal-finance sample data; all states; compose gaps from One; light, comfortable, standard motion.
3. The result followed the One look:
   - Geist Light split headline: "Your money. *All in one place.*"
   - One black pill primary (Send) and a stone balance tile.
   - iOS status bar, glass tab bar and home indicator.
   - Only invented names: Rimba Savings, Kedai Pagi, Paya Grocer, Seri Bank, Kota Bank, Lima Digital.
4. States you can trigger: empty (Pending filter), error ("Activity didn't load. Your balance is safe.", with Try again), loading skeleton and a success toast.
5. A follow-up turned Send into a clickable journey: contact, amount keypad, review, success, then Done back to Home with a toast.

**Issues found in the generated code** (not in the kit):
- The toast was off-centre because its enter animation's `transform` overrode `translateX(-50%)`.
- The success sheet covered the status bar.
- The home indicator was pinned to the window, not to the phone frame.

Make fixed the toast and the status bar on request. The home indicator still drew below the phone because the generated frame was a hand-rolled container (see Test 3). The fix belongs in the kit, so the stylesheet now ships device-frame helpers (`.one-device`, `.one-device-status`, `.one-device-screen`, `.one-device-tabbar`, `.one-device-home`, `.one-device-scrim`, `.one-device-sheet`, `.one-device-toast`). The Guidelines tell Make to use them. The "Before you finish" checklist now has three more items:
- 8: every button leads somewhere.
- 9: toasts, sheets and the home indicator stay inside the device frame.
- 10: sample names are invented.

## Test 3: device helpers in Make (passed after one kit fix)

1. Make replaced its hand-built phone with `.one-device-stage` and `.one-device` (`data-device="iphone"`). The frame keeps the 402 × 874 ratio and fits the preview, and the home indicator, tab bar and status bar sit inside it (measured: frame 369 × 802; tab bar ends 16 px above the frame bottom; home indicator 13 px from the bottom).
2. **Kit bug found:** the helpers used hard-coded layers (3 to 6) while the token scale has `--z-sticky: 200`. Make followed the tokens on its tab bar, so the tab bar drew above the Send money sheet and hid the sheet's Continue button.
3. **Fix:** the helpers now take their layers from the tokens: bars `--z-sticky`, scrim `--z-overlay`, sheet `--z-modal`, toast `--z-toast`, home indicator one above. They also gain `.one-device-scrim`. The Guidelines say a bar never sits above a sheet. The kit was republished, the test file accepted the update, and Make was asked to adopt it.
4. Re-test, all passing:
   - The sheet and scrim cover the tab bar on every step.
   - The step's primary button sits above the home indicator area: Continue, Continue, Send RM 50.00, Done.
   - Done returns Home, and the confirmation toast is centred in the phone above the tab bar.
   - Computed layers: bars 200, home indicator 501.

The test file stays available as a clickable journey: Home → Send → contact → amount → review → success → Done → toast.

## Known limits

- The kit ships CSS, tokens and guidelines, not runtime React components. Make composes local primitives from the documented recipes.
- The Figma Make agent decides how strictly it follows written rules. Rule 1 is enforced only by the guidelines.
- Make used AI credits for each follow-up; the test file showed a low-credits notice by the end of Test 3.
