import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = 'import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";\nimport { fieldStyle } from "./_internal";\n'
dis = 'const disabled = state === "disabled";\n'

gen("Filter chip", r'''<button type="button" aria-pressed={selected === "true"} disabled={state === "disabled"} onClick={onToggle} style={{ ...pill(selected === "true"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }} className="label-md">{icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{label}</button>''',
 "toggles one filter on a list, map or calendar (aria-pressed). Use Tabs for navigation.", {"label": '"Available today"'}, "  onToggle?: () => void;", P)

gen("Multi-select tags", r'''<div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <div style={{ ...fieldStyle(), height: "auto", minHeight: "var(--field-height)", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", padding: 6 }}>
        {tags ?? list.map((t) => <span key={t} className="label-sm" style={{ ...pill(), height: 28, paddingRight: 4 }}>{t}<button type="button" aria-label={`Remove ${t}`} disabled={state === "disabled"} onClick={() => setList(list.filter((x) => x !== t))} style={{ ...btnReset, width: 24, height: 24 }}><span aria-hidden>×</span></button></span>)}
        <input id={id} disabled={state === "disabled"} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && draft.trim()) { e.preventDefault(); setList([...list, draft.trim()]); setDraft(""); } if (e.key === "Backspace" && !draft) setList(list.slice(0, -1)); }} className="body-md" style={{ flex: 1, minWidth: 80, border: 0, background: "transparent" }} />
      </div>
    </div>''', "pick many values shown as removable tags. Enter adds, Backspace removes the last, each tag has a named remove button.",
 {"label": '"Services"', "values": '["Haircut", "Colour"]'}, "  values?: string[];", P,
 pre='  const id = React.useId(); const [list, setList] = React.useState(values); const [draft, setDraft] = React.useState("");\n')

gen("Prompt composer", r'''<form onSubmit={(e) => { e.preventDefault(); if (state !== "generating") onSubmit?.(text); }} style={{ ...card, ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="one-sr-only">Message</label>
      <textarea id={id} rows={2} value={text} disabled={state === "disabled"} placeholder={promptSample} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} className="body-lg" style={{ border: 0, resize: "none", background: "transparent" }} />
      <div style={{ ...row, justifyContent: "space-between" }}>
        <span className="label-sm" style={{ ...row, gap: 6, ...muted }}>{modelIcon && <span aria-hidden style={{ display: "flex" }}>{modelIcon}</span>}{modelLabel}</span>
        {state === "generating" ? <button type="button" onClick={onStop} className="label-md" style={pill(true)}>Stop</button> : <button type="submit" disabled={state === "disabled" || !text.trim()} className="label-md" style={pill(true)}>Send</button>}
      </div>
    </form>''', "AI input. Enter sends, Shift+Enter adds a line, Stop replaces Send while generating; the model stays visible.",
 {"modelLabel": '"Assistant"', "promptSample": '"Ask about today\'s bookings"', "prompt": '""'}, "  onSubmit?: (text: string) => void;\n  onStop?: () => void;", P,
 pre='  const id = React.useId(); const [text, setText] = React.useState(prompt);\n')

gen("Slider", r'''<fieldset disabled={state === "disabled"} style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <legend className="label-md" style={{ padding: 0, display: "flex", justifyContent: "space-between", width: "100%" }}><span>{label}</span><output className="label-md" aria-live="polite">{type === "range" ? (rangeText ?? `${lo} to ${hi}`) : (valueText ?? lo)}</output></legend>
      <input type="range" min={0} max={100} step={10} value={lo} aria-label={type === "range" ? `${label}, from` : label} onChange={(e) => setLo(Math.min(+e.target.value, type === "range" ? hi : 100))} style={{ accentColor: "var(--color-action-primary-bg)" }} />
      {type === "range" && <input type="range" min={0} max={100} step={10} value={hi} aria-label={`${label}, to`} onChange={(e) => setHi(Math.max(+e.target.value, lo))} style={{ accentColor: "var(--color-action-primary-bg)" }} />}
    </fieldset>''', "pick a value or a range (native range inputs, arrow keys step 10). Shows the value as you drag; pair with a field when precision matters.",
 {"label": '"Price"'}, "", P, pre='  const [lo, setLo] = React.useState(type === "range" ? 20 : 40); const [hi, setHi] = React.useState(80);\n')

