import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = 'import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";\n'
AV = lambda s, t: f'<span aria-hidden className="label-sm" style={{{{ width: {s}, height: {s}, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", flex: "none" }}}}>{t}</span>'

gen("Profile card", r'''<article style={{ ...card, padding: 0, overflow: "hidden" }}>
      {media === "cover" && <div aria-hidden style={{ position: "relative", overflow: "hidden", height: 88 }}><span aria-hidden className="one-gradient" /></div>}
      <div style={{ padding: "var(--space-inset-md)", ...stack("var(--space-stack-sm)"), marginTop: media === "cover" ? -40 : 0 }}>
        <span aria-hidden className="label-lg" style={{ width: 64, height: 64, borderRadius: type === "company" ? 16 : "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", boxShadow: "0 0 0 3px var(--color-surface-base)" }}>{type === "company" ? "SS" : "LW"}</span>
        <h3 className="label-lg" style={{ margin: 0 }}>{type === "company" ? "Seri Studio" : "Lim Wei Ling"}</h3>
        <span className="body-sm" style={muted}>{type === "company" ? "Hair salon · Sentul · 4.9 (320)" : "Senior stylist · 6 years"}</span>
        <a href="#" className="label-md" style={{ ...pill(true), width: "fit-content", textDecoration: "none" }}>{type === "company" ? "Book now" : "View profile"}</a>
      </div>
    </article>''', "a person or business at a glance: picture, name, one line of detail and one action.", {}, "", P)

gen("File card", r'''<a href="#" aria-label="Price list 2026.pdf, PDF, 1.2 MB" style={{ ...card, display: layout === "tile" ? "grid" : "flex", gap: 12, alignItems: "center", textDecoration: "none", color: "inherit", padding: layout === "list" ? "8px 0" : card.padding, boxShadow: layout === "list" ? "none" : card.boxShadow, borderRadius: layout === "list" ? 0 : card.borderRadius, borderBottom: layout === "list" ? "1px solid var(--color-border-subtle)" : undefined }}>
      <span aria-hidden className="label-xs" style={{ width: layout === "tile" ? "100%" : 40, height: layout === "tile" ? 96 : 40, borderRadius: 8, display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>PDF</span>
      <span style={stack("2px")}><span className="label-md">Price list 2026.pdf</span><span className="body-xs" style={muted}>1.2 MB · Updated 2 Dec</span></span>
    </a>''', "a stored file to open; type and size are in its name for screen readers.", {}, "", P)

gen("Action panel", r'''<section aria-label={title} style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <h2 className="label-lg" style={{ margin: 0 }}>{title}</h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: layout === "grid" ? "repeat(2, minmax(0, 1fr))" : "1fr", gap: 8 }}>{acts.map((a) => <li key={a[0]}><a href="#" style={{ ...row, minHeight: 56, padding: "8px 12px", borderRadius: 12, background: "var(--color-surface-sunken)", textDecoration: "none", color: "inherit" }}><span aria-hidden>{a[1]}</span><span className="label-md">{a[0]}</span></a></li>)}</ul>
    </section>''', "the next few things a user can do here, as plain links; up to 6, most common first.",
 {"title": '"Quick actions"'}, "", P, pre='  const acts = [["New booking", "＋"], ["Block time", "⏸"], ["Send reminder", "✉"], ["Add service", "✂"]];\n')

gen("Usage meter", r'''<div style={stack("6px")}>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-md">{title}</span><span className="label-sm" style={{ color: tone === "full" ? "var(--color-feedback-error-text)" : tone === "near-limit" ? "var(--color-feedback-warning-text)" : "var(--color-text-secondary)" }}>{used} of 500</span></div>
      <div role="meter" aria-label={title} aria-valuenow={used} aria-valuemin={0} aria-valuemax={500} aria-valuetext={`${used} of 500 used`} style={{ height: 8, borderRadius: 4, background: "var(--color-surface-sunken)", overflow: "hidden" }}><div style={{ width: `${used / 5}%`, height: "100%", background: tone === "full" ? "var(--color-feedback-error-border)" : "var(--color-text-primary)" }} /></div>
      {tone !== "default" && <span className="body-xs" style={muted}>{tone === "full" ? "Limit reached. Reminders pause until 1 Jan." : "80% used. Upgrade to keep sending."}</span>}
    </div>''', "how much of a limit is used (role meter) with the numbers in text; near the limit it says what happens next.",
 {"title": '"Reminder messages"'}, "", P, pre='  const used = tone === "full" ? 500 : tone === "near-limit" ? 410 : 180;\n')

