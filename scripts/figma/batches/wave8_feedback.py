import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = 'import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";\nimport { useDismiss, useModal } from "./_internal";\n'
FB = 'const fb = (t: string) => ({ background: `var(--color-feedback-${t}-surface)`, color: `var(--color-feedback-${t}-text)`, borderColor: `var(--color-feedback-${t}-border)` });\n'

gen("Banner", r'''<div role={tone === "error" || tone === "warning" ? "alert" : "status"} style={{ ...fb(tone ?? "info"), ...row, padding: "12px var(--layout-margin)", borderBottom: "1px solid", flexWrap: "wrap" }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? (tone === "success" ? "✓" : tone === "info" ? "i" : "!")}</span>}
      <span className="body-sm" style={{ flex: 1, minWidth: 200 }}>{message}</span>
      {showAction && <a href="#" className="label-sm" style={{ color: "inherit" }}>{actionLabel}</a>}
    </div>''', "a page-wide message about the system or account, above the content; errors and warnings interrupt, info waits politely.",
 {"message": '"Payouts are paused until you confirm your bank account."', "actionLabel": '"Confirm account"'}, "  message?: string;\n  actionLabel?: string;", P, pre="  " + FB)

gen("Inline validation", r'''<span role={state === "error" ? "alert" : "status"} aria-live="polite" className="body-xs" style={{ ...row, gap: 4, color: state === "error" ? "var(--color-feedback-error-text)" : state === "valid" ? "var(--color-feedback-success-text)" : "var(--color-text-secondary)" }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? (state === "checking" ? <span className="one-spinner" style={{ width: 12, height: 12 }} /> : state === "valid" ? "✓" : state === "error" ? "!" : "i")}</span>}
      {state === "hint" ? "Lowercase letters and numbers only" : state === "checking" ? "Checking availability…" : state === "valid" ? "seri-studio is available" : "That link is taken. Try seri-studio-kl."}
    </span>''', "the message under a field as people type: hint, checking, valid or error, announced politely and fixed with a suggestion.", {}, "", P)

gen("Progress ring", r'''<div role="progressbar" aria-label={label} aria-valuenow={n} aria-valuemin={0} aria-valuemax={100} style={{ position: "relative", width: 64, height: 64 }}>
      <svg width={64} height={64} viewBox="0 0 64 64" aria-hidden><circle cx={32} cy={32} r={28} fill="none" stroke="var(--color-surface-sunken)" strokeWidth={6} />
        <circle cx={32} cy={32} r={28} fill="none" stroke="var(--color-text-primary)" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${(n / 100) * 175.9} 175.9`} transform="rotate(-90 32 32)" /></svg>
      {showValue && <span aria-hidden className="label-sm" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{n}%</span>}
    </div>''', "progress toward a known total in a small space (role progressbar with a value); use a bar when there is room.",
 {"label": '"Profile complete"'}, "  label?: string;", P, pre='  const n = Number(value ?? "50");\n')

gen("Spinner", r'''<span role="status" aria-label={label} style={{ display: "inline-grid", placeItems: "center" }}>
      <span aria-hidden className="one-spinner" style={{ width: px, height: px, borderWidth: px > 24 ? 3 : 2, borderStyle: "solid", borderColor: showTrack ? "var(--color-surface-sunken)" : "transparent", borderTopColor: "var(--color-text-primary)", borderRadius: "50%" }} />
    </span>''', "activity of unknown length, named for screen readers; switch to a skeleton when the layout matters.",
 {"label": '"Loading"'}, "  label?: string;", P, pre='  const px = { "extra-small": 12, small: 16, medium: 24, large: 32, "extra-large": 48 }[size ?? "medium"];\n')

gen("Loader", r'''<div role="status" aria-live="polite" style={{ display: "grid", justifyItems: "center", gap: 8, padding: type === "page" ? "var(--space-layout-md)" : 8 }}>
      {type === "dots" && <span aria-hidden style={{ ...row, gap: 4 }}>{[0, 1, 2].map((i) => <span key={i} className="one-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-text-primary)", animationDelay: `${i * 150}ms` }} />)}</span>}
      {type === "bar" && <span aria-hidden style={{ width: 160, height: 4, borderRadius: 2, background: "var(--color-surface-sunken)", overflow: "hidden" }}><span className="one-pulse" style={{ display: "block", width: "40%", height: "100%", background: "var(--color-text-primary)" }} /></span>}
      {(type === "page" || type === "inline" || type === "pull-to-refresh") && <span aria-hidden className="one-spinner" style={{ width: type === "page" ? 32 : 16, height: type === "page" ? 32 : 16 }} />}
      <span className={type === "inline" ? "body-sm" : "body-md"} style={muted}>{label}</span>
    </div>''', "a labelled loading indicator for dots, bar, pull to refresh, page or inline use; the label says what is loading.",
 {"label": '"Loading bookings…"'}, "", P)

