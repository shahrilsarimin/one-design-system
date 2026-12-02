import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = 'import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";\nimport { useDismiss } from "./_internal";\n'
H = lambda t, cls="label-lg": f'<h3 className="{cls}" style={{{{ margin: 0 }}}}>{{{t}}}</h3>'

gen("Feature card", r'''<article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      {media === "gradient" && <div aria-hidden style={{ position: "relative", overflow: "hidden", height: 120, borderRadius: "var(--radius-md)" }}><span aria-hidden className="one-gradient" /></div>}
      {icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <h3 className="label-lg" style={{ margin: 0 }}>{title}</h3><p className="body-md" style={{ margin: 0, ...muted }}>{body}</p>
    </article>''', "explains one capability in a grid; the same background on every card, body up to 3 lines.",
 {"title": '"Books while you sleep"', "body": '"Your AI receptionist answers chats and fills empty slots."'}, "", P)

gen("Media card", r'''<article style={{ ...stack("var(--space-stack-sm)") }}>
      <a href="#" aria-label={`${title}, play video`} style={{ position: "relative", display: "block", aspectRatio: ratio === "portrait" ? "3 / 4" : "16 / 9", borderRadius: "var(--radius-lg)", background: "var(--color-surface-inverse)" }}>
        <span aria-hidden style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "var(--color-text-inverse)" }}>{playIcon ?? "▶"}</span></a>
      <h3 className="label-lg" style={{ margin: 0 }}>{title}</h3><span className="body-sm" style={muted}>{meta}</span>
    </article>''', "image or video led card; the title is real text, never baked into the thumbnail.",
 {"title": '"How Seri Studio fills Fridays"', "meta": '"3 min · Case study"'}, "", P)

gen("Product card", r'''<article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <div aria-hidden className="one-media-placeholder" data-label="Product photo" style={{ aspectRatio: "4 / 3", borderRadius: "var(--radius-md)", position: "relative" }}>{showBadge && <span className="label-xs" style={{ position: "absolute", top: 8, left: 8, ...pill(true), height: 24 }}>New</span>}</div>
      <h3 className="label-lg" style={{ margin: 0 }}>{title}</h3>
      <span className="body-sm" style={{ ...row, gap: 4, ...muted }}><span aria-hidden style={{ display: "flex" }}>{starIcon ?? "★"}</span>{ratingLabel}</span>
      <p style={{ margin: 0, ...row, gap: 8 }}><span className="label-lg">{price}</span>{showWasPrice && <s className="body-sm" style={muted}><span className="one-sr-only">Was </span>{was}</s>}</p>
      <button type="button" aria-pressed={added} onClick={() => setAdded(!added)} className="label-md" style={pill(!added)}>{added ? "Added" : "Add to cart"}</button>
    </article>''', "sells one item: photo, title, rating, price with an accessible was-price, and one action that confirms Added.",
 {"title": '"Hair repair mask"', "price": '"RM 59"', "was": '"RM 79"', "ratingLabel": '"4.8 (210 reviews)"'}, "", P, pre='  const [added, setAdded] = React.useState(state === "added");\n')

gen("Pricing card", r'''<article aria-label={name} style={{ ...card, ...stack("var(--space-stack-md)"), boxShadow: tier === "featured" ? "inset 0 0 0 2px var(--color-text-primary)" : card.boxShadow }}>
      <div style={stack("var(--space-stack-xs)")}>{tier === "featured" && <span className="label-xs" style={{ ...pill(true), height: 24, width: "fit-content" }}>Most popular</span>}<h3 className="label-lg" style={{ margin: 0 }}>{name}</h3>{showDescription && <span className="body-sm" style={muted}>{description}</span>}</div>
      <p style={{ margin: 0 }}><span className="numeric-lg">{price}</span><span className="body-sm" style={muted}> / month</span>{showListPrice && <> <s className="body-sm" style={muted}><span className="one-sr-only">was </span>{listPrice}</s></>}</p>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("var(--space-stack-xs)") }} className="body-sm">{features ?? ["Unlimited bookings", "Deposits and reminders", "AI receptionist"].map((f) => <li key={f} style={row}><span aria-hidden>{icon ?? "✓"}</span>{f}</li>)}</ul>
      <a href="#" className="label-md" style={{ ...pill(tier === "featured"), justifyContent: "center", textDecoration: "none" }}>Choose {name}</a>
      {showGuarantee && <span className="body-xs" style={muted}>{guarantee}</span>}
    </article>''', "compares one plan: price with period, features, one action. Show the price, not 'Contact us', unless it truly varies.",
 {"name": '"Growth"', "price": '"RM 149"', "listPrice": '"RM 199"', "guarantee": '"30-day refund, no questions"', "description": '"For a growing studio"'}, "  name?: string;\n  description?: string;", P)