gen("Table cell", r'''<div className="body-sm" style={{ ...row, minHeight: 44, padding: "0 12px", justifyContent: type === "amount" || type === "date" ? "flex-end" : "flex-start", fontVariantNumeric: "tabular-nums" }}>
      {type === "text" && "Haircut"}
      {type === "two-line" && <span style={stack("2px")}><span>Aisyah Rahman</span><span className="body-xs" style={muted}>aisyah@example.com</span></span>}
      {type === "avatar" && <><span aria-hidden className="label-xs" style={{ width: 28, height: 28, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>AR</span>Aisyah Rahman</>}
      {type === "badge" && <span className="label-xs" style={{ ...pill(), height: 22 }}>New</span>}
      {type === "status" && <><span aria-hidden style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-feedback-success-text)" }} />Confirmed</>}
      {type === "progress" && <><progress aria-label="Setup progress" value={60} max={100} style={{ width: 80, accentColor: "var(--color-action-primary-bg)" }} />60%</>}
      {type === "sparkline" && <svg role="img" aria-label="Bookings rising over 7 days" width={72} height={24} viewBox="0 0 72 24"><polyline points="0,20 12,16 24,18 36,10 48,12 60,6 72,4" fill="none" stroke="currentColor" strokeWidth={1.5} /></svg>}
      {type === "toggle" && <input type="checkbox" role="switch" aria-label="Online booking" defaultChecked style={{ width: 36, height: 20, accentColor: "var(--color-action-primary-bg)" }} />}
      {type === "checkbox" && <input type="checkbox" aria-label="Select Aisyah Rahman" style={{ width: 20, height: 20, accentColor: "var(--color-action-primary-bg)" }} />}
      {type === "actions" && <button type="button" aria-label="Actions for Aisyah Rahman" aria-haspopup="menu" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>⋯</span></button>}
      {type === "amount" && "RM 45.00"}
      {type === "date" && <time dateTime="2026-12-02">2 Dec 2026</time>}
    </div>''', "one cell type for a data table; numbers and dates right-aligned in tabular figures, every control named for its row.", {}, "", P)

gen("Reactions", r'''<div role="group" aria-label="Reactions" style={{ ...row, gap: 6, position: "relative" }}>
      {counts.map(([e, n, label]) => <button key={e as string} type="button" aria-pressed={mine === e} aria-label={`${label}, ${Number(n) + (mine === e ? 1 : 0)}`} onClick={() => setMine(mine === e ? "" : e as string)} className="label-sm" style={{ ...pill(mine === e), height: 32, gap: 4 }}><span aria-hidden>{e}</span>{Number(n) + (mine === e ? 1 : 0)}</button>)}
      <button type="button" aria-label="Add reaction" aria-expanded={open} onClick={() => setOpen(!open)} style={{ ...pill(), height: 32, width: 32, padding: 0, justifyContent: "center" }}><span aria-hidden>☺</span></button>
      {open && <div role="menu" aria-label="Pick a reaction" style={{ position: "absolute", top: "100%", marginTop: 6, ...card, padding: 6, ...row, gap: 2, boxShadow: "var(--elevation-3)" }}>{["👍", "❤️", "🎉", "👀"].map((e) => <button key={e} type="button" role="menuitem" aria-label={`React ${e}`} onClick={() => { setMine(e); setOpen(false); }} style={{ ...btnReset, width: 36, height: 36 }}>{e}</button>)}</div>}
    </div>''', "quick emoji responses with counts; each is a named toggle, the picker is a menu.",
 {}, "", P, pre='  const [mine, setMine] = React.useState(""); const [open, setOpen] = React.useState(state === "picker-open"); const counts = [["👍", 4, "Thumbs up"], ["🎉", 2, "Celebrate"]];\n')

gen("List card", r'''<section aria-labelledby={id} style={{ ...card, ...stack("var(--space-stack-sm)"), background: tone === "inverse" ? "var(--color-surface-inverse)" : card.background, color: tone === "inverse" ? "var(--color-text-inverse)" : undefined }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{heading}</h2>{showHeaderLink && <a href="#" className="label-sm" style={{ color: "inherit" }}>View all<span className="one-sr-only"> {heading}</span></a>}</div>
      <ol style={{ listStyle: type === "ranked" ? "decimal" : "none", margin: 0, paddingLeft: type === "ranked" ? 20 : 0, ...stack("8px") }}>{rows.map((r, i) => <li key={r[0]} className="body-sm" style={{ ...row, justifyContent: "space-between", display: type === "ranked" ? "list-item" : "flex" }}>
        {type === "people" && <span aria-hidden className="label-xs" style={{ width: 28, height: 28, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", color: "var(--color-text-primary)" }}>{r[0].slice(0, 1)}</span>}
        <span style={{ flex: 1 }}>{r[0]}</span>{type === "progress" ? <progress aria-label={r[0]} value={80 - i * 20} max={100} style={{ width: 80 }} /> : <span style={{ opacity: 0.7 }}>{r[1]}</span>}</li>)}</ol>
    </section>''', "a short titled list on a dashboard (people, items, progress, ranked, activity), up to 5 rows with a View all link.",
 {}, "", P, pre='  const id = React.useId(); const heading = { people: "Top stylists", items: "Popular services", progress: "Monthly goals", ranked: "Best sellers", activity: "Recent activity" }[type ?? "people"];\n  const rows = [["Lim Wei Ling", "42 bookings"], ["Muthu Kumar", "35 bookings"], ["Sarah Tan", "28 bookings"]];\n')

