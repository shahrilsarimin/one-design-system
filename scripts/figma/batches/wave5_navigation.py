import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = 'import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";\nimport { fieldStyle, useDismiss } from "./_internal";\n'
link = '{ color: "inherit", textDecoration: "none" }'

gen("Top navigation", r'''<header style={{ ...row, justifyContent: "space-between", padding: "12px var(--layout-margin)", background: "var(--color-surface-base)", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <a href="/" className="label-lg" style={{ color: "inherit", textDecoration: "none" }}>{brand}</a>
      <nav aria-label="Main"><ul style={{ ...row, listStyle: "none", margin: 0, padding: 0 }}>{links.map((l, i) => <li key={l}><a href="#" aria-current={i === 0 ? "page" : undefined} className="label-md" style={{ color: "inherit", textDecoration: "none", padding: "8px 4px", display: "inline-block" }}>{l}</a></li>)}</ul></nav>
      <div style={row}>{icon && <button type="button" aria-label="Search" style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden style={{ display: "flex", justifyContent: "center" }}>{icon}</span></button>}<a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Get started</a></div>
    </header>''', "site header: brand, a labelled main nav with the current page marked, one filled action.",
 {"brand": '"Seri Studio"', "links": '["Product", "Pricing", "Customers", "Blog"]'}, "  brand?: string;\n  links?: string[];", P)

gen("Announcement bar", r'''<aside aria-label="Announcement" style={{ ...row, justifyContent: "center", padding: "10px var(--layout-margin)", background: tone === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: tone === "dark" ? "var(--color-text-inverse)" : undefined }} className="body-sm">
      <span>{message}</span><a href={href} className="label-sm" style={{ color: "inherit", display: "inline-flex", alignItems: "center", gap: 4 }}>{linkLabel}{chevronIcon && <span aria-hidden style={{ display: "flex" }}>{chevronIcon}</span>}</a>
    </aside>''', "one promo line above the header with a link; never stack several, use Banner for urgent errors.",
 {"message": '"New: deposits for no-shows."', "linkLabel": '"See how"', "href": '"#"'}, "  href?: string;", P)

gen("Mega menu", r'''<div style={{ position: "relative" }} ref={ref}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-md" style={{ ...btnReset, minHeight: 44 }}>Product</button>
      {open && <div id={id} style={{ position: "absolute", top: "100%", left: 0, marginTop: 8, display: "grid", gridTemplateColumns: type === "columns-feature" ? "1fr 1fr 1.2fr" : "1fr 1fr 1fr", gap: "var(--space-stack-group)", padding: "var(--space-inset-lg)", width: 720, ...card, boxShadow: "var(--elevation-3)", zIndex: "var(--z-dropdown)" as unknown as number }}>
        {cols.map((c) => <nav key={c.t} aria-label={c.t}><span className="label-sm" style={muted}>{c.t}</span><ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0", ...stack("var(--space-stack-xs)") }}>{c.l.map((l) => <li key={l}><a href="#" className="body-md" style={{ color: "inherit", textDecoration: "none" }}>{l}</a></li>)}</ul></nav>)}
        {type === "columns-feature" && (featured ?? <a href="#" style={{ ...stone, color: "inherit", textDecoration: "none", ...stack("var(--space-stack-xs)") }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}<span className="label-sm" style={muted}>{featureEyebrow}</span><span className="label-lg">AI receptionist</span></a>)}
      </div>}
    </div>''', "rich product menu that opens on click (aria-expanded), closes on Escape or outside click; up to 3 columns.",
 {"featureEyebrow": '"New"'}, "", P,
 pre='  const id = React.useId(); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);\n  const cols = [{ t: "Book", l: ["Online booking", "Waitlist", "Deposits"] }, { t: "Run", l: ["Calendar", "Staff", "Reports"] }, ...(type === "columns" ? [{ t: "Grow", l: ["Reviews", "Campaigns"] }] : [])];\n')