gen("Stepper", r'''<div role="group" aria-label={label} style={{ ...row, opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <button type="button" aria-label={`Decrease ${label}`} disabled={state === "disabled" || n <= min} onClick={() => setN(n - 1)} className="one-hit" style={{ ...pill(), width: 40, justifyContent: "center", padding: 0 }}><span aria-hidden>−</span></button>
      <output aria-live="polite" className="numeric-md" style={{ minWidth: 32, textAlign: "center" }}>{n}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={state === "disabled" || n >= max} onClick={() => setN(n + 1)} className="one-hit" style={{ ...pill(), width: 40, justifyContent: "center", padding: 0 }}><span aria-hidden>+</span></button>
    </div>''', "increments a small number between min and max; the value is announced politely. Use a field above about 20.",
 {"value": '"1"', "minValue": '"1"', "label": '"Guests"', "max": "20"}, "  label?: string;\n  max?: number;", P,
 pre='  const min = Number(minValue) || 0; const [n, setN] = React.useState(Number(state === "min" ? minValue : value) || min);\n')

gen("Time picker", r'''type === "field" ? <div style={stack("var(--space-stack-sm)")}><label htmlFor={id} className="label-md">{label}</label><input id={id} type="time" defaultValue={value} disabled={state === "disabled"} className="body-lg" style={fieldStyle()} /></div>
    : <div role="radiogroup" aria-labelledby={`${id}-g`} style={stack("var(--space-stack-sm)")}>
      <span id={`${id}-g`} className="label-md">{groupLabel}</span>
      {slots ?? <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>{times.map((t) => <button key={t.t} type="button" role="radio" aria-checked={picked === t.t} aria-disabled={!t.free || state === "disabled"} onClick={() => t.free && state !== "disabled" && setPicked(t.t)}
        className="label-md" style={{ ...pill(picked === t.t), justifyContent: "center", textDecoration: t.free ? undefined : "line-through", opacity: t.free ? undefined : "var(--opacity-disabled)" }}>{t.t}{!t.free && <span className="one-sr-only">, unavailable</span>}</button>)}</div>}
    </div>''', "picks a time slot (radiogroup; unavailable slots stay visible, struck and named unavailable) or a time in a field.",
 {"groupLabel": '"Morning"', "label": '"Time"', "value": '"10:30"'}, "", P,
 pre='  const id = React.useId(); const times = [{ t: "9:00", free: true }, { t: "9:30", free: false }, { t: "10:00", free: true }, { t: "10:30", free: true }]; const [picked, setPicked] = React.useState("10:00");\n')

gen("File upload", r'''<label onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); setName(e.dataTransfer.files[0]?.name ?? ""); }}
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-stack-sm)", padding: "var(--space-inset-lg)", borderRadius: "var(--radius-lg)", border: `1px dashed ${over || state === "dragover" ? "var(--color-text-primary)" : "var(--color-border-strong)"}`, background: "var(--color-surface-sunken)", textAlign: "center", cursor: state === "disabled" ? "not-allowed" : "pointer", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <span className="label-lg">{title}</span><span className="body-sm" style={muted}>{hint}</span>
      <input type="file" className="one-sr-only" disabled={state === "disabled"} onChange={(e) => setName(e.target.files?.[0]?.name ?? "")} />
      <span aria-live="polite" className="body-sm">{state === "uploading" ? `Uploading ${name || filename}…` : (name || (state === "done" ? filename : ""))}</span>
    </label>''', "drop a file or choose one; types and size limit are stated first, progress is announced, the form stays usable.",
 {"title": '"Drop a file or choose one"', "hint": '"PDF or image, up to 10 MB"', "filename": '"menu-2026.pdf"'}, "", P,
 pre='  const [over, setOver] = React.useState(false); const [name, setName] = React.useState("");\n')