gen("Loading screen", r'''<div role="status" aria-busy="true" aria-label="Loading bookings" style={{ maxWidth: platform === "web-desktop" ? 960 : platform === "tablet" ? 720 : 390, padding: 16, ...stack("12px") }}>
      <span className="one-sr-only">Loading bookings…</span>
      {[0, 1, 2, 3].map((i) => layout === "dashboard" && i === 0 ? <div key={i} aria-hidden className="one-skeleton" style={{ height: 120, borderRadius: 16 }} />
        : <div key={i} aria-hidden style={{ ...row }}><span className="one-skeleton" style={{ width: 40, height: 40, borderRadius: "50%" }} /><span style={{ flex: 1, ...stack("6px") }}><span className="one-skeleton" style={{ height: 12, width: "60%", borderRadius: 4 }} /><span className="one-skeleton" style={{ height: 10, width: "40%", borderRadius: 4 }} /></span></div>)}
    </div>''', "a whole screen while its data loads: skeletons in the real layout, announced once, never an endless spinner.", {}, "", P)

gen("Menu", r'''<div style={{ position: "relative", width: "fit-content" }} ref={ref}>
      <button type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-md" style={pill()}>Booking options</button>
      {open && <ul id={id} role="menu" aria-label="Booking options" onKeyDown={(e) => { const it = [...e.currentTarget.querySelectorAll<HTMLElement>("[role=menuitem]")]; const i = it.indexOf(document.activeElement as HTMLElement); if (e.key === "ArrowDown") { e.preventDefault(); it[(i + 1) % it.length]?.focus(); } if (e.key === "ArrowUp") { e.preventDefault(); it[(i - 1 + it.length) % it.length]?.focus(); } }}
        style={{ position: "absolute", top: "100%", left: 0, marginTop: 6, minWidth: 200, listStyle: "none", padding: 6, ...card, boxShadow: "var(--elevation-3)", zIndex: "var(--z-dropdown)" as unknown as number }}>
        {items ?? ["Reschedule", "Send reminder", "Cancel booking"].map((t, i) => <li key={t} role="none"><button type="button" role="menuitem" tabIndex={i === 0 ? 0 : -1} onClick={() => setOpen(false)} className={type === "compact" ? "body-sm" : "body-md"} style={{ ...btnReset, width: "100%", textAlign: "left", minHeight: type === "compact" ? 32 : 44, padding: "0 12px", borderRadius: 8, color: i === 2 ? "var(--color-feedback-error-text)" : undefined }}>{t}</button></li>)}
      </ul>}
    </div>''', "a list of actions from a button (role menu, arrow keys move, Escape closes); destructive items go last.",
 {}, "", P, pre='  const id = React.useId(); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);\n')

gen("Cookie consent", r'''<section role="region" aria-labelledby={id} style={{ ...card, boxShadow: "var(--elevation-3)", ...(type === "bar" ? { ...row, flexWrap: "wrap", borderRadius: 0 } : { ...stack("var(--space-stack-sm)"), maxWidth: 380 }) }}>
      <div style={{ flex: 1, minWidth: 240 }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{title}</h2><p className="body-sm" style={{ margin: "4px 0 0", ...muted }}>We use cookies to keep you signed in. Analytics only with your OK. <a href="#" style={{ color: "inherit" }}>{settingsLink}</a></p></div>
      {showActions && <div style={{ ...row, flexWrap: "wrap" }}><button type="button" className="label-md" style={pill()}>{secondaryAction}</button><button type="button" className="label-md" style={pill()}>Accept all</button></div>}
    </section>''', "asks before non-essential cookies; Reject is as easy to find as Accept, and settings are one link away.",
 {"title": '"Cookies on Seri Studio"', "secondaryAction": '"Reject non-essential"', "settingsLink": '"Cookie settings"'}, "", P, pre='  const id = React.useId();\n')