gen("Floating capsule nav", r'''<nav aria-label="Main" style={{ position: "sticky", top: 16, margin: "0 auto", width: "fit-content", ...row, padding: 6, borderRadius: "var(--radius-pill)", background: tone === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-base)", color: tone === "dark" ? "var(--color-text-inverse)" : undefined, boxShadow: "var(--elevation-2)" }}>
      {["Product", "Pricing", "Customers"].map((l, i) => <a key={l} href="#" aria-current={i === 0 ? "page" : undefined} className="label-md" style={{ color: "inherit", textDecoration: "none", padding: "8px 14px" }}>{l}</a>)}
      <a href="#" className="label-md" style={{ ...pill(tone !== "dark"), textDecoration: "none" }}>{linkLabel}</a>
    </nav>''', "compact sticky nav after scroll; never alongside a full Top navigation.", {"linkLabel": '"Start free"'}, "", P)

gen("Breadcrumbs", r'''<nav aria-label="Breadcrumb"><ol style={{ ...row, gap: 6, listStyle: "none", margin: 0, padding: 0 }} className="body-sm">
      <li style={row}><a href="#" style={{ color: "var(--color-text-secondary)" }}>{parentCrumb}</a><span aria-hidden style={{ display: "flex", ...muted }}>{icon ?? "/"}</span></li>
      <li><span aria-current="page">{currentPage}</span></li>
    </ol></nav>''', "shows where you are in a hierarchy; the current page is marked aria-current. On mobile use a back link.",
 {"parentCrumb": '"Bookings"', "currentPage": '"Aisyah Rahman"'}, "", P)

gen("Pagination", r'''<nav aria-label="Pagination" style={{ ...row, opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <button type="button" aria-label="Previous page" disabled={page === 1 || state === "disabled"} onClick={() => setPage(page - 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>‹</span></button>
      {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-current={n === page ? "page" : undefined} aria-label={`Page ${n}`} disabled={state === "disabled"} onClick={() => setPage(n)} className="label-md" style={{ ...pill(n === page), width: 40, padding: 0, justifyContent: "center" }}>{n}</button>)}
      <button type="button" aria-label="Next page" disabled={page === 5 || state === "disabled"} onClick={() => setPage(page + 1)} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center" }}><span aria-hidden>{showIcon && icon ? icon : "›"}</span></button>
      <span className="body-sm" style={{ marginLeft: 8, ...muted }}>{range}</span>
    </nav>''', "moves through pages; the current page is aria-current and the range is stated.",
 {"range": '"1–20 of 96"'}, "", P, pre='  const [page, setPage] = React.useState(1);\n')

gen("Sidebar", r'''<nav aria-label="App" style={{ width: state === "collapsed" ? 72 : 260, height: "100%", display: "grid", gridTemplateRows: "auto 1fr auto", gap: "var(--space-stack-md)", padding: "var(--space-inset-md)", background: "var(--color-surface-sunken)" }}>
      <div style={row}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{state !== "collapsed" && <span className="label-lg">{workspaceLabel}</span>}</div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("var(--space-stack-xs)") }}>{navItems ?? ["Today", "Calendar", "Customers", "Reports"].map((l, i) => <li key={l}><a href="#" aria-current={i === 0 ? "page" : undefined} aria-label={state === "collapsed" ? l : undefined} className="label-md" style={{ display: "block", padding: "10px 12px", borderRadius: "var(--radius-md)", color: "inherit", textDecoration: "none", background: i === 0 ? "var(--color-surface-base)" : undefined }}>{state === "collapsed" ? l[0] : l}</a></li>)}</ul>
      <div style={stack("var(--space-stack-sm)")}>
        {state !== "collapsed" && <div style={{ ...card, padding: 12 }}><span className="label-sm">{agentLabel}</span><br /><span className="body-xs" style={muted}>{agentMeta}</span></div>}
        <div style={row}>{showAvatar && <span aria-hidden className="label-sm" style={{ width: 32, height: 32, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-base)" }}>{userName.slice(0, 1)}</span>}{state !== "collapsed" && <span className="body-sm">{userName}<br /><span style={muted}>{userRole}</span></span>}</div>
      </div>
    </nav>''', "app navigation on tablet and up; collapsed keeps each link named. One level of nesting at most.",
 {"workspaceLabel": '"Seri Studio"', "agentLabel": '"AI receptionist"', "agentMeta": '"Answered 12 today"', "userName": '"Nurul Huda"', "userRole": '"Owner"'}, "", P)

