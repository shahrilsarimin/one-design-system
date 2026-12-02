import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = 'import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";\n'
dot = lambda c: f'<span aria-hidden style={{{{ width: 8, height: 8, borderRadius: "50%", background: {c} }}}} />'

gen("File item", r'''<div style={{ ...row, ...card, padding: "var(--space-inset-sm)" }}>
      <span aria-hidden style={{ display: "flex" }}>{fileIcon ?? "📄"}</span>
      <div style={{ flex: 1, ...stack("4px") }}><span className="label-md">{fileName}</span>
        {state === "uploading" && <progress aria-label={`Uploading ${fileName}`} value={60} max={100} style={{ width: "100%", accentColor: "var(--color-action-primary-bg)" }} />}
        <span role={state === "error" ? "alert" : "status"} className="body-xs" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "uploading" ? "Uploading, 60%" : state === "done" ? "Uploaded · 1.2 MB" : "Upload failed. File is over 10 MB."}</span></div>
      <button type="button" aria-label={state === "error" ? `Retry ${fileName}` : `Remove ${fileName}`} style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{state === "error" ? "↻" : "×"}</span></button>
    </div>''', "one file being uploaded or attached: name, progress, result, and a remove or retry action.",
 {"fileName": '"Price list 2026.pdf"'}, "", P)

gen("Comment", r'''<article aria-label={`${type === "internal-note" ? "Internal note" : "Comment"} by ${author}`} style={{ ...stack("var(--space-stack-xs)"), marginLeft: type === "reply" ? 40 : 0, ...(type === "internal-note" ? { ...stone, padding: "var(--space-inset-sm)" } : {}) }}>
      <div style={{ ...row, gap: 8 }}><span className="label-md">{author}</span><time className="body-xs" style={muted}>2h</time>{type === "internal-note" && <span className="label-xs" style={{ ...pill(), height: 20 }}>Only your team sees this</span>}</div>
      <p className="body-md" style={{ margin: 0 }}>{body}</p>
      {showActions && <div style={{ ...row, gap: 4 }}><button type="button" className="label-sm" style={{ ...btnReset, minHeight: 32, padding: "0 8px" }}>{reply}</button><button type="button" className="label-sm" style={{ ...btnReset, minHeight: 32, padding: "0 8px" }}>{resolve}</button></div>}
    </article>''', "one remark in a thread; internal notes say in words that only the team sees them.",
 {"author": '"Lim Wei Ling"', "reply": '"Reply"', "resolve": '"Resolve"', "body": '"Can we move the colour slot to 11:00?"'}, "  body?: string;", P)

gen("Countdown", r'''<span role="timer" aria-live="off" aria-label={`${label} ${time}`} className={size === "block" ? "numeric-lg" : "label-md"} style={{ display: size === "block" ? "grid" : "inline-flex", gap: size === "block" ? 4 : 6, color: tone === "critical" ? "var(--color-feedback-error-text)" : tone === "warning" ? "var(--color-feedback-warning-text)" : undefined }}>
      {size === "block" && <span className="label-sm" style={muted}>{label}</span>}<span style={{ fontVariantNumeric: "tabular-nums" }}>{time}</span>{size === "inline" && <span className="body-sm" style={muted}>{label}</span>}
    </span>''', "time left before something expires (role timer, not announced every second); warn early and say what happens at zero.",
 {"time": '"04:59"', "label": '"left to pay deposit"'}, "", P)

gen("Code display", r'''<figure style={{ margin: 0, display: "grid", justifyItems: "center", gap: 8, ...card }}>
      {type === "qr" ? <svg role="img" aria-label={`QR code for ${value}`} viewBox="0 0 21 21" width={160} height={160} shapeRendering="crispEdges">{Array.from({ length: 21 * 21 }, (_, i) => ((i * 7) % 5 < 2 || [0, 1, 2, 18, 19, 20].includes(i % 21) && [0, 1, 2, 18, 19, 20].includes(Math.floor(i / 21))) ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width={1} height={1} fill="currentColor" /> : null)}</svg>
        : <svg role="img" aria-label={`Barcode for ${value}`} viewBox="0 0 120 40" width={240} height={80}>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 3} y={0} width={(i * 13) % 3 === 0 ? 2 : 1} height={40} fill="currentColor" />)}</svg>}
      <figcaption style={{ textAlign: "center" }}><span className="numeric-md" style={{ letterSpacing: "0.1em" }}>{value}</span><br /><span className="body-xs" style={muted}>{hint}</span></figcaption>
    </figure>''', "a scannable code with its value in text beside it, so people can type it if scanning fails.",
 {"value": '"SERI-4417"', "hint": '"Show this at the counter"'}, "", P)