gen("Rating", r'''<div role="radiogroup" aria-label={label} style={{ ...row, gap: 4, opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {[1, 2, 3, 4, 5].map((i) => <button key={i} type="button" role="radio" aria-checked={n === i} aria-label={`Rate ${i} of 5`} disabled={state === "disabled"} onClick={() => setN(i)} className="one-hit" style={{ ...btnReset, fontSize: 24, color: i <= n ? "var(--color-text-primary)" : "var(--color-border-strong)" }}><span aria-hidden>{i <= n ? "★" : "☆"}</span></button>)}
    </div>''', "scores 0 to 5 with whole stars; each star is a named radio. Ask for a comment only after a low score.",
 {"label": '"Your rating"'}, "  label?: string;", P, pre='  const [n, setN] = React.useState(Number(value) || 0);\n')

gen("Voice recorder", r'''<div style={{ ...row, ...card, borderRadius: "var(--radius-pill)", padding: "8px 8px 8px 16px", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <span className="body-sm" style={{ flex: 1, ...muted }} aria-live="polite">{rec ? `Recording ${secs}s of ${maxSeconds}s` : state === "recorded" ? "Recording ready" : hint}</span>
      <button type="button" aria-pressed={rec} disabled={state === "disabled"} onClick={() => setRec(!rec)} className="label-md" style={pill(true)}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{rec ? "Stop" : "Record"}</button>
    </div>''', "records audio with elapsed time and a maximum; never sends on its own. Ask for microphone permission with a reason first.",
 {"hint": '"Hold to record a voice note"', "maxSeconds": "60"}, "  maxSeconds?: number;", P,
 pre='  const [rec, setRec] = React.useState(state === "recording"); const [secs, setSecs] = React.useState(0);\n  React.useEffect(() => { if (!rec) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [rec]);\n')

gen("Colour swatch picker", r'''<div role="radiogroup" aria-label={label} style={{ ...row, gap: 8, flexWrap: "wrap", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {swatches ?? colours.map((c) => <button key={c.name} type="button" role="radio" aria-checked={pick === c.name} aria-label={c.name} disabled={state === "disabled"} onClick={() => setPick(c.name)}
        style={{ ...btnReset, width: 36, height: 36, borderRadius: "50%", display: "grid", placeItems: "center", boxShadow: pick === c.name ? "0 0 0 2px var(--color-text-primary)" : undefined }}><span aria-hidden style={{ width: 28, height: 28, borderRadius: "50%", background: c.v }} /></button>)}
    </div>''', "picks a preset colour; each swatch is a named radio so colour is never the only signal.",
 {"label": '"Calendar colour"'}, "", P,
 pre='  const colours = [1, 2, 3, 4, 5, 6].map((i) => ({ name: ["Ink", "Stone", "Sage", "Clay", "Sky", "Plum"][i - 1]!, v: `var(--color-dataviz-categorical-${i})` })); const [pick, setPick] = React.useState("Ink");\n')

gen("Form section", r'''<section aria-labelledby={id} style={{ display: "grid", gridTemplateColumns: layout === "side-by-side" ? "minmax(0, 280px) 1fr" : "1fr", gap: "var(--space-stack-group)", paddingBottom: "var(--space-stack-group)", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <div style={stack("var(--space-stack-xs)")}><h2 id={id} className="heading-sm" style={{ margin: 0 }}>{title}</h2><p className="body-sm" style={{ margin: 0, ...muted }}>{description}</p></div>
      <div style={stack("var(--space-stack-md)")}>{fields}</div>
    </section>''', "groups fields under one topic; one primary action at the end of the whole form, not per section.",
 {"title": '"Business details"', "description": '"Shown on your booking page."'}, "", P, pre='  const id = React.useId();\n')