gen("Review summary", r'''<div role="group" aria-label="4.8 out of 5 from 320 reviews" style={{ ...(type === "tile" ? { ...card, display: "grid", gap: 4, justifyItems: "start" } : { ...row, gap: 8 }) }}>
      <span aria-hidden className={type === "tile" ? "numeric-lg" : "label-md"}>4.8</span><span aria-hidden style={{ letterSpacing: 2 }}>★★★★★</span><span aria-hidden className="body-sm" style={muted}>320 reviews</span>
    </div>''', "the average rating and review count, read as one sentence; stars are decorative.", {}, "", P)

gen("Review card", r'''<article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      {type === "video" && <a href="#" aria-label="Play Nurul's video review, 0:45" style={{ position: "relative", display: "grid", placeItems: "center", aspectRatio: "16 / 9", borderRadius: 12, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}><span aria-hidden>▶</span></a>}
      <span role="img" aria-label="5 out of 5 stars">★★★★★</span>
      {type === "with-headline" && <h3 className="label-lg" style={{ margin: 0 }}>Finally a salon that texts back</h3>}
      <p className="body-md" style={{ margin: 0 }}>Booked at midnight, got a reminder the day before, and the cut was perfect.</p>
      <span className="body-xs" style={muted}>Nurul Huda · Verified booking · 28 Nov</span>
    </article>''', "one customer review with rating in words, the reviewer, and whether the booking was verified.", {}, "", P)

gen("Pull quote", r'''<figure style={{ margin: 0, display: layout === "split" ? "grid" : "block", gridTemplateColumns: layout === "split" ? "minmax(0, 1fr) minmax(0, 2fr)" : undefined, gap: 24, paddingLeft: layout === "stacked" ? 20 : 0, borderLeft: layout === "stacked" ? "2px solid var(--color-text-primary)" : undefined }}>
      {layout === "split" && <figcaption className="label-md" style={{ alignSelf: "end" }}>Nurul Huda<br /><span className="body-sm" style={muted}>Owner, Huda Hair</span></figcaption>}
      <blockquote className="heading-sm" style={{ margin: 0 }}>No-shows dropped by half in the first month.</blockquote>
      {layout === "stacked" && <figcaption className="body-sm" style={{ marginTop: 12, ...muted }}>Nurul Huda, Owner, Huda Hair</figcaption>}
    </figure>''', "one sentence lifted from an article or interview, large, with who said it.", {}, "", P)

gen("Byline", r'''<div style={{ ...row, gap: size === "compact" ? 6 : 10 }}>
      <span aria-hidden className="label-xs" style={{ width: size === "compact" ? 24 : 36, height: size === "compact" ? 24 : 36, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>SH</span>
      <span className={size === "compact" ? "body-xs" : "body-sm"}><span className="label-sm">Shahida Hassan</span><span style={muted}> · <time dateTime="2026-12-02">2 Dec 2026</time> · 4 min read</span></span>
    </div>''', "who wrote it, when, and how long it takes to read.", {}, "", P)

gen("Proof chip", r'''<span className="label-sm" style={{ ...pill(tone === "inverse"), height: 32, gap: 6 }}><span aria-hidden>✓</span>1,200 studios use Seri</span>''', "one short, true proof point (a count, an award, a certification); never invented.", {}, "", P)

gen("Trust row", r'''<ul aria-label={type === "payment" ? "Accepted payments" : "Our guarantees"} style={{ listStyle: "none", margin: 0, padding: 0, ...row, flexWrap: "wrap", gap: 12 }} className="label-sm">
      {(type === "payment" ? ["Card", "Online banking", "QR pay", "E-wallet"] : ["Free cancellation 24h before", "Deposit refunded automatically", "Secure checkout"]).map((t) => <li key={t} style={{ ...(type === "payment" ? { ...pill(), height: 28 } : row), gap: 6 }}>{type === "guarantee" && <span aria-hidden>✓</span>}{t}</li>)}
    </ul>''', "reassurance near a payment or signup: accepted methods as text, or the guarantees that apply.", {}, "", P)