gen("Testimonial card", r'''<figure style={{ margin: 0, ...(style === "stone" ? stone : card), ...stack("var(--space-stack-md)") }}>
      <span aria-hidden style={{ display: "flex" }}>{quoteIcon ?? "“"}</span>
      <blockquote className="body-lg" style={{ margin: 0 }}>{quote}</blockquote>
      <figcaption className="body-sm"><strong>{name}</strong><br /><span style={muted}>{role}</span></figcaption>
    </figure>''', "one real quote with name and role (figure with blockquote and caption); no generic praise or stock photos.",
 {"quote": '"No-shows dropped by half in the first month."', "name": '"Nurul Huda"', "role": '"Owner, Huda Hair"'}, "", P)

gen("Description list", r'''<dl style={{ margin: 0, display: "grid", gridTemplateColumns: layout === "horizontal" ? "minmax(120px, 1fr) 2fr" : "1fr", gap: layout === "horizontal" ? "8px 16px" : 4 }}>
      {rows ?? pairs.map(([t, d]) => <React.Fragment key={t}><dt className="body-sm" style={muted}>{t}</dt><dd className="body-md" style={{ margin: 0, marginBottom: layout === "stacked" ? 8 : 0 }}>{d}</dd></React.Fragment>)}
    </dl>''', "key-value details as a real description list (dl, dt, dd). Not a form.",
 {"term": '"Service"', "detail": '"Haircut and colour"'}, "", P, pre='  const pairs = [[term ?? "Service", detail ?? ""], ["With", "Lim Wei Ling"], ["When", "Tue 2 Dec, 10:30"]];\n')

gen("Avatar group", r'''<div role="img" aria-label={`${people.join(", ")} and ${moreLabel?.replace("+", "")} more`} style={{ display: "flex" }}>
      {avatars ?? people.map((p, i) => <span key={p} aria-hidden className={size === "small" ? "label-xs" : "label-sm"} style={{ width: size === "small" ? 24 : 32, height: size === "small" ? 24 : 32, marginLeft: i ? -8 : 0, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", boxShadow: "0 0 0 2px var(--color-surface-base)" }}>{p.split(" ").map((w) => w[0]).join("")}</span>)}
      <span aria-hidden className="label-xs" style={{ marginLeft: -8, width: size === "small" ? 24 : 32, height: size === "small" ? 24 : 32, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}>{moreLabel}</span>
    </div>''', "several people at a glance, named once as a group. Use a list when names matter more than presence.",
 {"moreLabel": '"+3"'}, "", P, pre='  const people = ["Lim Wei Ling", "Muthu Kumar", "Sarah Tan"];\n')

gen("Data table", r'''<div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse" }} className="body-sm">
      <caption className="label-lg" style={{ textAlign: "left", padding: "0 0 8px" }}>{caption}</caption>
      <thead><tr>{cols.map((c, i) => <th key={c} scope="col" aria-sort={i === sortCol ? "ascending" : undefined} style={{ textAlign: i === 3 ? "right" : "left", padding: density === "compact" ? "6px 8px" : "10px 12px", borderBottom: "1px solid var(--color-border-default)" }}><button type="button" onClick={() => setSortCol(i)} className="label-sm" style={btnReset}>{c}</button></th>)}</tr></thead>
      <tbody>{rows ?? data.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ textAlign: i === 3 ? "right" : "left", padding: density === "compact" ? "6px 8px" : "10px 12px", borderBottom: "1px solid var(--color-border-subtle)", fontVariantNumeric: i === 3 ? "tabular-nums" : undefined, whiteSpace: i === 3 || i === 1 ? "nowrap" : undefined }}>{c}</td>)}</tr>)}</tbody>
    </table></div>''', "compares records in a real table with a caption, scoped headers and sortable columns (aria-sort); numbers right-aligned.",
 {"caption": '"Today\'s bookings"'}, "  caption?: string;", P,
 pre='  const [sortCol, setSortCol] = React.useState(1); const cols = ["Customer", "Time", "Service", "Amount"];\n  const data = [["Aisyah Rahman", "10:30", "Haircut", "RM 45.00"], ["Lee Mei", "11:15", "Colour", "RM 180.00"], ["Ravi Kumar", "13:00", "Beard trim", "RM 25.00"]];\n')