gen("Stepper (wizard)", r'''<nav aria-label="Progress"><ol style={{ ...row, listStyle: "none", margin: 0, padding: 0, gap: "var(--space-inline-sm)" }}>
      {(steps ? [] : labels).map((l, i) => { const n = i + 1, cur = Number(current); return <li key={l} aria-current={n === cur ? "step" : undefined} style={{ ...row, gap: 6, flex: 1 }} className="label-sm">
        <span aria-hidden style={{ width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", background: n < cur ? "var(--color-text-primary)" : n === cur ? (status === "error" ? "var(--color-feedback-error-border)" : "var(--color-text-primary)") : "var(--color-surface-sunken)", color: n <= cur ? "var(--color-text-inverse)" : undefined }}>{n < cur ? "✓" : n}</span>
        <span>{l}<span className="one-sr-only">{n < cur ? ", done" : n === cur ? (status === "error" ? ", has an error" : ", current") : ""}</span></span></li>; })}
      {steps}{segments}
    </ol></nav>''', "shows progress through a multi-step task; the current step is aria-current and each step says done, current or error in words.",
 {"labels": '["Details", "Time", "Pay", "Done"]'}, "  labels?: string[];", P)

gen("Command palette", r'''<div role="dialog" aria-modal="true" aria-label="Command palette" style={{ width: "min(100%, 560px)", ...card, padding: 0, boxShadow: "var(--elevation-4)" }}>
      <div style={{ ...row, padding: 12, borderBottom: "1px solid var(--color-border-subtle)" }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
        <input autoFocus role="combobox" aria-expanded="true" aria-controls={`${id}-r`} aria-label="Search commands" value={q} onChange={(e) => setQ(e.target.value)} className="body-lg" style={{ flex: 1, border: 0, background: "transparent" }} /></div>
      <ul id={`${id}-r`} role="listbox" aria-label="Results" style={{ listStyle: "none", margin: 0, padding: 6 }}>
        {results ?? (hits.length ? hits.map((h, i) => <li key={h} role="option" aria-selected={i === 0} className="body-md" style={{ padding: "8px 12px", borderRadius: "var(--radius-sm)", background: i === 0 ? "var(--color-surface-sunken)" : undefined }}>{h}</li>) : <li role="option" aria-selected={false} aria-disabled="true" className="body-md" style={{ padding: "8px 12px", ...muted }}>No results for "{q}"</li>)}
      </ul>
      <span aria-live="polite" className="one-sr-only">{hits.length} results</span>
    </div>''', "keyboard search for pages and actions (Ctrl or Cmd + K): a dialog with a combobox and a listbox; the result count is announced. Never the only route to a feature.",
 {}, "", P, pre='  const id = React.useId(); const [q, setQ] = React.useState(state === "empty" ? "zzz" : ""); const all = ["New booking", "Open calendar", "Invite staff", "Export report"]; const hits = all.filter((a) => a.toLowerCase().includes(q.toLowerCase()));\n')