gen("Signature field", r'''<fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className="label-md" style={{ padding: 0 }}>{label}</legend>
      <div style={{ ...stone, height: 140, display: "grid", placeItems: "center", outline: state === "error" ? "1px solid var(--field-border-error)" : undefined }}>
        <canvas aria-label={`${label} pad. You can type your name instead.`} role="img" width={320} height={120} style={{ width: "100%", height: 120 }} />
        {!typed && state !== "signed" && <span aria-hidden className="body-sm" style={{ ...muted, position: "absolute" }}>{placeholder}</span>}
      </div>
      <div style={{ ...row, justifyContent: "space-between" }}>
        <label className="body-sm" style={row}>Type my name <input value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="name" className="body-md" style={{ ...fieldStyle(), height: 36, width: 200 }} /></label>
        <button type="button" onClick={() => setTyped("")} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>{clearLabel}</button>
      </div>
      <span role={state === "error" ? "alert" : undefined} className="body-sm" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "error" ? "Sign or type your name to continue" : helper}</span>
    </fieldset>''', "captures a handwritten signature with a typed-name fallback for keyboard users; Clear is always there. Not the only consent mechanism.",
 {"label": '"Signature"', "helper": '"Aisyah Rahman · 2 Dec 2026"', "clearLabel": '"Clear"', "placeholder": '"Sign here"'}, "", P, pre='  const [typed, setTyped] = React.useState("");\n')

gen("Condition builder", r'''<fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className="label-md" style={{ padding: 0 }}>Rules</legend>
      {rules.map((r, i) => <div key={i} role="group" aria-label={`Rule ${i + 1}`} style={{ ...row, flexWrap: "wrap" }}>
        {i > 0 && <span className="label-sm" style={muted}>{type === "group" ? orLabel : andLabel}</span>}
        <span className="body-md">{fieldPrefix}</span>
        <select aria-label="Operator" defaultValue={operator} className="body-md" style={{ ...fieldStyle(), width: "auto", height: 36 }}><option>{operator}</option><option>is less than</option><option>is</option></select>
        <input aria-label="Value" defaultValue={r} className="body-md" style={{ ...fieldStyle(), width: 120, height: 36 }} />
      </div>)}
      {showAdd && <button type="button" onClick={() => setRules([...rules, value])} className="label-md" style={{ ...pill(), justifySelf: "start" }}>{addIcon && <span aria-hidden style={{ display: "flex" }}>{addIcon}</span>}{addRuleLabel}</button>}
      <span aria-live="polite" className="body-sm" style={muted}>{rules.length} rule{rules.length === 1 ? "" : "s"}</span>
    </fieldset>''', "builds rules from field, operator and value rows in plain words; one group level at most.",
 {"fieldPrefix": '"Booking total"', "amount": '"RM 100"', "operator": '"is more than"', "value": '"RM 100"', "addRuleLabel": '"Add rule"', "andLabel": '"and"', "orLabel": '"or"'}, "", P,
 pre='  const [rules, setRules] = React.useState<string[]>([value ?? amount ?? ""]);\n')

gen("Seat map", r'''<div style={stack("var(--space-stack-sm)")}>
      <div role="group" aria-label="Seats" style={{ display: "grid", gridTemplateColumns: `repeat(${layout === "tables" ? 4 : 6}, 36px)`, gap: 8 }}>
        {seats.map((s) => <button key={s.id} type="button" aria-pressed={sel.includes(s.id)} disabled={s.taken} aria-label={`Seat ${s.id}${s.taken ? ", taken" : ""}`} onClick={() => setSel(sel.includes(s.id) ? sel.filter((x) => x !== s.id) : [...sel, s.id])}
          className="label-xs" style={{ ...btnReset, width: 36, height: 36, borderRadius: layout === "tables" ? "50%" : 8, background: sel.includes(s.id) ? "var(--color-text-primary)" : s.taken ? "var(--color-border-default)" : "var(--color-surface-base)", color: sel.includes(s.id) ? "var(--color-text-inverse)" : undefined, boxShadow: "inset 0 0 0 1px var(--color-border-strong)", opacity: s.taken ? 0.6 : undefined }}>{s.id}</button>)}
      </div>
      {showLegend && <ul aria-label="Legend" className="body-sm" style={{ ...row, listStyle: "none", margin: 0, padding: 0 }}><li>□ {available}</li><li>■ {selected}</li><li>▨ {taken}</li></ul>}
      <span aria-live="polite" className="body-sm">{sel.length ? `${sel.length} selected: ${sel.join(", ")}` : "No seat selected"}</span>
    </div>''', "picks spots on a plan; each seat is a named toggle, taken seats are disabled and never shown by colour alone.",
 {"available": '"Available"', "selected": '"Selected"', "taken": '"Taken"'}, "", P,
 pre='  const seats = Array.from({ length: 12 }, (_, i) => ({ id: `A${i + 1}`, taken: i % 5 === 2 })); const [sel, setSel] = React.useState<string[]>([]);\n')