gen("Tooltip", r'''<span style={{ position: "relative", display: "inline-flex" }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-describedby={id} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} style={{ ...btnReset, width: 44, height: 44 }} aria-label="Deposit"><span aria-hidden>ⓘ</span></button>
      <span id={id} role="tooltip" hidden={!open} className="body-xs" style={{ position: "absolute", [placement === "bottom" ? "top" : "bottom"]: "100%", left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap", padding: "6px 8px", borderRadius: "var(--radius-sm)", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}>{label}</span>
    </span>''', "names or explains a control on hover and focus, Escape hides it. Never put actions or essential information only in a tooltip.",
 {"label": '"RM 50 held until the visit"'}, "", P, pre='  const id = React.useId(); const [open, setOpen] = React.useState(true);\n')

gen("Popover", r'''<div style={{ position: "relative", width: "fit-content" }} ref={ref}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-md" style={pill()}>{trigger}</button>
      {open && <div id={id} role="dialog" aria-labelledby={`${id}-t`} style={{ position: "absolute", top: "100%", left: 0, marginTop: 8, width: 280, ...card, boxShadow: "var(--elevation-3)", ...stack("var(--space-stack-sm)"), zIndex: "var(--z-dropdown)" as unknown as number }}>
        <h3 id={`${id}-t`} className="label-lg" style={{ margin: 0 }}>{title}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{body}</p>
        {type === "confirm" && (actions ?? <div style={{ ...row, justifyContent: "flex-end" }}><button type="button" onClick={() => setOpen(false)} className="label-md" style={pill()}>Cancel</button><button type="button" onClick={() => setOpen(false)} className="label-md" style={pill(true)}>Confirm</button></div>)}
      </div>}
    </div>''', "rich content next to its trigger (non-modal dialog); Escape or an outside click closes it. Use Dialog or Drawer for long forms.",
 {"title": '"Move to Thursday?"', "body": '"Aisyah gets a message with the new time."', "trigger": '"Reschedule"'}, "  trigger?: string;", P,
 pre='  const id = React.useId(); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);\n')

gen("Accordion", r'''<div style={{ borderBottom: "1px solid var(--color-border-subtle)" }}>
      <h3 style={{ margin: 0 }}><button type="button" id={`${id}-b`} aria-expanded={open} aria-controls={`${id}-p`} disabled={state === "disabled"} onClick={() => setOpen(!open)} className="label-lg" style={{ ...btnReset, width: "100%", display: "flex", justifyContent: "space-between", padding: "16px 0", textAlign: "left", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>{question}<span aria-hidden>{open ? "−" : "+"}</span></button></h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-b`} hidden={!open} className="body-md" style={{ paddingBottom: 16, ...muted }}>{answer}</div>
    </div>''', "shows and hides one section (button with aria-expanded inside a heading, panel as a region). Never hide critical information.",
 {"question": '"Can customers cancel online?"', "answer": '"Yes, up to 24 hours before. Deposits are refunded automatically."'}, "", P,
 pre='  const id = React.useId(); const [open, setOpen] = React.useState(state === "open");\n')

gen("Timeline", r'''<ol style={{ listStyle: "none", margin: 0, padding: 0, ...stack(type === "compact" ? "var(--space-stack-xs)" : "var(--space-stack-md)") }}>
      {events ?? items.map((e) => <li key={e[0]} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: 12 }}><span aria-hidden style={{ width: 8, height: 8, marginTop: 6, borderRadius: "50%", background: "var(--color-text-primary)" }} />
        <div><span className="body-md">{e[1]}</span>{type !== "compact" && <><br /><time className="body-xs" style={muted}>{e[0]}</time></>}</div></li>)}
    </ol>''', "events in order (an ordered list), newest first, each with its time.",
 {}, "", P, pre='  const items = [["10:42", "AI receptionist booked Aisyah for Tue 10:30"], ["10:40", "Aisyah asked about Tuesday"], ["09:15", "Reminder sent to 12 customers"]];\n')