gen("Status timeline", r'''<ol aria-label="Payout status" style={{ listStyle: "none", margin: 0, padding: 0, ...stack("0px") }}>
      {steps ?? labels.map((l, i) => { const st = i < cur ? "done" : i === cur ? (progress === "failed" ? "failed" : progress === "done" ? "done" : "current") : "upcoming"; return <li key={l} aria-current={st === "current" ? "step" : undefined} style={{ display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", gap: 12, paddingBottom: 16 }}>
        <span aria-hidden style={{ width: 20, height: 20, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 12, background: st === "done" ? "var(--color-text-primary)" : st === "failed" ? "var(--color-feedback-error-icon)" : "var(--color-surface-sunken)", color: st === "done" || st === "failed" ? "var(--color-text-inverse)" : undefined }}>{showIcon ? (st === "done" ? "✓" : st === "failed" ? "!" : "") : ""}</span>
        <span><span className="label-md">{i === cur ? stepTitle : l}</span><span className="one-sr-only">, {st}</span><br /><span className="body-xs" style={muted}>{st === "failed" ? "Bank rejected the transfer. Check your account details." : st === "upcoming" ? "Next" : "2 Dec, 10:31"}</span></span></li>; })}
    </ol>''', "where a multi-step process is now, with each step's state in words; failures say what to do.",
 {"stepTitle": '"Sending to your bank"'}, "", P, pre='  const labels = ["Payout requested", "Sending to your bank", "Received"]; const cur = progress === "done" ? 3 : 1;\n')

gen("Agent status", r'''<div role="status" style={{ ...row, ...card, padding: "10px 14px", width: "fit-content" }}>
      <span aria-hidden style={{ width: 10, height: 10, borderRadius: "50%", background: state === "online" ? "var(--color-feedback-success-icon)" : state === "needs-you" ? "var(--color-feedback-warning-icon)" : state === "busy" ? "var(--color-feedback-info-icon)" : "var(--color-border-default)" }} />
      <span><span className="label-md">AI receptionist · {status}</span>{showMeta && <><br /><span className="body-xs" style={muted}>{state === "needs-you" ? "2 chats waiting for your reply" : state === "paused" ? "Paused by you at 18:00" : "Answered 14 chats today"}</span></>}</span>
    </div>''', "what the AI agent is doing right now, in words; Needs you is the only state that asks for attention.",
 {"status": '"Online"'}, "", P)

gen("Coachmark", r'''<div role="dialog" aria-labelledby={`${id}-t`} aria-describedby={`${id}-b`} style={{ position: "relative", width: 300, padding: 16, borderRadius: 16, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", ...stack("8px"), marginTop: placement === "below" ? 10 : 0, marginBottom: placement === "above" ? 10 : 0 }}>
      <span aria-hidden style={{ position: "absolute", left: 24, [placement === "below" ? "top" : "bottom"]: -6, width: 12, height: 12, background: "inherit", transform: "rotate(45deg)" }} />
      <h2 id={`${id}-t`} className="label-lg" style={{ margin: 0 }}>{title}</h2><p id={`${id}-b`} className="body-sm" style={{ margin: 0, opacity: 0.85 }}>{body}</p>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-xs" style={{ opacity: 0.7 }}>{step === "first" ? "1 of 3" : "3 of 3"}</span><span style={row}>{showSkip && step !== "last" && <button type="button" className="label-sm" style={{ ...btnReset, color: "inherit", minHeight: 36 }}>{skipLabel}</button>}<button type="button" className="label-md" style={{ ...pill(), background: "var(--color-surface-base)", color: "var(--color-text-primary)" }}>{step === "last" ? "Done" : "Next"}</button></span></div>
    </div>''', "points at one new thing during onboarding; 3 steps at most, always skippable, never covers the control it explains.",
 {"title": '"Share your booking link"', "body": '"Customers book from this link without calling you."', "skipLabel": '"Skip tour"'}, "", P, pre='  const id = React.useId();\n')