gen("Rich text editor", r'''<div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <span id={`${id}-l`} className="label-md">{label}</span>
      <div style={{ ...card, padding: 0 }}>
        <div role="toolbar" aria-label="Formatting" style={{ ...row, gap: 4, padding: 6, borderBottom: "1px solid var(--color-border-subtle)" }}>
          {["Bold", "Italic", "Bulleted list", "Link"].map((t) => <button key={t} type="button" aria-pressed={fmt.includes(t)} disabled={state === "disabled"} onClick={() => setFmt(fmt.includes(t) ? fmt.filter((x) => x !== t) : [...fmt, t])} className="label-sm" style={{ ...pill(fmt.includes(t)), height: 28 }}>{t}</button>)}
        </div>
        <div role="textbox" aria-multiline="true" aria-labelledby={`${id}-l`} aria-describedby={`${id}-h`} contentEditable={state !== "disabled"} suppressContentEditableWarning tabIndex={0} className="body-md" style={{ minHeight: 120, padding: "var(--space-inset-md)" }}>{content}</div>
      </div>
      <span id={`${id}-h`} className="body-sm" style={muted}>{helper}</span>
    </div>''', "formatted long text with a labelled toolbar of toggles and a multi-line textbox; autosave status in the helper.",
 {"label": '"Notes"', "content": '"Client prefers a quieter chair by the window."', "helper": '"Saved just now"'}, "", P,
 pre='  const id = React.useId(); const [fmt, setFmt] = React.useState<string[]>([]);\n')

gen("Transfer list", r'''<div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "var(--space-inline-md)", alignItems: "center", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {[["Not offered online", left, setLeft], ["Offered online", right, setRight]].map(([title, items], side) => <fieldset key={String(title)} disabled={state === "disabled"} style={{ ...card, margin: 0 }}>
        <legend className="label-md">{String(title)}{showCounts && ` (${(items as string[]).length})`}</legend>
        {(items as string[]).map((it) => <label key={it} className="body-md" style={{ ...row, minHeight: 36 }}><input type="checkbox" checked={pick.includes(it)} onChange={() => setPick(pick.includes(it) ? pick.filter((x) => x !== it) : [...pick, it])} />{it}</label>)}
      </fieldset>)}
      <div style={{ ...stack("var(--space-stack-sm)"), gridColumn: 2, gridRow: 1 }}>
        <button type="button" disabled={state === "disabled"} onClick={() => { setRight([...right, ...left.filter((x) => pick.includes(x))]); setLeft(left.filter((x) => !pick.includes(x))); setPick([]); }} className="label-md" style={pill()}>Move right</button>
        <button type="button" disabled={state === "disabled"} onClick={() => { setLeft([...left, ...right.filter((x) => pick.includes(x))]); setRight(right.filter((x) => !pick.includes(x))); setPick([]); }} className="label-md" style={pill()}>Move left</button>
      </div>
    </div>''', "moves items between two named lists with checkboxes and Move buttons (never drag only); counts stay live.",
 {}, "", P, pre='  const [left, setLeft] = React.useState(["Haircut", "Beard trim"]); const [right, setRight] = React.useState(["Colour"]); const [pick, setPick] = React.useState<string[]>([]);\n')