gen("Map", r'''<figure style={{ margin: 0, position: "relative", height: 240, borderRadius: "var(--radius-lg)", background: "var(--color-surface-sunken)", overflow: "hidden" }}>
      <svg role="img" aria-label={`Map: ${placeholder}`} width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice">
        <path d="M0 160 Q80 120 160 150 T320 110" fill="none" stroke="var(--color-border-default)" strokeWidth={8} />
        {type === "route" && <path d="M60 180 L140 140 L240 120" fill="none" stroke="var(--color-text-primary)" strokeWidth={3} strokeDasharray="6 4" />}
        {type === "area" && <circle cx={160} cy={120} r={60} fill="var(--color-dataviz-categorical-1)" opacity={0.25} />}
        <circle cx={160} cy={120} r={8} fill="var(--color-text-primary)" /></svg>
      <figcaption className="one-sr-only">{placeholder}</figcaption>
      {showControls && <div style={{ position: "absolute", right: 8, top: 8, ...stack("4px") }}>{[["Zoom in", zoomInIcon ?? "+"], ["Zoom out", zoomOutIcon ?? "−"], ["Show my location", locateIcon ?? "◎"]].map(([l, ic]) => <button key={l as string} type="button" aria-label={l as string} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center", background: "var(--color-surface-raised)" }}><span aria-hidden>{ic}</span></button>)}</div>}
    </figure>''', "shows where something is; the address or route is also given in text, and controls are named buttons.",
 {"placeholder": '"Seri Studio, 12 Jalan Damai, Sentul"'}, "", P)

gen("Confidence indicator", r'''<span className="label-sm" style={{ ...row, gap: 6 }}>
      <span aria-hidden style={{ display: "inline-flex", gap: 2 }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 4, height: 8 + i * 4, borderRadius: 1, background: i < (level === "high" ? 3 : level === "medium" ? 2 : 1) ? "var(--color-text-primary)" : "var(--color-border-default)" }} />)}</span>
      {label}
    </span>''', "how sure the AI is, always in words (High, Medium, Low) with bars as support; Low tells people to check.",
 {"label": '"Medium confidence"'}, "", P)

gen("Citation", r'''<>{type === "inline" ? <sup><a href="#" aria-label={`Source ${index}: ${source}`} className="label-xs" style={{ ...pill(), height: 18, padding: "0 6px", textDecoration: "none" }}>{index}</a></sup>
      : <a href="#" style={{ ...card, display: "grid", gap: 4, textDecoration: "none", color: "inherit" }}><span className="label-sm"><span style={muted}>{index}</span> {source}</span><span className="body-sm" style={muted}>{excerpt}</span></a>}</>''', "points to where an AI claim came from; every number links to a real source the user can open.",
 {"source": '"Booking policy.pdf, page 2"', "excerpt": '"Deposits are refunded if cancelled 24 hours before."', "index": '"1"'}, "", P, nestable=False)

gen("Field review row", r'''<div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <div style={{ flex: 1 }}><span className="body-xs" style={muted}>{label}</span><br /><span className="body-md">{value}</span>{showCitation && <sup className="label-xs" style={muted}> 1</sup>}</div>
      <span className="label-xs" style={{ ...pill(state === "verified"), height: 24 }}><span aria-hidden>{state === "verified" ? "✓" : state === "edited" ? "✎" : "!"}</span>{status}</span>
      <button type="button" aria-label={`Edit ${label}`} className="label-sm" style={{ ...btnReset, minWidth: 44, minHeight: 44 }}>Edit</button>
    </div>''', "one value the AI extracted, with whether it is verified, needs review or was edited, and an edit action.",
 {"label": '"Business name"', "value": '"Seri Studio Sdn Bhd"', "status": '"Needs review"'}, "  value?: string;", P)