gen("Media viewer", r'''<div role="dialog" aria-modal={modal} aria-label={caption} ref={ref} style={{ position: "relative", minHeight: 360, borderRadius: 16, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", display: "grid", gridTemplateRows: "auto 1fr auto", padding: 12 }}>
      <div style={{ ...row, justifyContent: "flex-end" }}><button type="button" aria-label="Download" style={{ ...btnReset, color: "inherit", width: 44, height: 44 }}><span aria-hidden>{downloadIcon ?? "↓"}</span></button><button type="button" aria-label="Close" onClick={() => setOpen(false)} style={{ ...btnReset, color: "inherit", width: 44, height: 44 }}><span aria-hidden>{closeIcon ?? "×"}</span></button></div>
      <figure style={{ margin: 0, display: "grid", placeItems: "center", gap: 8 }}><div role="img" aria-label={imageLabel} style={{ width: "80%", aspectRatio: "4 / 3", borderRadius: 8, background: "rgba(255,255,255,.08)", display: "grid", placeItems: "center" }}><span aria-hidden>{imageIcon ?? "🖼"}</span></div><figcaption className="body-sm">{caption} · {i + 1} of 4</figcaption></figure>
      {showThumbnails && <div role="group" aria-label="Photos" style={{ ...row, justifyContent: "center" }}>{[0, 1, 2, 3].map((t) => <button key={t} type="button" aria-label={`Photo ${t + 1}`} aria-current={t === i} onClick={() => setI(t)} style={{ ...btnReset, width: 44, height: 44, borderRadius: 6, background: "rgba(255,255,255,.12)", outline: t === i ? "2px solid currentColor" : undefined }} />)}</div>}
    </div>''', "full-screen photo or video (modal: focus trapped, Escape closes, arrows move), with the position N of M.",
 {"caption": '"Balayage, after"', "imageLabel": '"Shoulder-length balayage, honey tones"'}, "  modal?: boolean;", P,
 pre='  const [i, setI] = React.useState(0); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useModal(!!modal && open, () => setOpen(false), ref);\n')

gen("Camera viewfinder", r'''<div role="group" aria-label={hint} style={{ position: "relative", height: 420, maxWidth: 320, borderRadius: 24, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", overflow: "hidden" }}>
      <button type="button" aria-label="Close camera" style={{ ...btnReset, color: "inherit", position: "absolute", top: 8, left: 8, width: 44, height: 44 }}><span aria-hidden>{closeIcon ?? "×"}</span></button>
      <span aria-hidden style={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%, -50%)", width: mode === "document" ? 240 : 200, height: mode === "document" ? 160 : 200, borderRadius: mode === "face" ? "50%" : 16, border: "2px solid currentColor" }} />
      <p role="status" className="body-sm" style={{ position: "absolute", left: 0, right: 0, bottom: 96, textAlign: "center", margin: 0 }}>{hint}</p>
      {showShutter && <button type="button" aria-label="Take photo" style={{ ...btnReset, position: "absolute", left: "50%", bottom: 20, transform: "translateX(-50%)", width: 64, height: 64, borderRadius: "50%", border: "4px solid currentColor" }} />}
    </div>''', "frames the camera for a code, document or face with one plain instruction; a file upload is always offered as an alternative.",
 {}, "", P, pre='  const hint = mode === "document" ? "Fit the whole document in the frame" : mode === "face" ? "Centre your face in the circle" : "Point at the QR code";\n')

gen("Contextual help", r'''<span style={{ position: "relative", display: "inline-flex" }} ref={ref}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-sm" style={{ ...btnReset, ...row, gap: 4, minHeight: 32 }}><span aria-hidden>?</span>{label}</button>
      {open && <div id={id} role="dialog" aria-labelledby={`${id}-t`} style={{ position: "absolute", top: "100%", left: 0, marginTop: 6, width: 280, ...card, boxShadow: "var(--elevation-3)", ...stack("6px"), zIndex: "var(--z-dropdown)" as unknown as number }}>
        <h3 id={`${id}-t`} className="label-md" style={{ margin: 0 }}>{title}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{body}</p>
        {showLink && <a href="#" className="label-sm">{linkLabel}</a>}</div>}
    </span>''', "explains one term or setting on demand next to it; opens on click, not hover, so touch and keyboard work.",
 {"label": '"What is a deposit?"', "title": '"Deposits"', "body": '"A small amount customers pay when booking. It is refunded if they cancel 24 hours before."', "linkLabel": '"Deposit settings"'}, "", P,
 pre='  const id = React.useId(); const [open, setOpen] = React.useState(state === "open"); const ref = React.useRef<HTMLSpanElement>(null); useDismiss(open, () => setOpen(false), ref);\n')