gen("Mention input", r'''<div style={{ ...stack("var(--space-stack-sm)"), position: "relative" }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <textarea id={id} rows={3} defaultValue={`${textBefore}@${textAfter}`} aria-describedby={`${id}-h`} className="body-md" style={{ ...fieldStyle(), height: "auto", padding: 12 }} />
      <span aria-live="polite" className="one-sr-only">{state === "suggesting" ? "2 people match. Use arrow keys to choose." : ""}</span>
      {state === "suggesting" && <ul id={`${id}-l`} role="listbox" aria-label="People" style={{ ...card, listStyle: "none", margin: 0, padding: 4, boxShadow: "var(--elevation-2)" }}>
        {[["Lim Wei Ling", "Stylist"], ["Muthu Kumar", "Manager"]].map(([n, r]) => <li key={n} role="option" aria-selected={false} className="body-md" style={{ padding: "8px 12px" }}>{n} <span style={muted}>· {r}</span></li>)}</ul>}
      <span id={`${id}-h`} className="body-sm" style={muted}>{helper}</span>
    </div>''', "writes a note and tags a teammate with @; suggestions show the role so the right person is picked.",
 {"label": '"Internal note"', "helper": '"Only your team can see this"', "textBefore": '"Can "', "textAfter": '"Lim check the colour?"'}, "", P, pre='  const id = React.useId();\n')

gen("Colour picker", r'''<div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <div style={row}>
        <input id={id} type="color" value={hex} disabled={state === "disabled"} onChange={(e) => setHex(e.target.value)} style={{ width: 44, height: 44, border: 0, background: "transparent" }} />
        <label className="body-sm" style={row}>{hexLabel}<input value={hex} disabled={state === "disabled"} onChange={(e) => setHex(e.target.value)} className="body-md" style={{ ...fieldStyle(), width: 120, height: 36 }} /></label>
      </div>
      <span aria-live="polite" className="body-sm" style={muted}>{value}</span>
    </div>''', "chooses a custom accent colour (native colour input plus a hex field). Warn when contrast against white or black drops under 3:1.",
 {"label": '"Booking page accent"', "value": '"Contrast checked against white"', "hexLabel": '"Hex"', "hexValue": '"#1F6F5C"'}, "", P, pre='  const id = React.useId(); const [hex, setHex] = React.useState(hexValue ?? "#1F6F5C");\n')

gen("Inline edit", r'''<div style={stack("var(--space-stack-xs)")}>
      <span id={`${id}-l`} className="label-sm" style={muted}>{label}</span>
      {editing ? <input autoFocus aria-labelledby={`${id}-l`} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { setSaved(draft); setEditing(false); setMsg("Saved"); } if (e.key === "Escape") { setDraft(saved); setEditing(false); } }} className="body-lg" style={{ ...fieldStyle(), height: 40 }} />
        : <div style={row}><span className="body-lg">{saved}</span><button type="button" aria-label={`Edit ${label}`} onClick={() => setEditing(true)} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>Edit</button></div>}
      <span aria-live="polite" className="body-sm" style={muted}>{state === "saving" ? status : msg}</span>
    </div>''', "changes one value in place: Enter saves, Escape cancels, a quiet Saved confirms. Use a form when a value needs several fields.",
 {"label": '"Business name"', "value": '"Seri Studio"', "fieldValue": '"Seri Studio"', "status": '"Saving…"'}, "", P,
 pre='  const id = React.useId(); const [editing, setEditing] = React.useState(state === "edit"); const [saved, setSaved] = React.useState(value ?? ""); const [draft, setDraft] = React.useState(fieldValue ?? value ?? ""); const [msg, setMsg] = React.useState("");\n')

gen("Filter bar", r'''<div role="search" aria-label="Filter" style={{ ...row, flexWrap: "wrap" }}>
      <input type="search" aria-label="Search" placeholder="Search bookings" className="body-md" style={{ ...fieldStyle(), width: 220, height: 36, borderRadius: "var(--radius-pill)" }} />
      {filters ?? ["Today", "Unpaid"].map((f) => <button key={f} type="button" aria-pressed={on.includes(f)} onClick={() => setOn(on.includes(f) ? on.filter((x) => x !== f) : [...on, f])} className="label-md" style={pill(on.includes(f))}>{f}</button>)}
      {on.length > 0 && <button type="button" onClick={() => setOn([])} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>Clear all</button>}
      <span aria-live="polite" className="body-sm" style={{ marginLeft: "auto", ...muted }}>{resultCount}</span>
    </div>''', "searches and narrows a list, shows applied filters, a live result count and one-tap Clear all.",
 {"resultCount": '"24 bookings"'}, "", P, pre='  const [on, setOn] = React.useState<string[]>(["Today"]);\n')