gen("Document viewer", r'''<section aria-label={fileName} style={{ ...card, padding: 0, overflow: "hidden" }}>
      <div role="toolbar" aria-label="Document controls" style={{ ...row, padding: 8, borderBottom: "1px solid var(--color-border-subtle)" }}>
        <span aria-hidden style={{ display: "flex" }}>{fileIcon ?? "📄"}</span><span className="label-md" style={{ flex: 1 }}>{fileName}</span>
        <button type="button" aria-label="Previous page" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{previousPageIcon ?? "‹"}</span></button><span className="label-sm">{pageCount}</span><button type="button" aria-label="Next page" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{nextPageIcon ?? "›"}</span></button>
        <button type="button" aria-label="Zoom out" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{zoomOutIcon ?? "−"}</span></button><span className="label-sm">{zoomLevel}</span><button type="button" aria-label="Zoom in" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{zoomInIcon ?? "+"}</span></button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: mode === "extraction" ? "1fr 1fr" : "1fr", minHeight: 240 }}>
        <div style={{ background: "var(--color-surface-sunken)", padding: 24 }}><div aria-hidden style={{ background: "var(--color-surface-base)", height: 200, borderRadius: 4 }} /></div>
        {mode === "extraction" && <dl className="body-sm" style={{ margin: 0, padding: 16 }}><dt style={muted}>Total</dt><dd style={{ margin: 0 }}>RM 1,240.00</dd></dl>}
      </div>
    </section>''', "reads a document page by page; extraction mode puts the found values beside the page so people can check them.",
 {"fileName": '"Invoice 0412.pdf"', "pageCount": '"1 of 3"', "zoomLevel": '"100%"'}, "", P)

gen("Flow node", r'''<div role="group" aria-label={`${type} step: ${title}`} style={{ ...card, width: 240, ...stack("6px"), boxShadow: state === "error" ? "inset 0 0 0 2px var(--color-feedback-error-border)" : card.boxShadow }}>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-xs" style={muted}>{type.charAt(0).toUpperCase() + type.slice(1)}</span>{showMenu && <button type="button" aria-label={`Options for ${title}`} aria-haspopup="menu" style={{ ...btnReset, width: 32, height: 32 }}><span aria-hidden>{menuIcon ?? "⋯"}</span></button>}</div>
      <span className="label-md">{title}</span>
      {state === "error" && <span role="alert" className="body-xs" style={{ color: "var(--color-feedback-error-text)" }}>{error}</span>}
    </div>''', "one step in an automation (trigger, condition, action, approval); errors are written on the node.",
 {"title": '"Send reminder 24h before"', "error": '"Choose a message template"'}, "  title?: string;", P)

gen("Divider", r'''<>{showLabel && orientation === "horizontal" ? <div role="separator" aria-label={label} style={{ ...row, gap: 12 }}><span aria-hidden style={{ flex: 1, height: 1, background: emphasis === "default" ? "var(--color-border-default)" : "var(--color-border-subtle)" }} /><span className="label-xs" style={muted}>{label}</span><span aria-hidden style={{ flex: 1, height: 1, background: emphasis === "default" ? "var(--color-border-default)" : "var(--color-border-subtle)" }} /></div>
      : <div role="separator" aria-orientation={orientation} style={{ [orientation === "vertical" ? "width" : "height"]: 1, [orientation === "vertical" ? "alignSelf" : "width"]: orientation === "vertical" ? "stretch" : "100%", minHeight: orientation === "vertical" ? 24 : undefined, background: emphasis === "default" ? "var(--color-border-default)" : "var(--color-border-subtle)" }} />}</>''', "separates groups only when space alone can't (role separator); prefer spacing first.",
 {"label": '"or"', "showLabel": "false"}, "", P, nestable=False)

gen("Persona", r'''<div style={{ ...row, gap: size === "small" ? 8 : 12 }}>
      <span aria-hidden className={size === "large" ? "label-lg" : "label-sm"} style={{ width: size === "small" ? 24 : size === "large" ? 56 : 40, height: size === "small" ? 24 : size === "large" ? 56 : 40, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
      <div><span className={size === "large" ? "label-lg" : "label-md"}>{name}</span>{showDetail && <><br /><span className="body-xs" style={muted}>{detail}</span></>}</div>
    </div>''', "a person as avatar plus name and one detail line; the name is text, the initials are decorative.",
 {"name": '"Lim Wei Ling"', "detail": '"Senior stylist"'}, "", P)

gen("AI label", r'''<span className={size === "small" ? "label-xs" : "label-sm"} style={{ ...pill(style === "solid"), height: size === "small" ? 20 : 24, gap: 4 }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? "✦"}</span>}{label}
    </span>''', "marks AI-generated content in words (Made with AI), never only with a sparkle icon.",
 {"label": '"Made with AI"'}, "", P)