gen("Calendar", r'''<div role="grid" aria-label={month} style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
      <div role="row" style={{ display: "contents" }}>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d} role="columnheader" className="label-xs" style={{ ...muted, textAlign: "center" }}>{d}</span>)}</div>
      {Array.from({ length: 5 }, (_, w) => <div key={w} role="row" style={{ display: "contents" }}>{Array.from({ length: 7 }, (_, d) => { const n = w * 7 + d + 1; return <span key={d} role="gridcell" aria-selected={n === pick} tabIndex={n === pick ? 0 : -1} onClick={() => n <= 31 && setPick(n)} onKeyDown={(e) => { if (e.key === "ArrowRight") setPick(Math.min(pick + 1, 31)); if (e.key === "ArrowLeft") setPick(Math.max(pick - 1, 1)); if (e.key === "ArrowDown") setPick(Math.min(pick + 7, 31)); if (e.key === "ArrowUp") setPick(Math.max(pick - 7, 1)); }}
        className="body-sm" style={{ height: view === "week" ? 80 : 40, display: "grid", placeItems: "center", borderRadius: "var(--radius-sm)", background: n === pick ? "var(--color-text-primary)" : undefined, color: n === pick ? "var(--color-text-inverse)" : undefined, visibility: n > 31 ? "hidden" : undefined }}>{n <= 31 ? n : ""}</span>; })}</div>)}
    </div>''', "month or week view as an ARIA grid: arrow keys move by day and week, the selected day is marked.",
 {"month": '"December 2026"'}, "", P, pre='  const [pick, setPick] = React.useState(2);\n')

gen("Booking slot grid", r'''<div role="radiogroup" aria-label={`Times with ${staffName}`} style={stack("var(--space-stack-sm)")}>
      <div style={row}>{showAvatar && <span aria-hidden className="label-sm" style={{ width: 32, height: 32, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{staffName.slice(0, 1)}</span>}<span className="label-md">{staffName}</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(72px, 1fr))", gap: 8 }}>{slots.map((s) => <button key={s.t} type="button" role="radio" aria-checked={pick === s.t} aria-disabled={!s.free} onClick={() => s.free && setPick(s.t)} className="label-md"
        style={{ ...pill(pick === s.t), justifyContent: "center", textDecoration: s.free ? undefined : "line-through", opacity: s.free ? undefined : "var(--opacity-disabled)" }}>{s.t}{!s.free && <span className="one-sr-only">, booked</span>}</button>)}</div>
    </div>''', "picks an available slot for one staff member; booked slots stay visible, struck and named, so people learn the pattern.",
 {"staffName": '"Lim Wei Ling"'}, "", P, pre='  const slots = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30"].map((t, i) => ({ t, free: i !== 1 && i !== 4 })); const [pick, setPick] = React.useState("10:00");\n')

gen("Kanban card", r'''<article style={{ ...card, ...stack("var(--space-stack-sm)"), boxShadow: state === "dragging" ? "var(--elevation-3)" : card.boxShadow }}>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-md">{title}</span>{showMove && <button type="button" aria-haspopup="menu" aria-label={`Move ${title}`} style={{ ...btnReset, width: 32, height: 32 }}><span aria-hidden>⋯</span></button>}</div>
      <div style={{ ...row, gap: 12 }} className="body-xs"><span style={{ ...row, gap: 4, ...muted }}>{icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{dueLabel}</span><span style={muted}>{commentCount} comments</span></div>
    </article>''', "one work item on a board; Move to opens a menu so moving never depends on drag. Up to 3 meta items.",
 {"title": '"Restock colour range"', "dueLabel": '"Due Fri"', "commentCount": '"2"'}, "", P)

gen("Chat message", r'''<div style={{ display: "flex", justifyContent: sender === "customer" ? "flex-end" : "flex-start" }}>
      <article aria-label={`${who} at ${time}`} style={{ maxWidth: "75%", padding: "10px 14px", borderRadius: 16, background: sender === "customer" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: sender === "customer" ? "var(--color-text-inverse)" : undefined }}>
        {sender === "typing" ? <span role="status" aria-label={`${who} is typing`} className="body-md">…</span> : <p className="body-md" style={{ margin: 0 }}>{message}</p>}
        {showMeta && sender !== "typing" && <span className="body-xs" style={{ opacity: 0.7 }}>{who} · {time}</span>}
      </article>
    </div>''', "one message in a conversation; the customer is on the right, the AI agent is labelled as AI, every message keeps its time.",
 {"message": '"Can I move my booking to Tuesday?"', "time": '"10:40"'}, "", P,
 pre='  const who = sender === "ai-agent" ? "AI receptionist" : sender === "business" ? "Seri Studio" : "Customer";\n')