gen("Project card", r'''<article style={{ ...stack("var(--space-stack-sm)"), display: "grid", gridTemplateColumns: type === "case-study" ? "minmax(0, 1fr) minmax(0, 1fr)" : undefined, gap: 16 }}>
      <a href="#" aria-label="Seri Studio booking app, view project" style={{ position: "relative", overflow: "hidden", display: "block", aspectRatio: type === "featured" ? "16 / 9" : type === "editorial" ? "3 / 4" : "4 / 3", borderRadius: "var(--radius-lg)" }}><span aria-hidden className="one-gradient" /></a>
      <div style={stack("6px")}><span className="label-xs" style={muted}>Product design · 2026</span><h3 className={type === "featured" ? "heading-sm" : "label-lg"} style={{ margin: 0 }}>Seri Studio booking app</h3>
        {type !== "grid" && <p className="body-sm" style={{ margin: 0, ...muted }}>A booking flow that cut no-shows by half for 1,200 salons.</p>}</div>
    </article>''', "one piece of work in a portfolio: picture, title, discipline and year; case studies add the outcome.", {}, "", P)

gen("Post card", r'''<article style={{ display: type === "row" ? "grid" : "flex", flexDirection: "column", gridTemplateColumns: type === "row" ? "120px minmax(0, 1fr)" : undefined, gap: 12 }}>
      <div aria-hidden className="one-media-placeholder" data-label="Article image" style={{ aspectRatio: type === "featured" ? "16 / 9" : "4 / 3", borderRadius: "var(--radius-md)" }} />
      <div style={stack("6px")}><span className="label-xs" style={muted}>Guides · 4 min read</span>
        <h3 className={type === "featured" ? "heading-sm" : "label-lg"} style={{ margin: 0 }}><a href="#" style={{ color: "inherit", textDecoration: "none" }}>Five reminders that stop no-shows</a></h3>
        {type === "featured" && <p className="body-sm" style={{ margin: 0, ...muted }}>What we learned from 40,000 bookings at Malaysian salons.</p>}</div>
    </article>''', "one article in a list; the title is the link, the image is decorative.", {}, "", P)

gen("Comparison card", r'''<article aria-label={tone === "highlighted" ? "Seri Studio" : "Paper diary"} style={{ ...card, ...stack("var(--space-stack-sm)"), boxShadow: tone === "highlighted" ? "inset 0 0 0 2px var(--color-text-primary)" : card.boxShadow }}>
      <h3 className="label-lg" style={{ margin: 0 }}>{tone === "highlighted" ? "Seri Studio" : "Paper diary"}</h3>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("8px") }} className="body-sm">{feats.map(([f, a, b]) => { const yes = tone === "highlighted" ? a : b; return <li key={f as string} style={row}><span aria-hidden>{yes ? "✓" : "–"}</span><span>{f}</span><span className="one-sr-only">{yes ? ", included" : ", not included"}</span></li>; })}</ul>
    </article>''', "one side of a comparison; included and missing items are said in words, not only with ticks.",
 {}, "", P, pre='  const feats = [["Online booking 24/7", true, false], ["Automatic reminders", true, false], ["Deposits", true, false], ["Works offline", false, true]];\n')

gen("Deliverable row", r'''<div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <span aria-hidden>{state === "delivered" ? "✓" : "○"}</span>
      <span style={{ flex: 1 }}><span className="label-md">Booking flow prototype</span><br /><span className="body-xs" style={muted}>{state === "delivered" ? "Delivered 28 Nov" : "Due 9 Dec"}</span></span>
      <span className="label-xs" style={{ ...pill(state === "delivered"), height: 24 }}>{state === "delivered" ? "Delivered" : "In progress"}</span>
    </div>''', "one item in a scope of work with its due or delivered date; status in words.", {}, "", P)

gen("Inline CTA", r'''<aside aria-label="Try Seri Studio" style={{ ...(type === "boxed" ? stone : type === "related" ? card : { borderBlock: "1px solid var(--color-border-subtle)", padding: "16px 0" }), ...row, justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
      <span style={stack("2px")}><span className="label-lg">{type === "related" ? "Related: Set up deposits" : "Stop no-shows this week"}</span>{type !== "strip" && <span className="body-sm" style={muted}>Free for 30 days. No card needed.</span>}</span>
      <a href="#" className="label-md" style={{ ...pill(type !== "related"), textDecoration: "none" }}>{type === "related" ? "Read guide" : "Start free"}</a>
    </aside>''', "one call to action inside content, short, with a single link that says where it goes.", {}, "", P)

finish("wave7_data")