gen("Setup checklist", r'''<section aria-labelledby={id} style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{title}</h2><span className="label-sm" style={muted}>{done} of {items.length} done</span></div>
      <progress aria-label={`${done} of ${items.length} steps done`} value={done} max={items.length} style={{ width: "100%", accentColor: "var(--color-action-primary-bg)" }} />
      {steps ?? <ol style={{ listStyle: "none", margin: 0, padding: 0, ...stack("4px") }}>{items.map((s, i) => <li key={s} className="body-md" style={{ ...row, minHeight: 44 }}><span aria-hidden>{i < done ? "✓" : "○"}</span><span style={{ textDecoration: i < done ? "line-through" : undefined, ...(i < done ? muted : {}) }}>{s}</span>{i < done && <span className="one-sr-only">, done</span>}</li>)}</ol>}
    </section>''', "the first few steps to get set up, with progress in words; the next step is obvious and done steps stay visible.",
 {"title": '"Get Seri Studio ready"'}, "", P, pre='  const id = React.useId(); const items = ["Add your services", "Set opening hours", "Connect payouts", "Share your booking link"]; const done = state === "complete" ? 4 : 2;\n')

gen("QR code", r'''<figure style={{ margin: 0, display: "grid", justifyItems: "center", gap: 8 }}>
      <div style={{ position: "relative" }}><svg role="img" aria-label={state === "expired" ? "Expired QR code" : `QR code: ${caption}`} viewBox="0 0 21 21" width={size === "small" ? 96 : 160} height={size === "small" ? 96 : 160} shapeRendering="crispEdges" style={{ opacity: state === "expired" ? 0.2 : 1 }}>{Array.from({ length: 441 }, (_, i) => (i * 11) % 7 < 3 ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width={1} height={1} fill="currentColor" /> : null)}</svg>
        {state === "expired" && <span role="status" className="label-md" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{expiredLabel}</span>}</div>
      {showCaption && <figcaption className="body-sm" style={muted}>{caption}</figcaption>}
    </figure>''', "a code to scan, with a caption saying what scanning does; expired codes say so in words and offer a refresh.",
 {"caption": '"Scan to book with Seri Studio"', "expiredLabel": '"Expired. Refresh"'}, "", P)

gen("Tree table", r'''<table role="treegrid" aria-label="Services" className="body-sm" style={{ width: "100%", borderCollapse: "collapse" }}>
      {showHeader && <thead><tr><th scope="col" style={{ textAlign: "left", padding: 8 }}>Service</th><th scope="col" style={{ textAlign: "right", padding: 8 }}>Price</th></tr></thead>}
      <tbody>{rows ?? data.filter((r) => r.level === 1 || open).map((r) => <tr key={r.name} aria-level={r.level} aria-expanded={r.level === 1 ? open : undefined}>
        <td style={{ padding: density === "compact" ? 6 : 10, paddingLeft: r.level === 1 ? 8 : 32, borderBottom: "1px solid var(--color-border-subtle)" }}>{r.level === 1 ? <button type="button" onClick={() => setOpen(!open)} aria-label={`${open ? "Collapse" : "Expand"} ${r.name}`} style={{ ...btnReset, marginRight: 6 }}><span aria-hidden>{open ? "▾" : "▸"}</span></button> : null}{r.name}</td>
        <td style={{ padding: density === "compact" ? 6 : 10, textAlign: "right", borderBottom: "1px solid var(--color-border-subtle)", fontVariantNumeric: "tabular-nums" }}>{r.price}</td></tr>)}</tbody>
    </table>''', "rows that nest (treegrid with aria-level and aria-expanded); parents expand and collapse.",
 {}, "", P, pre='  const [open, setOpen] = React.useState(true); const data = [{ name: "Hair", level: 1, price: "" }, { name: "Haircut", level: 2, price: "RM 45" }, { name: "Colour", level: 2, price: "RM 180" }];\n')

gen("Hover card", r'''<span style={{ position: "relative", display: "inline-block" }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <a href="#" aria-describedby={open ? id : undefined} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} className="label-md">{type === "person" ? "Lim Wei Ling" : "Booking #4417"}</a>
      {open && <div id={id} role="tooltip" style={{ position: "absolute", top: "100%", left: 0, marginTop: 8, width: 260, ...card, boxShadow: "var(--elevation-3)", ...stack("6px"), zIndex: "var(--z-dropdown)" as unknown as number }}>
        <span className="label-md">{type === "person" ? "Lim Wei Ling" : "Haircut · Tue 10:30"}</span><span className="body-sm" style={muted}>{type === "person" ? "Senior stylist · 214 bookings" : "Aisyah Rahman · Deposit paid"}</span>
        {showActions && actions}</div>}
    </span>''', "a preview on hover or focus of a link; the link itself works without it, and nothing essential lives only in the card.",
 {}, "", P, pre='  const id = React.useId(); const [open, setOpen] = React.useState(true);\n')