gen("Notification item", r'''<article style={{ ...row, alignItems: "flex-start", padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      {icon && <span aria-hidden style={{ display: "flex", marginTop: 2 }}>{icon}</span>}
      <div style={{ flex: 1, ...stack("var(--space-stack-xs)") }}><h3 className="label-md" style={{ margin: 0 }}>{state === "unread" && <span className="one-sr-only">Unread: </span>}{title}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{body}</p></div>
      <time className="body-xs" style={muted}>{time}</time>{state === "unread" && <span aria-hidden style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-text-primary)", marginTop: 6 }} />}
    </article>''', "one inbox entry; unread is said in words as well as the dot. No notifications for things the user just did.",
 {"title": '"New booking"', "body": '"Aisyah Rahman · Tue 2 Dec, 10:30"', "time": '"2 min"'}, "", P)

gen("Code block", r'''<figure style={{ margin: 0, borderRadius: "var(--radius-lg)", background: theme === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: theme === "dark" ? "var(--color-text-inverse)" : undefined }}>
      <figcaption style={{ ...row, justifyContent: "space-between", padding: "8px 12px" }} className="label-sm"><span>{language}</span><button type="button" onClick={async () => { try { await navigator.clipboard?.writeText(code ?? ""); } catch { /* blocked */ } setCopied(true); }} className="label-sm" style={{ ...btnReset, ...row, gap: 4, minHeight: 32 }}>{copyIcon && <span aria-hidden style={{ display: "flex" }}>{copyIcon}</span>}{copyLabel}</button></figcaption>
      <pre tabIndex={0} style={{ margin: 0, padding: "0 12px 12px", overflowX: "auto" }}><code className="body-sm">{code}</code></pre>
      <span aria-live="polite" className="one-sr-only">{copied ? "Copied" : ""}</span>
    </figure>''', "shows code as real text (scrollable, focusable), with its language and a Copy button that confirms politely.",
 {"code": '"curl https://api.seri.studio/v1/bookings"', "language": '"Shell"', "copyLabel": '"Copy"'}, "", P, pre='  const [copied, setCopied] = React.useState(false);\n')

gen("Audio player", r'''<div role="group" aria-label={title} style={{ ...row, ...card, borderRadius: "var(--radius-pill)", padding: "6px 12px 6px 6px" }}>
      <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} style={{ ...pill(true), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>{showIcon && icon ? icon : playing ? "❚❚" : "▶"}</span></button>
      <input type="range" aria-label="Seek" min={0} max={100} defaultValue={30} style={{ flex: 1, accentColor: "var(--color-action-primary-bg)" }} />
      <button type="button" aria-label={`Playback speed ${speed}`} className="label-sm" style={{ ...btnReset, minWidth: 40 }}>{speed}</button>
      <a href="#" aria-label="Download" style={{ color: "inherit", display: "flex" }}><span aria-hidden>{downloadIcon ?? "↓"}</span></a>
    </div>''', "plays a voice note or track with play, seek, speed and download; never autoplays.",
 {"speed": '"1×"', "title": '"Voice note from Aisyah"'}, "  title?: string;", P, pre='  const [playing, setPlaying] = React.useState(state === "playing");\n')

gen("Video player", r'''<figure style={{ margin: 0, position: "relative", aspectRatio: "16 / 9", borderRadius: "var(--radius-lg)", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", overflow: "hidden" }}>
      <figcaption className="one-sr-only">{title}. Captions available.</figcaption>
      <div role="group" aria-label="Video controls" style={{ position: "absolute", left: 0, right: 0, bottom: 0, ...row, padding: 12 }}>
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{icon ?? (playing ? "❚❚" : "▶")}</span></button>
        <span className="label-sm">{time}</span><span style={{ flex: 1 }} />
        <button type="button" aria-label="Captions" aria-pressed={cc} onClick={() => setCc(!cc)} className="label-sm" style={{ ...btnReset, minWidth: 44, minHeight: 44 }}>CC</button>
        <button type="button" aria-label="Mute" style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{volumeIcon ?? "🔈"}</span></button>
        <button type="button" aria-label="Full screen" style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{fullscreenIcon ?? "⤢"}</span></button>
      </div>
    </figure>''', "plays video with captions, mute and full screen as named controls; never autoplays with sound.",
 {"time": '"0:42 / 3:10"', "title": '"Seri Studio tour"'}, "  title?: string;", P, pre='  const [playing, setPlaying] = React.useState(state === "playing"); const [cc, setCc] = React.useState(true);\n')