gen("Footer", r'''<footer style={{ padding: "var(--space-layout-md) var(--layout-margin)", background: tone === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: tone === "dark" ? "var(--color-text-inverse)" : undefined, ...stack("var(--space-stack-group)") }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "var(--space-stack-group)" }}>{columns ?? cols.map((c) => <nav key={c.t} aria-label={c.t}><h2 className="label-md" style={{ margin: 0 }}>{c.t}</h2><ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0", ...stack("var(--space-stack-xs)") }}>{c.l.map((l) => <li key={l}><a href="#" className="body-sm" style={{ color: "inherit" }}>{l}</a></li>)}</ul></nav>)}</div>
      <div style={{ ...row, justifyContent: "space-between", flexWrap: "wrap" }} className="body-sm"><span>{legal}</span><span>{status}</span></div>
    </footer>''', "site footer: up to 5 link columns as named navs, legal line and status; doesn't repeat the full nav.",
 {"status": '"All systems normal"', "legal": '"© 2026 Seri Studio Sdn Bhd"'}, "", P,
 pre='  const cols = [{ t: "Product", l: ["Booking", "Payments", "AI receptionist"] }, { t: "Company", l: ["About", "Careers"] }, { t: "Help", l: ["Support", "Status", "Privacy"] }];\n')

gen("Navigation rail", r'''<nav aria-label="App" style={{ width: style === "with-labels" ? 88 : 72, ...stack("var(--space-stack-sm)"), padding: "12px 0", background: "var(--color-surface-sunken)", justifyItems: "center" }}>
      {items ?? ([[homeIcon, "Today"], [calendarIcon, "Calendar"], [inboxIcon, "Inbox"], [userIcon, "Customers"], ...(showFifthItem ? [[settingsIcon, "Settings"]] : [])] as [React.ReactNode, string][]).map(([ic, l], i) => <a key={l} href="#" aria-current={i === 0 ? "page" : undefined} aria-label={style === "with-labels" ? undefined : l}
        style={{ display: "grid", justifyItems: "center", gap: 4, padding: "8px 0", width: 64, borderRadius: "var(--radius-md)", color: "inherit", textDecoration: "none", background: i === 0 ? "var(--color-surface-base)" : undefined }}><span aria-hidden style={{ display: "flex", minHeight: 20 }}>{ic ?? "•"}</span>{style === "with-labels" && <span className="label-xs">{l}</span>}</a>)}
    </nav>''', "compact vertical navigation for tablet and laptop; icon-only items keep an accessible name. Up to 7 items, no nesting.",
 {}, "", P)

gen("Tree view", r'''<div style={stack("var(--space-stack-xs)")}>
      <ul role="tree" aria-label={rootLabel} style={{ listStyle: "none", margin: 0, padding: 0 }}>
        <li role="treeitem" aria-expanded={open} aria-selected={selection === "selected"} tabIndex={0} onClick={() => setOpen(!open)} onKeyDown={(e) => { if (e.key === "ArrowRight") setOpen(true); if (e.key === "ArrowLeft") setOpen(false); if (e.key === "Enter") setOpen(!open); }} className="body-md" style={{ padding: "6px 8px", borderRadius: "var(--radius-sm)", cursor: "pointer" }}>
          <span aria-hidden>{expandIcon ?? (open ? "▾" : "▸")} {folderIcon}</span> {rootLabel}
          {open && <ul role="group" style={{ listStyle: "none", margin: 0, paddingLeft: 20 }}>{items ?? ["Haircut", "Colour", "Treatments"].map((l) => <li key={l} role="treeitem" aria-selected={false} className="body-md" style={{ padding: "6px 8px" }}>{l}</li>)}</ul>}
        </li>
      </ul>
      {state === "filtered" && <span aria-live="polite" className="body-sm" style={muted}>{results}</span>}
    </div>''', "expandable hierarchy (ARIA tree): Right expands, Left collapses, Enter toggles. Up to 5 levels.",
 {"rootLabel": '"Services"', "results": '"3 matches"'}, "", P, pre='  const [open, setOpen] = React.useState(state !== "collapsed");\n')