gen("Payment card", r'''<figure aria-label={`${brand} card ending ${number.slice(-4)}${state === "frozen" ? ", frozen" : ""}`} style={{ margin: 0, aspectRatio: "1.586", maxWidth: 340, borderRadius: "var(--radius-lg)", padding: 20, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: state === "frozen" ? 0.6 : 1 }}>
      {side === "front" ? <><div style={{ ...row, justifyContent: "space-between" }}><span className="label-md">{brand}</span><span className="label-xs">{type}</span></div>
        <span className="numeric-md" style={{ letterSpacing: "0.12em" }}>•••• {number.slice(-4)}</span>
        <div style={{ ...row, justifyContent: "space-between" }} className="label-sm"><span>{cardholder}</span><span>{expiry}</span></div></>
      : <><span aria-hidden style={{ height: 36, margin: "0 -20px", background: "var(--color-text-primary)" }} /><span className="label-sm">CVV <span className="numeric-md">{cvv}</span></span><span className="body-xs">{note}</span></>}
      {state === "frozen" && <span role="status" className="label-sm">{frozenLabel}</span>}
    </figure>''', "a card shown with its last 4 digits only; the full number and CVV appear only after an explicit reveal.",
 {"cardholder": '"Nurul Huda"', "brand": '"Seri Pay"', "number": '"4417"', "expiry": '"08/29"', "type": '"Debit"', "cvv": '"•••"', "note": '"Never share your CVV"', "frozenLabel": '"Card frozen"'}, "", P)

gen("Change indicator", r'''<span className="label-sm" style={{ ...(style === "pill" ? { ...pill(), height: 24 } : row), gap: 4, color: direction === "up" ? "var(--color-feedback-success-text)" : direction === "down" ? "var(--color-feedback-error-text)" : undefined }}>
      {showIcon && <span aria-hidden>{direction === "up" ? "↑" : direction === "down" ? "↓" : "→"}</span>}<span className="one-sr-only">{direction === "up" ? "Up " : direction === "down" ? "Down " : "No change "}</span>{value}
    </span>''', "how a number moved, in words for screen readers and an arrow on screen; colour only supports it.",
 {"value": '"12%"'}, "", P)

gen("Holding chip", r'''<span className="label-sm" style={{ ...pill(), height: 28, gap: 6 }}>
      <span>{ticker}</span>{showWeight && <span style={muted}>{weight}</span>}{tone !== "neutral" && <span aria-label={tone === "up" ? "up" : "down"} style={{ color: tone === "up" ? "var(--color-feedback-success-text)" : "var(--color-feedback-error-text)" }}>{tone === "up" ? "↑" : "↓"}</span>}
    </span>''', "one holding as a compact chip: name, share of the portfolio, and direction in words.",
 {"ticker": '"SERI"', "weight": '"18%"'}, "", P)

gen("Institution card", r'''<article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <div style={row}><span aria-hidden style={{ display: "flex" }}>{logo ?? <span className="label-sm" style={{ width: 40, height: 40, borderRadius: 10, display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>LF</span>}</span>
        <div style={{ flex: 1 }}><h3 className="label-lg" style={{ margin: 0 }}>{name}</h3><span className="body-xs" style={muted}>{meta}</span></div>{showChange && <span className="label-sm"><span className="one-sr-only">Up </span>↑ 4.2%</span>}</div>
      {showTopHolding && <><span className="label-xs" style={muted}>{sectionLabel}</span>{holdings}</>}
      {showIncreased && <span className="label-xs" style={muted}>{increasedSectionLabel}</span>}
    </article>''', "one fund or institution with its headline change and top holdings; holdings are chips, change is said in words.",
 {"name": '"Lestari Fund"', "meta": '"Updated 2 Dec"', "sectionLabel": '"Top holdings"', "increasedSectionLabel": '"Increased this quarter"'}, "", P)