gen("Carousel", r'''<section aria-roledescription="carousel" aria-label={title} style={stack("var(--space-stack-sm)")}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 className="label-lg" style={{ margin: 0 }}>{title}</h2>
        <div style={row}><button type="button" aria-label="Previous slide" disabled={i === 0} onClick={() => setI(i - 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>‹</span></button><button type="button" aria-label="Next slide" disabled={i === 3} onClick={() => setI(i + 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>›</span></button></div></div>
      {slides ?? <div aria-live="polite" role="group" aria-roledescription="slide" aria-label={`${i + 1} of 4`} style={{ ...stone, height: 160, display: "grid", placeItems: "center" }} className="label-lg">Look {i + 1}</div>}
    </section>''', "browses a row of cards with Previous and Next; never autoplays important content, each slide says N of M.",
 {"title": '"Recent work"'}, "", P, pre='  const [i, setI] = React.useState(0);\n')

gen("Logo cloud", r'''<section aria-label={title} style={stack("var(--space-stack-sm)")}>
      <span className="label-sm" style={{ ...muted, textAlign: "center" }}>{title}</span>
      <ul className={type === "marquee" ? "one-marquee" : undefined} style={{ ...row, justifyContent: "center", flexWrap: "wrap", gap: "var(--space-inline-xl)", listStyle: "none", margin: 0, padding: 0 }}>{logos.map((l) => <li key={l} className="label-lg" style={{ color: "var(--color-text-tertiary)" }}>{l}</li>)}</ul>
    </section>''', "shows who uses it; names are text (or images with the company name as alt), one row; the marquee pauses for reduced motion.",
 {"title": '"Trusted by 1,200 studios"'}, "", P, pre='  const logos = ["Huda Hair", "Studio Lima", "Kedai Gunting", "Bloom Spa", "Kopi Barber"];\n')

gen("Revenue hero", r'''<section aria-label={accountLabel} style={{ ...stone, position: "relative", overflow: "hidden", ...stack("var(--space-stack-md)") }}>
      {tone === "gradient" && <span aria-hidden className="one-gradient" />}
      <span className="label-sm" style={{ ...row, gap: 6, ...muted, position: "relative" }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{accountLabel}</span>
      <p style={{ margin: 0, position: "relative" }} className="numeric-xl"><span>{balance}</span><span className="numeric-md" style={muted}>{cents}</span></p>
      <span className="body-sm" style={{ position: "relative" }}>{delta}</span>
      {quickActions}
    </section>''', "the headline figure of a business home screen: today's revenue or bookings, its change in words, quick actions under it. One per screen.",
 {"accountLabel": '"Today\'s revenue"', "balance": '"RM 2,450"', "cents": '".00"', "delta": '"Up 12% on last Tuesday"'}, "", P)

gen("Payment row", r'''<div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      {showLeading && <span aria-hidden style={{ width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{showIcon ? (type === "credit" ? "↓" : "↑") : null}</span>}
      <div style={{ flex: 1 }}><span className="body-md">{title}</span><br /><span className="body-xs" style={muted}>{meta}{type === "pending" ? " · Pending" : ""}</span></div>
      <span className="numeric-md" style={{ fontVariantNumeric: "tabular-nums" }}><span className="one-sr-only">{type === "credit" ? "Received " : type === "debit" ? "Paid " : "Pending "}</span>{type === "credit" ? "+" : "−"}{amount}</span>
    </div>''', "one deposit, refund, payout or fee in a list; direction is said in words, not only by sign or colour.",
 {"title": '"Deposit · Aisyah Rahman"', "meta": '"Tue 2 Dec, 10:31"', "amount": '"RM 50.00"'}, "  title?: string;\n  meta?: string;\n  amount?: string;", P)