gen("Toolbar", r'''<div role="toolbar" aria-label={type === "formatting" ? "Formatting" : "Tools"} onKeyDown={(e) => { const b = Array.from(e.currentTarget.querySelectorAll("button")); const i = b.indexOf(document.activeElement as HTMLButtonElement); if (e.key === "ArrowRight") b[(i + 1) % b.length]?.focus(); if (e.key === "ArrowLeft") b[(i - 1 + b.length) % b.length]?.focus(); }}
      style={{ ...row, gap: 2, padding: 4, ...card, width: "fit-content" }}>
      {tools ?? ([[boldIcon, "Bold"], [italicIcon, "Italic"], [listIcon, "Bulleted list"], [linkIcon, "Link"]] as [React.ReactNode, string][]).map(([ic, l], i) => <React.Fragment key={l}>{showDividers && i === 2 && <span aria-hidden style={{ width: 1, height: 20, background: "var(--color-border-subtle)" }} />}
        <button type="button" aria-label={l} aria-pressed={on.includes(l)} tabIndex={i === 0 ? 0 : -1} onClick={() => setOn(on.includes(l) ? on.filter((x) => x !== l) : [...on, l])} style={{ ...btnReset, width: 36, height: 36, borderRadius: "var(--radius-sm)", display: "grid", placeItems: "center", background: on.includes(l) ? "var(--color-surface-sunken)" : "transparent" }}><span aria-hidden style={{ display: "flex" }}>{ic ?? l[0]}</span></button></React.Fragment>)}
    </div>''', "grouped tools (ARIA toolbar): one Tab stop, arrow keys move between tools, toggles use aria-pressed, every icon tool is named.",
 {}, "", P, pre='  const [on, setOn] = React.useState<string[]>([]);\n')

gen("Skip link", r'''<a href={target} className="one-skip-link label-md">{label}</a>''', "first focusable element that jumps past navigation to main content (WCAG 2.4.1); visible on focus, never display:none.",
 {"label": '"Skip to main content"', "target": '"#main"'}, "  target?: string;", P)

gen("Page header", r'''<header style={{ ...stack("var(--space-stack-sm)"), paddingBottom: "var(--space-stack-md)" }}>
      {showBreadcrumbs && <nav aria-label="Breadcrumb"><a href="#" className="body-sm" style={{ color: "var(--color-text-secondary)" }}>‹ {backLabel}</a></nav>}
      <div style={{ ...row, justifyContent: "space-between", flexWrap: "wrap" }}><h1 className="heading-lg" style={{ margin: 0 }}>{title}</h1>{showActions && <div style={row}>{actions ?? <a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>New booking</a>}</div>}</div>
      {showDescription && <p className="body-md" style={{ margin: 0, ...muted }}>{description}</p>}
    </header>''', "opens a page with where you are, what it's for and its main action; one level 1 heading.",
 {"title": '"Bookings"', "description": '"Everything booked for this week."', "backLabel": '"Dashboard"'}, "", P)

gen("Anchor nav", r'''<nav aria-label={heading} style={stack("var(--space-stack-xs)")}>
      {showHeading && <span className="label-sm" style={muted}>{heading}</span>}
      <ul style={{ display: "flex", flexDirection: orientation === "horizontal" ? "row" : "column", gap: 4, listStyle: "none", margin: 0, padding: 0 }}>
        {items ?? ["Overview", "Pricing", "FAQ"].map((l, i) => <li key={l}><a href={`#${l.toLowerCase()}`} aria-current={i === 0 ? "location" : undefined} className="body-sm" style={{ display: "block", padding: "6px 10px", borderRadius: "var(--radius-sm)", color: "inherit", textDecoration: "none", boxShadow: i === 0 ? (orientation === "horizontal" ? "inset 0 -2px 0 var(--color-text-primary)" : "inset 2px 0 0 var(--color-text-primary)") : undefined }}>{l}</a></li>)}
      </ul>
    </nav>''', "jumps between sections of a long page and marks where you are (aria-current location). Not the main navigation.",
 {"heading": '"On this page"'}, "", P)