gen("Message actions", r'''<div role="toolbar" aria-label="Message actions" style={{ ...row, gap: 2 }}>
      <button type="button" aria-label="Copy" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>⧉</span></button>
      <button type="button" aria-label="Good response" aria-pressed={rating === "good"} onClick={() => setRating(rating === "good" ? "" : "good")} style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>👍</span></button>
      <button type="button" aria-label="Bad response" aria-pressed={rating === "bad"} onClick={() => setRating(rating === "bad" ? "" : "bad")} style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>👎</span></button>
      {showReadAloud && <button type="button" aria-label="Read aloud" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>🔈</span></button>}
      {showShare && <button type="button" aria-label="Share" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>↗</span></button>}
      <span aria-live="polite" className="one-sr-only">{rating ? "Thanks for the feedback" : ""}</span>
    </div>''', "actions under an AI message as a toolbar of named buttons; ratings are toggles that confirm politely.",
 {}, "", P, pre='  const [rating, setRating] = React.useState(state === "rated-good" ? "good" : state === "rated-bad" ? "bad" : "");\n')

gen("Suggested prompts", r'''<section aria-label={title} style={stack("var(--space-stack-sm)")}>
      {showTitle && <h2 className="label-sm" style={{ margin: 0, ...muted }}>{title}</h2>}
      {prompts ?? <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>{["Who booked today?", "Fill Friday afternoon", "Draft a reminder"].map((p) => <li key={p}><button type="button" className="label-md" style={pill()}>{p}</button></li>)}</ul>}
    </section>''', "a few starting prompts as buttons that send exactly what they say; 3 to 4, specific to the context.",
 {"title": '"Try asking"'}, "", P)

gen("AI answer", r'''<article aria-busy={state === "generating"} style={stack("var(--space-stack-sm)")}>
      <span className="label-xs" style={{ ...pill(), height: 22, width: "fit-content" }}><span aria-hidden>✦</span>AI receptionist</span>
      {state === "generating" ? <p role="status" className="body-md" style={{ margin: 0, ...muted }}>{status}</p> : content ?? <p className="body-md" style={{ margin: 0, ...(state === "collapsed" ? { display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden" } : {}) }}>{answer}</p>}
      {state === "collapsed" && <button type="button" className="label-sm" style={{ ...btnReset, width: "fit-content", minHeight: 32 }}>Show full answer</button>}
      {showMeta && state !== "generating" && <span className="body-xs" style={muted}>{meta}</span>}
      {showSources && state !== "generating" && sources}
      {showActions && state !== "generating" && <div role="toolbar" aria-label="Answer actions" style={row}><button type="button" aria-label="Copy" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>⧉</span></button></div>}
      {showFollowUps && state === "complete" && <button type="button" className="label-md" style={{ ...pill(), width: "fit-content" }}>Book the 11:00 slot</button>}
    </article>''', "an AI answer labelled as AI, with sources, a status while generating (aria-busy), and follow-ups.",
 {"answer": '"Tuesday has two free slots: 9:00 and 11:00."', "meta": '"Based on today\'s calendar"', "status": '"Checking the calendar…"'}, "", P)

gen("Invoice", r'''<article aria-label={`Invoice ${invoiceNo}`} style={{ ...card, ...stack("var(--space-stack-md)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><div><h2 className="label-lg" style={{ margin: 0 }}>{business}</h2><span className="body-xs" style={muted}>Invoice {invoiceNo}</span></div>
        <span className="label-xs" style={{ ...pill(status === "paid"), height: 24, background: status === "overdue" ? "var(--color-feedback-error-surface)" : undefined, color: status === "overdue" ? "var(--color-feedback-error-text)" : undefined }}>{status === "due" ? "Due 9 Dec" : status === "paid" ? "Paid" : "Overdue by 3 days"}</span></div>
      <span className="body-sm" style={muted}>Billed to {billedTo}</span>
      {showLineItems && <table className="body-sm" style={{ width: "100%", borderCollapse: "collapse" }}><caption className="one-sr-only">Line items</caption><tbody>{[["Haircut", "RM 45.00"], ["Colour", "RM 180.00"]].map(([a, b]) => <tr key={a}><th scope="row" style={{ textAlign: "left", fontWeight: 400, padding: "6px 0" }}>{a}</th><td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{b}</td></tr>)}</tbody></table>}
      <p style={{ margin: 0, ...row, justifyContent: "space-between" }}><span className="label-md">Total</span><span className="numeric-lg">{amount}</span></p>
      {showActions && status !== "paid" && <div style={row}><button type="button" className="label-md" style={pill(true)}>Pay {amount}</button><button type="button" className="label-md" style={pill()}>Download PDF</button></div>}
    </article>''', "what is owed, to whom and by when; status in words, the pay button restates the amount.",
 {"business": '"Seri Studio"', "invoiceNo": '"0412"', "amount": '"RM 225.00"', "billedTo": '"Aisyah Rahman"'}, "", P)

finish("wave6b_data")