gen("Sync badge", r'''<span role="status" className="label-xs" style={{ ...pill(), height: 24, background: state === "failed" ? "var(--color-feedback-error-surface)" : "var(--color-surface-sunken)", color: state === "failed" ? "var(--color-feedback-error-text)" : undefined }}>
      <span aria-hidden>{state === "syncing" ? "↻" : state === "failed" ? "!" : "●"}</span>{state === "fresh" ? `Synced ${ago}` : state === "syncing" ? "Syncing…" : state === "stale" ? `Last synced ${ago}` : "Sync failed. Retry"}
    </span>''', "says how current synced data is, in relative time, and announces changes politely.",
 {"ago": '"2 min ago"'}, "  ago?: string;", P)

gen("Payout account row", r'''<div style={{ ...row, ...card }}>
      <span aria-hidden className="label-sm" style={{ width: 40, height: 40, borderRadius: 10, display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{logoInitials}</span>
      <div style={{ flex: 1 }}><span className="label-md">{title}</span><br /><span className="body-xs" style={muted}>Account ending 4417{state === "stale" ? " · Balance may be out of date" : ""}</span></div>
      <span className="numeric-md">{balance}</span>
    </div>''', "the account payouts go to, shown by its last 4 digits only, never the full number.",
 {"title": '"Business current account"', "balance": '"RM 8,210.40"', "logoInitials": '"BK"'}, "", P)

gen("Provider row", r'''<div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      {icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <div style={{ flex: 1 }}><span className="label-md">{title}</span><br /><span className="body-xs" style={muted}>{subtitle}</span></div>
      {state === "connected" ? <span className="label-sm" style={muted}>{status}</span> : <a href="#" aria-label={`Connect ${title}`} className="label-md" style={{ ...pill(), textDecoration: "none" }}>Connect</a>}
    </div>''', "an integration to connect; Connect opens the provider's own consent screen, never asks for credentials in the row.",
 {"title": '"Google Calendar"', "subtitle": '"Two-way sync of bookings"', "status": '"Connected"'}, "", P)

gen("Section header", r'''<div style={{ ...row, justifyContent: "space-between", alignItems: "flex-end" }}>
      <div style={stack("var(--space-stack-xs)")}>{showEyebrow && <span className="label-sm" style={muted}>{eyebrow}</span>}
        <h2 className={size === "large" ? "heading-md" : "label-lg"} style={{ margin: 0, ...row, gap: 8 }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{title}</h2>
        {showDescription && <p className="body-sm" style={{ margin: 0, ...muted }}>{description}</p>}</div>
      {showAction && <a href="#" className="one-link-standalone label-md">{actionLabel}<span className="one-sr-only"> {title}</span></a>}
    </div>''', "titles a section with an optional standalone link that makes sense on its own (View all upcoming).",
 {"title": '"Upcoming"', "eyebrow": '"This week"', "description": '"Bookings in the next 7 days"', "actionLabel": '"View all"'}, "", P)

gen("Empty state", r'''<div role="status" style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "var(--space-stack-sm)", padding: context === "page" ? "var(--space-layout-md)" : "var(--space-inset-lg)" }}>
      {icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <h2 className={context === "page" ? "heading-sm" : "label-lg"} style={{ margin: 0 }}>{title}</h2><p className="body-sm" style={{ margin: 0, maxWidth: 360, ...muted }}>{body}</p>
      {actions ?? <a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Add a service</a>}
    </div>''', "first use or no results: says what the area is for and offers one action. Never blames the user.",
 {"title": '"No services yet"', "body": '"Add your first service so customers can book it."'}, "", P)

gen("Error state", r'''<div role="alert" style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "var(--space-stack-sm)", padding: "var(--space-inset-lg)" }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? "!"}</span>}
      <h2 className="label-lg" style={{ margin: 0 }}>{title ?? (type === "offline" ? "You're offline" : "Bookings didn't load")}</h2>
      <p className="body-sm" style={{ margin: 0, ...muted }}>{type === "offline" ? "Changes will sync when you reconnect." : "Your data is safe. Try again in a moment."}</p>
      {showActions && <button type="button" onClick={onRetry} className="label-md" style={pill(true)}>Try again</button>}
    </div>''', "recovers from a failure: what happened, whether data is safe, one way forward. No error codes as headlines, no 'Oops'.",
 {}, "  onRetry?: () => void;", P)

finish("wave6a_data")