gen("Date range picker", r'''<fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className="label-md" style={{ padding: 0 }}>Dates</legend>
      <div style={{ ...row, flexWrap: "wrap" }}>
        {mode !== "range" && mode !== "date-and-time" ? null : null}
        <label className="body-sm" style={stack("var(--space-stack-xs)")}>Depart<input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="body-md" style={{ ...fieldStyle(), height: 40 }} /></label>
        {mode !== "date-and-time" && <label className="body-sm" style={stack("var(--space-stack-xs)")}>Return<input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} className="body-md" style={{ ...fieldStyle(), height: 40 }} /></label>}
        {mode !== "range" && <label className="body-sm" style={stack("var(--space-stack-xs)")}>Time<input type="time" defaultValue="09:00" className="body-md" style={{ ...fieldStyle(), height: 40 }} /></label>}
      </div>
      {showSummary && <span aria-live="polite" className="body-sm" style={muted}>{nights > 0 ? `${startDay} to ${endDay} · ${nights} night${nights === 1 ? "" : "s"}` : startDay}</span>}
    </fieldset>''', "picks a start and end date (and times) in typed date fields; the range and its length are said in words.",
 {"startDay": '"Fri 12 Dec"', "endDay": '"Sun 14 Dec"'}, "", P,
 pre='  const [from, setFrom] = React.useState("2026-12-12"); const [to, setTo] = React.useState("2026-12-14"); const nights = Math.round((Date.parse(to) - Date.parse(from)) / 864e5);\n')

gen("Wheel picker", r'''<fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className={showTitle ? "label-md" : "one-sr-only"} style={{ padding: 0 }}>{type === "date" ? "Date of birth" : "Time"}</legend>
      <div style={{ ...row, justifyContent: "center", ...stone }}>
        {cols.map((c) => <select key={c.name} aria-label={c.name} size={3} defaultValue={c.opts[1]} className="numeric-md" style={{ border: 0, background: "transparent", textAlign: "center", overflowY: "auto" }}>{c.opts.map((o) => <option key={o}>{o}</option>)}</select>)}
      </div>
    </fieldset>''', "picks a time or date on a phone with scrolling columns (each a labelled list); matches the device's 12 or 24-hour setting. Use Date picker or Time picker on desktop.",
 {}, "", P,
 pre='  const n = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i).padStart(2, "0"));\n  const cols = type === "date" ? [{ name: "Day", opts: n(1, 31) }, { name: "Month", opts: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] }, { name: "Year", opts: n(1940, 2010).reverse() }]\n    : type === "24-hour" ? [{ name: "Hour", opts: n(0, 23) }, { name: "Minute", opts: n(0, 59) }] : [{ name: "Hour", opts: n(1, 12) }, { name: "Minute", opts: n(0, 59) }, { name: "AM or PM", opts: ["AM", "PM"] }];\n')

gen("Input group", r'''<div role="group" aria-labelledby={`${id}-l`} style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <span id={`${id}-l`} className="label-md">{label}</span>
      <div style={{ display: "flex", flexDirection: type === "pair-vertical" ? "column" : "row", ...fieldStyle(), padding: 0, height: "auto", overflow: "hidden" }}>
        {(type === "prefix" || type === "both") && <span aria-hidden className="body-lg" style={{ padding: "0 12px", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{prefix}</span>}
        <input aria-labelledby={`${id}-l`} aria-describedby={prefix || suffix ? `${id}-a` : undefined} disabled={state === "disabled"} className="body-lg" style={{ flex: 1, border: 0, padding: "0 12px", height: "var(--field-height)", background: "transparent" }} />
        {(type === "pair-horizontal" || type === "pair-vertical") && <input aria-label={secondLabel} disabled={state === "disabled"} className="body-lg" style={{ flex: 1, border: 0, borderLeft: type === "pair-horizontal" ? "1px solid var(--field-border)" : undefined, borderTop: type === "pair-vertical" ? "1px solid var(--field-border)" : undefined, padding: "0 12px", height: "var(--field-height)", background: "transparent" }} />}
        {(type === "suffix" || type === "both") && <span aria-hidden className="body-lg" style={{ padding: "0 12px", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{suffix}</span>}
      </div>
      <span id={`${id}-a`} className="one-sr-only">{[prefix, suffix].filter(Boolean).join(" ")}</span>
    </div>''', "attaches fixed words to a field (https://, RM, minutes) or joins two fields answered together; the fixed words are part of the accessible description.",
 {"label": '"Booking link"', "prefix": '"https://"', "suffix": '"minutes"', "secondLabel": '"Second value"'}, "  label?: string;\n  prefix?: string;\n  suffix?: string;\n  secondLabel?: string;", P, pre='  const id = React.useId();\n')