gen("Result", r'''<div role={type === "error" ? "alert" : "status"} style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "var(--space-stack-sm)", padding: "var(--space-layout-md) var(--space-inset-lg)" }}>
      <span aria-hidden className="heading-md" style={{ width: 64, height: 64, borderRadius: "50%", display: "grid", placeItems: "center", background: `var(--color-feedback-${tone}-surface)`, color: `var(--color-feedback-${tone}-text)` }}>{m[1]}</span>
      <h1 className="heading-sm" style={{ margin: 0 }}>{m[0]}</h1><p className="body-md" style={{ margin: 0, maxWidth: 420, ...muted }}>{m[2]}</p>
      {showActions && <div style={{ ...row, flexWrap: "wrap", justifyContent: "center" }}><a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>{m[3]}</a></div>}
    </div>''', "the outcome of a whole task or page (success, info, warning, error, not found, no access) with one way forward.",
 {}, "", P, pre='''  const tone = type === "success" ? "success" : type === "warning" ? "warning" : type === "error" ? "error" : "info";
  const m = ({ success: ["Booking confirmed", "✓", "Aisyah gets a confirmation message now.", "View booking"], info: ["Changes take effect tomorrow", "i", "New opening hours apply from 3 Dec.", "Back to settings"], warning: ["Payment is still pending", "!", "We'll confirm once your bank approves it.", "Check status"], error: ["Payment didn't go through", "!", "No money was taken. Try another method.", "Try again"], "not-found": ["Page not found", "?", "The link may be old. Search or go home.", "Go to home"], "no-access": ["You don't have access", "🔒", "Ask the studio owner to invite you.", "Request access"] } as Record<string, string[]>)[type ?? "success"];
''')

gen("Save bar", r'''<div role={state === "error" ? "alert" : "region"} aria-label="Unsaved changes" style={{ ...row, flexWrap: "wrap", padding: "12px var(--layout-margin)", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", borderRadius: 16, boxShadow: "var(--elevation-3)" }}>
      <span className="body-sm" style={{ flex: 1, minWidth: 180 }}>{state === "error" ? "Couldn't save. Check your connection and try again." : message}</span>
      <button type="button" disabled={state === "saving"} className="label-md" style={{ ...btnReset, color: "inherit", minHeight: 44, padding: "0 12px" }}>Discard</button>
      <button type="button" aria-disabled={state === "saving"} className="label-md" style={{ ...pill(), background: "var(--color-surface-base)", color: "var(--color-text-primary)" }}>{state === "saving" ? "Saving…" : state === "error" ? "Try again" : "Save changes"}</button>
    </div>''', "appears when a page has unsaved edits, with Save and Discard; errors keep the edits and offer retry.",
 {"message": '"You have unsaved changes to opening hours."'}, "", P)

gen("Watermark", r'''<article aria-label={`${documentTitle}, ${label}`} style={{ position: "relative", ...card, minHeight: 240, overflow: "hidden" }}>
      <span aria-hidden className="display-lg" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", transform: "rotate(-24deg)", color: "var(--color-text-primary)", opacity: 0.06, pointerEvents: "none", userSelect: "none" }}>{label.toUpperCase()}</span>
      <h2 className="label-lg" style={{ margin: 0, position: "relative" }}>{documentTitle} <span className="label-xs" style={{ ...pill(), height: 22 }}>{label}</span></h2>
      <p className="body-sm" style={{ position: "relative", ...muted }}>{contentBody}</p>
    </article>''', "marks a document as Draft, Sample or Confidential; the status is also in the title text, not only in the faint mark.",
 {"documentTitle": '"Service agreement"', "contentBody": '"This agreement sets out the services Seri Studio provides and the fees that apply."'}, "", P,
 pre='  const label = (text ?? "draft").charAt(0).toUpperCase() + (text ?? "draft").slice(1);\n')

gen("Notification panel", r'''<section aria-labelledby={id} style={{ width: 380, ...card, boxShadow: "var(--elevation-3)", padding: 0 }}>
      <div style={{ ...row, justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid var(--color-border-subtle)" }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{title}</h2>{state !== "empty" && <button type="button" className="label-sm" style={{ ...btnReset, minHeight: 36 }}>Mark all read</button>}</div>
      {state === "empty" ? <div role="status" style={{ padding: 32, textAlign: "center" }}><span className="label-md">You're all caught up</span><br /><span className="body-sm" style={muted}>New bookings and messages show here.</span></div>
        : <ul style={{ listStyle: "none", margin: 0, padding: "0 16px" }}>{[["New booking", "Aisyah Rahman · Tue 10:30", "2m"], ["Deposit received", "RM 50 from Lee Mei", "1h"]].map(([t, b, w]) => <li key={t} style={{ ...row, alignItems: "flex-start", padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}><span style={{ flex: 1 }}><span className="label-md">{t}</span><br /><span className="body-sm" style={muted}>{b}</span></span><span className="body-xs" style={muted}>{w}</span></li>)}</ul>}
    </section>''', "the list of recent notifications behind a bell; the empty state says what will appear here.",
 {"title": '"Notifications"'}, "", P, pre='  const id = React.useId();\n')

finish("wave8_feedback")