gen("Page control", r'''<div style={row}>
      <div role="tablist" aria-label="Pages" style={{ ...row, gap: 6 }}>{Array.from({ length: Number(count) }, (_, i) => <button key={i} type="button" role="tab" aria-selected={i === cur} aria-label={`Page ${i + 1} of ${count}`} onClick={() => setCur(i)} style={{ ...btnReset, width: 24, height: 24, display: "grid", placeItems: "center" }}><span aria-hidden style={{ width: i === cur ? 16 : 6, height: 6, borderRadius: 3, background: style === "on-dark" ? "var(--color-text-inverse)" : "var(--color-text-primary)", opacity: i === cur ? 1 : 0.3 }} /></button>)}</div>
      {showCounter && <span className="label-sm" style={muted}>{counter ?? `${cur + 1} of ${count}`}</span>}
    </div>''', "shows how many pages a carousel or onboarding has and which is current; past 7, use a counter instead.",
 {}, "", P, pre='  const [cur, setCur] = React.useState(0);\n')

gen("App launcher", r'''<div style={{ position: "relative", width: "fit-content" }} ref={ref}>
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)} aria-label="Apps" style={{ ...btnReset, width: 44, height: 44, display: "grid", placeItems: "center" }}><span aria-hidden>⋮⋮</span></button>
      {open && <div role="group" aria-label="Apps" style={{ position: "absolute", right: 0, top: "100%", marginTop: 8, display: "grid", gridTemplateColumns: "repeat(3, 88px)", gap: 8, padding: 12, ...card, boxShadow: "var(--elevation-3)", zIndex: "var(--z-dropdown)" as unknown as number }}>
        {apps ?? ["Bookings", "Payments", "Reports", "Inbox", "Reviews", "Staff"].map((a) => <a key={a} href="#" className="label-xs" style={{ display: "grid", justifyItems: "center", gap: 6, padding: 8, borderRadius: "var(--radius-md)", color: "inherit", textDecoration: "none" }}><span aria-hidden style={{ width: 40, height: 40, borderRadius: 12, background: "var(--color-surface-sunken)" }} />{a}</a>)}
      </div>}
    </div>''', "switches between the parts of a product from one button; only destinations, no settings or actions; up to 12 tiles.",
 {}, "", P, pre='  const [open, setOpen] = React.useState(state === "open"); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);\n')

gen("Index bar", r'''<nav aria-label="Index" style={{ display: "grid", gap: platform === "android" ? 0 : 2, justifyItems: "center", width: 24 }}>
      {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) => <a key={l} href={`#letter-${l}`} className="label-xs" style={{ color: "var(--color-text-secondary)", textDecoration: "none", minHeight: 16 }}>{l}</a>)}
      {state === "scrubbing" && showBubble && <span aria-live="polite" className="heading-md" style={{ position: "absolute", right: 40, width: 56, height: 56, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}>{bubbleLetter}</span>}
    </nav>''', "jumps through a long A to Z list; letters are real links to their sections so screen readers get them too.",
 {"bubbleLetter": '"M"'}, "", P)

gen("Table of contents", r'''<nav aria-label="Contents" style={{ ...stone, ...stack("var(--space-stack-sm)") }}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="label-md" style={{ ...btnReset, textAlign: "left", display: "flex", justifyContent: "space-between", minHeight: 32 }}>On this page <span aria-hidden>{open ? "−" : "+"}</span></button>
      {open && <ol style={{ margin: 0, paddingLeft: 20, ...stack("var(--space-stack-xs)") }} className="body-sm">{["What a booking page needs", "Deposits that people accept", "Reminders that work"].map((l, i) => <li key={l}><a href={`#s${i}`} aria-current={i === 0 ? "location" : undefined} style={{ color: "inherit" }}>{l}</a></li>)}</ol>}
    </nav>''', "lets readers jump to the part of a long page they came for; near the top, collapsible on mobile.",
 {}, "", P, pre='  const [open, setOpen] = React.useState(state !== "collapsed");\n')

finish("wave5_navigation")