gen("File field", r'''<div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <div style={{ ...fieldStyle(state === "error" ? "e" : undefined), display: "flex", alignItems: "center", gap: 8, padding: "0 4px 0 12px" }}>
        <span className="body-md" style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", ...(name ? {} : muted) }}>{name || "No file chosen"}</span>
        <input id={id} type="file" disabled={state === "disabled"} aria-invalid={state === "error" ? true : undefined} aria-describedby={`${id}-n`} onChange={(e) => setName(e.target.files?.[0]?.name ?? "")} className="one-sr-only" />
        <label htmlFor={id} className="label-md" style={{ ...pill(), cursor: "pointer" }}>Choose file</label>
      </div>
      <span id={`${id}-n`} role={state === "error" ? "alert" : undefined} className="body-sm" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "error" ? "That file is over 10 MB" : "PDF, up to 10 MB"}</span>
    </div>''', "picks one file inside a form at text-field height; allowed types and size are said first, and why a file was rejected.",
 {"label": '"Business licence"'}, "", P, pre='  const id = React.useId(); const [name, setName] = React.useState(state === "selected" ? "licence-2026.pdf" : "");\n')

gen("Avatar upload", r'''<div role="group" aria-label={label} style={row}>
      <span aria-hidden style={{ width: 64, height: 64, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", overflow: "hidden" }} className="label-lg">{url ? <img src={url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : "SS"}</span>
      <div style={stack("var(--space-stack-xs)")}>
        <div style={row}><label className="label-md" style={{ ...pill(), cursor: "pointer" }}>Upload<input type="file" accept="image/*" className="one-sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setUrl(URL.createObjectURL(f)); setMsg("Photo uploaded"); } }} /></label>
          {url && <button type="button" onClick={() => { setUrl(""); setMsg("Photo removed"); }} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>Remove</button>}</div>
        <span aria-live="polite" className="body-sm" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "error" ? "Use a JPG or PNG under 5 MB" : state === "uploading" ? "Uploading…" : msg || "JPG or PNG, at least 400 × 400"}</span>
      </div>
    </div>''', "adds, replaces or removes a profile photo or logo with a preview; format and minimum size are stated before upload.",
 {"label": '"Profile photo"'}, "", P, pre='  const [url, setUrl] = React.useState(""); const [msg, setMsg] = React.useState("");\n')

gen("Theme toggle", r'''<div role="radiogroup" aria-label="Theme" style={{ display: "inline-flex", gap: 2, padding: 2, borderRadius: "var(--radius-pill)", background: "var(--color-surface-sunken)", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {(["light", "dark", "system"] as const).map((v) => <button key={v} type="button" role="radio" aria-checked={pick === v} disabled={state === "disabled"} onClick={() => { setPick(v); onChange?.(v); }}
        className="label-sm" style={{ ...btnReset, height: 32, padding: "0 12px", borderRadius: "var(--radius-pill)", background: pick === v ? "var(--color-surface-base)" : "transparent", boxShadow: pick === v ? "var(--elevation-1)" : undefined }}>{v === "light" ? "Light" : v === "dark" ? "Dark" : "System"}</button>)}
    </div>''', "picks Light, Dark or the device setting (a radiogroup with named options); remember the choice per device.",
 {}, '  onChange?: (v: "light" | "dark" | "system") => void;', P, pre='  const [pick, setPick] = React.useState(value);\n')

finish("wave4_inputs")
