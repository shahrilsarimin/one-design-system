import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = 'import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";\nimport { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";\n'
T = {"title": '"Bookings this week"', "meta": '"Mon 1 Dec to Sun 7 Dec"'}
def t(title, meta=None):
    d = {"title": f'"{title}"'}
    if meta: d["meta"] = f'"{meta}"'
    return d

gen("Area chart", r'''<ChartFrame title={title} meta={meta} summary={`Bookings rise through the week to a peak of 56 on Saturday${type === "stacked" ? ", walk-ins add 4 to 12 a day" : ""}.`} data={rows(days, type === "stacked" ? { Online: bookings, "Walk-in": walk } : { Bookings: bookings })}>
      <Grid max={max} /><XLabels labels={days} />
      {type === "stacked" && <path d={area(bookings.map((b, i) => b + walk[i]), max, bookings)} fill={series[1]} opacity={0.5} />}
      <path d={area(bookings, max)} fill={series[0]} opacity={0.35} /><path d={line(bookings, max)} fill="none" stroke={series[0]} strokeWidth={2} />
    </ChartFrame>''', "a trend over time where the size of the total matters; stacked shows parts of it. Never more than 3 stacked series.",
 t("Bookings this week", "Online and walk-in"), "", P, pre='  const walk = [4, 6, 5, 8, 10, 12, 7]; const max = 80;\n')

gen("Stacked bar chart", r'''<ChartFrame title={title} meta={meta} summary="Haircuts are the largest share every day; colour bookings peak on Saturday." data={rows(days, { Haircut: a, Colour: b, Treatment: c })}>
      <Grid max={max} fmt={(v) => mode === "100pct" ? `${Math.round((v / max) * 100)}%` : String(Math.round(v))} /><XLabels labels={days} bands />
      {days.map((d, i) => { const vals = [a[i], b[i], c[i]]; const tot = vals.reduce((s, v) => s + v, 0); const bw = bandW(7) * (mode === "grouped" ? 0.8 : 0.6); let acc = 0;
        return <g key={d}>{vals.map((v, k) => { const vv = mode === "100pct" ? (v / tot) * max : v;
          if (mode === "grouped") { const w = bw / 3; return <rect key={k} x={band(i, 7) - bw / 2 + k * w} y={yAt(v, max)} width={w - 2} height={H - PAD.b - yAt(v, max)} rx={2} fill={series[k]} />; }
          const y0 = yAt(acc, max); acc += vv; const y1 = yAt(acc, max); return <rect key={k} x={band(i, 7) - bw / 2} y={y1} width={bw} height={y0 - y1} fill={series[k]} stroke="var(--color-surface-base)" strokeWidth={1} />; })}</g>; })}
    </ChartFrame>''', "parts of a total across categories: stacked for totals, grouped to compare parts, 100% for share. Up to 4 segments.",
 t("Bookings by service", "This week"), "", P, pre='  const a = [10, 12, 11, 15, 20, 26, 17], b = [5, 8, 6, 9, 14, 20, 11], c = [3, 4, 4, 6, 8, 10, 6]; const max = mode === "grouped" ? 30 : 60;\n')

gen("Combo chart", r'''<ChartFrame title={title} meta={meta} summary={type === "target-vs-actual" ? "Bookings beat the daily target on 4 of 7 days, missing on Monday to Wednesday." : "Revenue follows bookings; average spend rises at the weekend."} data={rows(days, type === "target-vs-actual" ? { Bookings: bookings, Target: target } : { Bookings: bookings, "Avg spend (RM)": spend })}>
      <Grid max={60} /><XLabels labels={days} bands />
      {bookings.map((v, i) => <rect key={i} x={band(i, 7) - bandW(7) * 0.3} y={yAt(v, 60)} width={bandW(7) * 0.6} height={H - PAD.b - yAt(v, 60)} rx={3} fill={series[0]} />)}
      {type === "target-vs-actual" ? target.map((v, i) => <line key={i} x1={band(i, 7) - bandW(7) * 0.4} x2={band(i, 7) + bandW(7) * 0.4} y1={yAt(v, 60)} y2={yAt(v, 60)} stroke="var(--color-text-primary)" strokeWidth={2} />)
        : <path d={spend.map((v, i) => `${i ? "L" : "M"}${band(i, 7)},${yAt(v, 120)}`).join(" ")} fill="none" stroke={series[1]} strokeWidth={2} />}
    </ChartFrame>''', "two related measures in one chart (bars plus a line, or bars against a target); label both axes, never two unrelated scales.",
 t("Bookings and spend", "This week"), "", P, pre='  const target = [25, 25, 25, 30, 35, 45, 30]; const spend = [62, 58, 60, 70, 82, 96, 74];\n')

gen("Scatter plot", r'''<ChartFrame title={title} meta={meta} summary="Longer services earn more; colour is the clear outlier at RM 180 for 120 minutes." data={pts.map((p) => ({ Service: p[0], Minutes: p[1], "Price (RM)": p[2], Bookings: p[3] }))}>
      <Grid max={200} />
      <g aria-hidden>{[0, 30, 60, 90, 120].map((m) => <text key={m} x={PAD.l + (m / 120) * (W - PAD.l - PAD.r)} y={H - 6} textAnchor="middle" fontSize={11} fill={axis}>{m}m</text>)}</g>
      {pts.map((p) => <circle key={p[0] as string} cx={PAD.l + ((p[1] as number) / 120) * (W - PAD.l - PAD.r)} cy={yAt(p[2] as number, 200)} r={type === "bubble" ? 4 + (p[3] as number) / 6 : 5} fill={series[0]} fillOpacity={type === "bubble" ? 0.5 : 0.9} stroke={series[0]} />)}
    </ChartFrame>''', "the relationship between two measures; bubble adds a third as size. Label outliers, not every point.",
 t("Price against duration", "All services"), "", P, pre='  const pts: (string | number)[][] = [["Beard trim", 20, 25, 30], ["Haircut", 45, 45, 60], ["Wash and style", 40, 55, 22], ["Treatment", 60, 90, 18], ["Highlights", 90, 150, 12], ["Colour", 120, 180, 20]];\n')

gen("Histogram", r'''<ChartFrame title={title} summary="Most bookings are made 1 to 3 days ahead; very few on the same day." data={bins.map((b, i) => ({ "Days ahead": b, [type === "density" ? "Share" : "Bookings"]: type === "density" ? `${Math.round((counts[i] / total) * 100)}%` : counts[i] }))}>
      <Grid max={type === "density" ? 40 : 80} fmt={(v) => type === "density" ? `${Math.round(v)}%` : String(Math.round(v))} /><XLabels labels={bins} bands />
      {counts.map((c, i) => { const v = type === "density" ? (c / total) * 100 : c; const m = type === "density" ? 40 : 80; return <rect key={i} x={PAD.l + i * bandW(bins.length) + 1} y={yAt(v, m)} width={bandW(bins.length) - 2} height={H - PAD.b - yAt(v, m)} fill={series[0]} />; })}
    </ChartFrame>''', "how values are distributed across ranges; bars touch because bins are continuous.",
 t("How far ahead people book"), "", P, pre='  const bins = ["0", "1", "2", "3", "4–7", "8–14", "15+"]; const counts = [12, 64, 58, 41, 30, 14, 6]; const total = counts.reduce((a, b) => a + b, 0);\n')

gen("Waterfall", r'''<ChartFrame title={title} meta={meta} summary="Gross sales of RM 12,400 end as RM 11,850 net: refunds and card fees take RM 950, tips add RM 400." data={steps.map((s) => ({ Step: s[0], "Amount (RM)": s[1] }))}>
      <Grid max={14000} fmt={(v) => `${Math.round(v / 1000)}k`} /><XLabels labels={steps.map((s) => (s[0] as string).split(" ")[0])} bands />
      {(() => { let acc = 0; return steps.map((s, i) => { const v = s[1] as number; const total = i === 0 || i === steps.length - 1; const from = total ? 0 : acc; const to = total ? v : acc + v; if (!total) acc += v; else acc = v;
        return <rect key={i} x={band(i, steps.length) - bandW(steps.length) * 0.3} y={yAt(Math.max(from, to), 14000)} width={bandW(steps.length) * 0.6} height={Math.abs(yAt(from, 14000) - yAt(to, 14000))} fill={total ? "var(--color-text-primary)" : v < 0 ? series[3] : series[0]} />; }); })()}
    </ChartFrame>''', "how a starting value becomes an end value through gains and losses; totals are solid, steps float.",
 t("Where November's money went", "Gross to net"), "", P, pre='  const steps: (string | number)[][] = [["Gross sales", 12400], ["Refunds", -650], ["Card fees", -300], ["Tips", 400], ["Net sales", 11850]];\n')

gen("Gauge", r'''<ChartFrame title={title} meta={meta} summary={`Chair occupancy is ${v}% today, above the 70% target.`} data={[{ Measure: "Occupancy", Value: `${v}%`, Target: "70%" }]} height={140} width={240}>
      {type === "arc" ? <g><path d="M30 120 A90 90 0 0 1 210 120" fill="none" stroke="var(--color-surface-sunken)" strokeWidth={18} strokeLinecap="round" />
        <path d="M30 120 A90 90 0 0 1 210 120" fill="none" stroke={series[0]} strokeWidth={18} strokeLinecap="round" pathLength={100} strokeDasharray={`${v} 100`} />
        <text x={120} y={112} textAnchor="middle" fontSize={32} fontWeight={300} fill="var(--color-text-primary)">{v}%</text></g>
      : <g><rect x={20} y={56} width={200} height={16} rx={8} fill="var(--color-surface-sunken)" /><rect x={20} y={56} width={2 * v} height={16} rx={8} fill={series[0]} /><line x1={160} x2={160} y1={48} y2={80} stroke="var(--color-text-primary)" strokeWidth={2} /><text x={20} y={40} fontSize={24} fill="var(--color-text-primary)">{v}%</text></g>}
    </ChartFrame>''', "one value against a fixed range; say the number and the target in text, use sparingly.",
 t("Chair occupancy", "Today"), "", P, pre='  const v = 78;\n')

gen("Bullet chart", r'''<ChartFrame title={title} meta={meta} summary="December revenue is RM 8,200 against a RM 10,000 target, in the good range." data={[{ Measure: "Revenue", Actual: "RM 8,200", Target: "RM 10,000" }]} height={type === "vertical" ? 200 : 72} width={type === "vertical" ? 120 : 480}>
      {type === "horizontal" ? <g>{[[100, "var(--color-surface-sunken)"], [80, "var(--color-dataviz-grid)"], [60, "var(--color-border-default)"]].map(([p, c]) => <rect key={p as number} x={0} y={16} width={(p as number) * 4.6} height={40} fill={c as string} />)}<rect x={0} y={28} width={82 * 4.6} height={16} fill="var(--color-text-primary)" /><line x1={460} x2={460} y1={10} y2={62} stroke="var(--color-text-primary)" strokeWidth={3} /></g>
      : <g>{[[100, "var(--color-surface-sunken)"], [80, "var(--color-dataviz-grid)"]].map(([p, c]) => <rect key={p as number} x={30} y={200 - (p as number) * 1.9} width={60} height={(p as number) * 1.9} fill={c as string} />)}<rect x={50} y={200 - 82 * 1.9} width={20} height={82 * 1.9} fill="var(--color-text-primary)" /><line x1={24} x2={96} y1={10} y2={10} stroke="var(--color-text-primary)" strokeWidth={3} /></g>}
    </ChartFrame>''', "progress toward a target with qualitative ranges in one compact bar; say actual and target in text.",
 t("December revenue", "Target RM 10,000"), "", P)

gen("Calendar heatmap", r'''<ChartFrame title={title} summary="Busiest days are Saturdays; Mondays are consistently quiet." data={vals.map((v, i) => ({ Day: i + 1, Bookings: v }))} height={type === "month" ? 160 : 120}>
      {vals.map((v, i) => { const s = type === "month" ? 26 : 12; const col = type === "month" ? i % 7 : Math.floor(i / 7); const r = type === "month" ? Math.floor(i / 7) : i % 7; return <rect key={i} x={PAD.l + col * (s + 3)} y={8 + r * (s + 3)} width={s} height={s} rx={3} fill={series[0]} fillOpacity={0.12 + (v / 56) * 0.88} />; })}
      {type === "month" && days.map((d, i) => <text key={d} aria-hidden x={PAD.l + i * 29 + 13} y={6} textAnchor="middle" fontSize={10} fill={axis}>{d[0]}</text>)}
    </ChartFrame>''', "activity per day across a month or year; shade shows amount, the table gives exact numbers.",
 t("Bookings per day", ), "", P, pre='  const n = type === "month" ? 31 : 7 * 26; const vals = Array.from({ length: n }, (_, i) => [18, 24, 21, 30, 42, 56, 34][i % 7] - ((i * 7) % 11));\n')

gen("Treemap", r'''<ChartFrame title={title} meta={meta} summary="Colour earns the most revenue at 38%, then haircuts at 27%." data={items.map((it) => ({ Service: it[0], Group: it[2], "Revenue (RM)": it[1] }))}>
      {(() => { let x = 0; const tot = items.reduce((s, it) => s + (it[1] as number), 0); return items.map((it, i) => { const w = ((it[1] as number) / tot) * W; const r = <g key={i}><rect x={x + 1} y={1} width={w - 2} height={H - 2} rx={4} fill={series[type === "grouped" ? (it[2] === "Hair" ? 0 : 2) : i]} /><text x={x + 8} y={20} fontSize={12} fill="var(--color-text-inverse)">{w > 60 ? it[0] : ""}</text></g>; x += w; return r; }); })()}
    </ChartFrame>''', "parts of a whole by area when there are many; label the big ones, the table lists all.",
 t("Revenue by service", "November"), "", P, pre='  const items: (string | number)[][] = [["Colour", 4700, "Hair"], ["Haircut", 3350, "Hair"], ["Treatment", 2100, "Care"], ["Highlights", 1500, "Hair"], ["Nails", 750, "Care"]];\n')

gen("Radar", r'''<ChartFrame title={title} meta={meta} summary="Seri Studio scores highest on punctuality and lowest on price; last quarter was weaker on response time." data={axes.map((a, i) => ({ Measure: a, "This quarter": now[i], ...(type === "compare" ? { "Last quarter": prev[i] } : {}) }))} width={240} height={220}>
      {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={pts(axes.map(() => 5 * r))} fill="none" stroke={grid} />)}
      {axes.map((a, i) => { const [x, y] = pt(i, 5.9); return <text key={a} aria-hidden x={x} y={y} textAnchor="middle" fontSize={10} fill={axis}>{a}</text>; })}
      {type === "compare" && <polygon points={pts(prev)} fill={series[1]} fillOpacity={0.2} stroke={series[1]} />}
      <polygon points={pts(now)} fill={series[0]} fillOpacity={0.3} stroke={series[0]} strokeWidth={2} />
    </ChartFrame>''', "several measures of one thing on shared scales; at most 2 shapes, and only when the measures share a scale.",
 t("Customer ratings", "Out of 5"), "", P, pre='  const axes = ["Quality", "Price", "Punctual", "Response", "Cleanliness"]; const now = [4.8, 3.9, 4.9, 4.4, 4.7]; const prev = [4.6, 3.8, 4.7, 3.6, 4.5];\n  const pt = (i: number, v: number) => { const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2; return [120 + Math.cos(a) * v * 17, 112 + Math.sin(a) * v * 17]; }; const pts = (vs: number[]) => vs.map((v, i) => pt(i, v).join(",")).join(" ");\n')

gen("Box plot", r'''<ChartFrame title={title} meta={meta} summary="Colour appointments vary most, from 80 to 150 minutes; haircuts are consistent." data={boxes.map((b) => ({ Service: b[0], Min: b[1], Q1: b[2], Median: b[3], Q3: b[4], Max: b[5] }))}>
      <Grid max={160} fmt={(v) => `${Math.round(v)}m`} /><XLabels labels={boxes.map((b) => b[0] as string)} bands />
      {boxes.map((b, i) => { const [, mn, q1, md, q3, mx] = b as number[]; const cx = band(i, boxes.length); return <g key={i} stroke="var(--color-text-primary)"><line x1={cx} x2={cx} y1={yAt(mn, 160)} y2={yAt(mx, 160)} /><rect x={cx - 24} y={yAt(q3, 160)} width={48} height={yAt(q1, 160) - yAt(q3, 160)} fill={series[0]} fillOpacity={0.4} /><line x1={cx - 24} x2={cx + 24} y1={yAt(md, 160)} y2={yAt(md, 160)} strokeWidth={2} /></g>; })}
    </ChartFrame>''', "spread and median of a measure across groups; the table gives the five numbers for each.",
 t("Appointment length", "Minutes, November"), "", P, pre='  const boxes: (string | number)[][] = [["Haircut", 35, 40, 45, 50, 60], ["Colour", 80, 100, 115, 130, 150], ["Treatment", 45, 55, 60, 70, 85], ["Trim", 15, 18, 20, 24, 30]];\n')

gen("Sankey", r'''<ChartFrame title={title} meta={meta} summary="Of 1,000 visits, 420 started a booking and 310 paid a deposit; most drop-off happens at service choice." data={flows.map((f) => ({ From: f[0], To: f[1], People: f[2] }))}>
      {cols.map((c, ci) => c.map((n, ni) => <g key={n[0] as string}><rect x={20 + ci * 200} y={n[1] as number} width={14} height={n[2] as number} fill={ci === 2 && ni > 0 ? series[3] : series[0]} /><text x={ci === 2 ? 20 + ci * 200 - 4 : 20 + ci * 200 + 18} y={(n[1] as number) + 14} textAnchor={ci === 2 ? "end" : "start"} fontSize={11} fill="var(--color-text-primary)">{n[0]}</text></g>))}
      <path d="M34 10 C134 10 134 10 220 10 L220 94 C134 94 134 94 34 94 Z" fill={series[0]} fillOpacity={0.25} />
      <path d="M34 94 C134 94 134 120 220 120 L220 190 C134 190 134 190 34 190 Z" fill={series[3]} fillOpacity={0.2} />
      <path d="M234 10 C334 10 334 10 420 10 L420 72 C334 72 334 72 234 72 Z" fill={series[0]} fillOpacity={0.25} />
      <path d="M234 72 C334 72 334 80 420 80 L420 102 C334 102 334 94 234 94 Z" fill={series[3]} fillOpacity={0.2} />
    </ChartFrame>''', "how quantities flow and split between stages; label each node with its count, the table lists every flow.",
 t("From visit to deposit", "November"), "", P, pre='''  const flows: (string | number)[][] = [["Visit", "Started booking", 420], ["Visit", "Left", 580], ["Started booking", "Paid deposit", 310], ["Started booking", "Abandoned", 110]];
  const cols: (string | number)[][][] = [[["Visits 1,000", 10, 180]], [["Started 420", 10, 84], ["Left 580", 120, 70]], [["Paid 310", 10, 62], ["Abandoned 110", 80, 22]]];
''')

gen("Gantt", r'''<ChartFrame title={title} meta={meta} summary="Salon refit runs 6 weeks; electrical work overlaps painting in week 3." data={tasks.map((t) => ({ Task: t[0], Start: `${unit} ${t[1]}`, Length: `${t[2]} ${unit.toLowerCase()}s` }))}>
      <g aria-hidden>{Array.from({ length: span }, (_, i) => <text key={i} x={120 + i * ((W - 128) / span)} y={12} fontSize={10} fill={axis}>{unit[0]}{i + 1}</text>)}</g>
      {tasks.map((t, i) => <g key={t[0] as string}><text x={0} y={36 + i * 32} fontSize={12} fill="var(--color-text-primary)">{t[0]}</text><rect x={120 + ((t[1] as number) - 1) * ((W - 128) / span)} y={24 + i * 32} width={(t[2] as number) * ((W - 128) / span) - 4} height={18} rx={4} fill={series[i % 4]} /></g>)}
    </ChartFrame>''', "tasks over time with overlaps; each bar's start and length are also in the table.",
 t("Salon refit plan", "December to January"), "", P, pre='  const unit = type === "days" ? "Day" : "Week"; const span = type === "days" ? 14 : 6; const tasks: (string | number)[][] = type === "days" ? [["Strip out", 1, 3], ["Electrical", 3, 4], ["Painting", 6, 4], ["Fit chairs", 10, 3]] : [["Strip out", 1, 1], ["Electrical", 2, 2], ["Painting", 3, 2], ["Fit chairs", 5, 2]];\n')

gen("Candlestick", r'''<ChartFrame title={title} meta={meta} summary="The share price rose 4 of 7 days, closing the week at RM 2.48." data={days.map((d, i) => ({ Day: d, Open: c[i][0], High: c[i][1], Low: c[i][2], Close: c[i][3] }))}>
      <Grid max={2.6} min={2.2} fmt={(v) => v.toFixed(2)} /><XLabels labels={days} bands />
      {c.map(([o, h, l, cl], i) => { const up = cl >= o; const cx = band(i, 7); const col = up ? "var(--color-feedback-success-icon)" : "var(--color-feedback-error-icon)";
        return type === "ohlc" ? <g key={i} stroke={col} strokeWidth={2}><line x1={cx} x2={cx} y1={yAt(h, 2.6, 2.2)} y2={yAt(l, 2.6, 2.2)} /><line x1={cx - 8} x2={cx} y1={yAt(o, 2.6, 2.2)} y2={yAt(o, 2.6, 2.2)} /><line x1={cx} x2={cx + 8} y1={yAt(cl, 2.6, 2.2)} y2={yAt(cl, 2.6, 2.2)} /></g>
        : <g key={i}><line x1={cx} x2={cx} y1={yAt(h, 2.6, 2.2)} y2={yAt(l, 2.6, 2.2)} stroke={col} /><rect x={cx - 10} y={yAt(Math.max(o, cl), 2.6, 2.2)} width={20} height={Math.max(2, Math.abs(yAt(o, 2.6, 2.2) - yAt(cl, 2.6, 2.2)))} fill={up ? col : "var(--color-surface-base)"} stroke={col} /></g>; })}
    </ChartFrame>''', "open, high, low and close per period for prices; rise and fall use shape as well as colour (filled up, hollow down).",
 t("SERI share price", "This week"), "", P, pre='  const c = [[2.32, 2.36, 2.28, 2.34], [2.34, 2.4, 2.33, 2.38], [2.38, 2.39, 2.3, 2.31], [2.31, 2.42, 2.3, 2.41], [2.41, 2.47, 2.4, 2.45], [2.45, 2.46, 2.38, 2.4], [2.4, 2.5, 2.39, 2.48]];\n')

gen("Chart legend", r'''<ul aria-label="Chart series" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: layout === "vertical" ? "column" : "row", flexWrap: "wrap", gap: layout === "vertical" ? 6 : 16 }}>
      {items ?? names.map((n, i) => <li key={n}><button type="button" aria-pressed={!off.includes(n)} onClick={() => setOff(off.includes(n) ? off.filter((x) => x !== n) : [...off, n])} className="label-sm" style={{ ...btnReset, ...row, gap: 6, minHeight: 32, opacity: off.includes(n) ? 0.45 : 1 }}><span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: series[i] }} />{n}{off.includes(n) && <span className="one-sr-only">, hidden</span>}</button></li>)}
    </ul>''', "names each series next to its colour; items toggle series on and off and say when one is hidden.",
 {}, "", P, pre='  const names = ["Haircut", "Colour", "Treatment"]; const [off, setOff] = React.useState<string[]>(state === "toggled-off" ? ["Colour"] : []);\n')

gen("Chart tooltip", r'''<div role="tooltip" style={{ ...card, boxShadow: "var(--elevation-3)", padding: "10px 12px", width: "fit-content", minWidth: 160, ...stack("4px") }}>
      <span className="label-sm">{date}</span>
      {(type === "multi-series" ? [["Haircut", "20"], ["Colour", "14"], ["Treatment", "8"]] : [["Bookings", "42"]]).map(([k, v], i) => <span key={k} className="body-sm" style={{ ...row, gap: 8, justifyContent: "space-between" }}><span style={{ ...row, gap: 6 }}><span aria-hidden style={{ width: 8, height: 8, borderRadius: 2, background: series[i] }} />{k}</span><span className="label-sm" style={{ fontVariantNumeric: "tabular-nums" }}>{v}</span></span>)}
    </div>''', "the exact values at one point in a chart, on hover and keyboard focus; the same values are in the chart's data table.",
 {"date": '"Fri 5 Dec"'}, "", P)

gen("Chart header", r'''<div style={{ ...row, justifyContent: "space-between", flexWrap: "wrap" }}>
      <h2 className="label-lg" style={{ margin: 0 }}>{title}</h2>
      <div role="group" aria-label="Period" style={{ ...row, gap: 4 }}>{["7D", "30D", "90D"].map((p) => <button key={p} type="button" aria-pressed={p === period} onClick={() => setPeriod(p)} className="label-sm" style={{ ...pill(p === period), height: 32 }}>{p}</button>)}</div>
    </div>''', "a chart's title with its period switch; the title says what is measured, the switch is a group of toggles.",
 t("Bookings"), "", P, pre='  const [period, setPeriod] = React.useState("7D");\n')

gen("Line chart", r'''<ChartFrame title={title} meta={`${value} · ${change}`} summary={`Bookings climb to 56 on Saturday${series === "compare" ? ", ahead of last week every day but Wednesday" : ""}.`} data={rows(days, series === "compare" ? { "This week": bookings, "Last week": lastWeek } : { Bookings: bookings })}>
      <Grid max={60} /><XLabels labels={days} />
      {series === "compare" && <path d={line(lastWeek, 60)} fill="none" stroke={palette[1]} strokeWidth={2} strokeDasharray="5 4" />}
      <path d={line(bookings, 60)} fill="none" stroke={palette[0]} strokeWidth={2.5} />
      <circle cx={xAt(6, 7)} cy={yAt(34, 60)} r={4} fill={palette[0]} />
    </ChartFrame>''', "a trend over time; compare adds a dashed previous period. Up to 4 lines, labelled directly or with a legend.",
 {"title": '"Bookings"', "value": '"225"', "change": '"Up 12% on last week"'}, "", P.replace("ChartFrame, series,", "ChartFrame, series as palette,"))

gen("Bar chart", r'''<ChartFrame title={title} meta={value} summary="Saturday is the busiest day with 56 bookings; Monday the quietest with 18." data={rows(days, { Bookings: bookings })}>
      {orientation === "horizontal" ? days.map((d, i) => <g key={d}><text aria-hidden x={0} y={20 + i * 26} fontSize={11} fill={axis}>{d}</text><rect x={40} y={8 + i * 26} width={scale(bookings[i], 60, W - 80)} height={18} rx={3} fill={series[0]} /><text aria-hidden x={44 + scale(bookings[i], 60, W - 80)} y={21 + i * 26} fontSize={11} fill="var(--color-text-primary)">{bookings[i]}</text></g>)
        : <><Grid max={60} /><XLabels labels={days} bands />{bookings.map((v, i) => <rect key={i} x={band(i, 7) - bandW(7) * 0.3} y={yAt(v, 60)} width={bandW(7) * 0.6} height={H - PAD.b - yAt(v, 60)} rx={3} fill={series[0]} />)}</>}
    </ChartFrame>''', "compares amounts across categories; bars start at zero, horizontal when labels are long.",
 {"title": '"Bookings by day"', "value": '"225 this week"'}, "", P)

gen("Donut", r'''<ChartFrame title={title} meta={value} summary="Online bookings are 62% of the total, walk-ins 24%, phone 14%." data={parts.map((p) => ({ Channel: p[0], Share: `${p[1]}%` }))} width={240} height={size === "half" ? 130 : 220}>
      {(() => { let a0 = -Math.PI * (size === "half" ? 1 : 0.5); const span = size === "half" ? Math.PI : Math.PI * 2; const r = 90, cx = 120, cy = size === "half" ? 120 : 110, ri = type === "pie" ? 0 : 56;
        return parts.map((p, i) => { const a1 = a0 + (span * (p[1] as number)) / 100; const lg = a1 - a0 > Math.PI ? 1 : 0; const P = (a: number, rr: number) => `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
          const d = `M${P(a0, r)} A${r} ${r} 0 ${lg} 1 ${P(a1, r)} ${ri ? `L${P(a1, ri)} A${ri} ${ri} 0 ${lg} 0 ${P(a0, ri)}` : `L${cx},${cy}`} Z`; a0 = a1; return <path key={i} d={d} fill={series[i]} stroke="var(--color-surface-base)" strokeWidth={2} />; }); })()}
      {showLegend && <text x={120} y={size === "half" ? 112 : 114} textAnchor="middle" fontSize={13} fill="var(--color-text-primary)">{legendLabel}</text>}
    </ChartFrame>''', "share of a whole for 2 to 5 parts; label each part with its percentage, otherwise use a bar chart.",
 {"title": '"Booking channels"', "value": '"November"', "legendLabel": '"62% online"'}, "", P, pre='  const parts: (string | number)[][] = [["Online", 62], ["Walk-in", 24], ["Phone", 14]];\n')

gen("Sparkline", r'''<svg role="img" aria-label={trend === "down" ? "Trending down over 7 days" : "Trending up over 7 days"} width={96} height={28} viewBox="0 0 96 28">
      <polyline points={vals.map((v, i) => `${i * 16},${26 - v}`).join(" ")} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      {showEnd && <circle cx={96} cy={26 - vals[6]} r={2.5} fill="currentColor" />}
    </svg>''', "a tiny trend beside a number, with its direction named; no axes, never the only place the value appears.",
 {}, "", P, pre='  const up = [4, 8, 6, 12, 14, 18, 22]; const vals = trend === "down" ? [...up].reverse() : up;\n')

gen("Funnel", r'''<ChartFrame title={title} meta={value} summary="72% of visitors open the booking page and 31% pay a deposit; the biggest drop is at choosing a time." data={stages.map((s) => ({ Step: s[0], People: s[1], Share: `${Math.round(((s[1] as number) / 1000) * 100)}%` }))} height={type === "vertical" ? 200 : 160}>
      {steps ?? stages.map((s, i) => { const w = ((s[1] as number) / 1000) * (type === "vertical" ? 400 : W - 180); return type === "vertical"
        ? <g key={i}><rect x={(480 - w) / 2} y={i * 48} width={w} height={40} rx={4} fill={series[0]} fillOpacity={1 - i * 0.18} /><text x={240} y={i * 48 + 25} textAnchor="middle" fontSize={12} fill="var(--color-text-primary)">{s[0]} · {s[1]}</text></g>
        : <g key={i}><text x={0} y={i * 38 + 22} fontSize={12} fill="var(--color-text-primary)">{s[0]}</text><rect x={130} y={i * 38 + 6} width={w} height={26} rx={4} fill={series[0]} fillOpacity={1 - i * 0.18} /><text x={136 + w} y={i * 38 + 23} fontSize={11} fill={axis}>{s[1]}</text></g>; })}
    </ChartFrame>''', "drop-off through ordered steps, with counts and the share kept at each step.",
 {"title": '"Booking funnel"', "value": '"November"'}, "", P, pre='  const stages: (string | number)[][] = [["Visited", 1000], ["Opened booking", 720], ["Picked a time", 410], ["Paid deposit", 310]];\n')

gen("Heatmap", r'''<ChartFrame title={title} meta={value} summary="Busiest hours are 11:00 to 14:00 on Saturday; weekday mornings are quiet." data={rowsD.map((d, r) => ({ Day: d, ...Object.fromEntries(hours.map((h, c) => [h, m[r][c]])) }))}>
      {rowsD.map((d, r) => <g key={d}><text aria-hidden x={0} y={18 + r * 26} fontSize={11} fill={axis}>{d}</text>{hours.map((h, c) => <rect key={h} x={40 + c * 34} y={6 + r * 26} width={30} height={22} rx={3} fill={series[0]} fillOpacity={0.1 + (m[r][c] / 10) * 0.9} />)}</g>)}
      <g aria-hidden>{hours.map((h, c) => <text key={h} x={55 + c * 34} y={H - 4} textAnchor="middle" fontSize={10} fill={axis}>{h}</text>)}</g>
      {showLegend && <text aria-hidden x={W - 4} y={H - 4} textAnchor="end" fontSize={10} fill={axis}>{hourLabel}</text>}
    </ChartFrame>''', "intensity across two dimensions such as day and hour; shade is relative, the table gives the numbers.",
 {"title": '"Busy hours"', "value": '"Last 4 weeks"', "hourLabel": '"Darker is busier"'}, "", P,
 pre='  const rowsD = type === "weekdays-x-hour" ? days.slice(0, 5) : days; const hours = ["9", "10", "11", "12", "13", "14", "15", "16", "17", "18"]; const m = rowsD.map((_, r) => hours.map((_, c) => Math.min(10, Math.round((r >= 4 ? 4 : 1) + (c > 1 && c < 6 ? 4 : 1) + ((r * 3 + c) % 3)))));\n')

gen("Metric card", r'''<article style={{ ...(tone === "stone" ? stone : card), background: tone === "inverse" ? "var(--color-surface-inverse)" : tone === "stone" ? stone.background : card.background, color: tone === "inverse" ? "var(--color-text-inverse)" : undefined, ...stack("var(--space-stack-xs)") }}>
      <h3 className="label-sm" style={{ margin: 0, opacity: 0.75 }}>Bookings this week</h3>
      <p style={{ margin: 0, ...row, gap: 8, alignItems: "baseline" }}><span className="numeric-lg">225</span><span className="label-sm"><span className="one-sr-only">Up </span>↑ 12%</span></p>
      {chart !== "none" && <svg role="img" aria-label={`${chart} chart: bookings rising through the week`} viewBox="0 0 200 48" width="100%" height={48}>
        {chart === "columns" || chart === "steps" ? bookings.map((v, i) => <rect key={i} x={i * 29} y={48 - v * 0.8} width={22} height={v * 0.8} rx={2} fill="currentColor" opacity={0.7} />)
        : chart === "progress" ? <><rect x={0} y={20} width={200} height={8} rx={4} fill="currentColor" opacity={0.15} /><rect x={0} y={20} width={150} height={8} rx={4} fill="currentColor" /></>
        : chart === "ring" || chart === "pie" ? <><circle cx={24} cy={24} r={20} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={6} /><circle cx={24} cy={24} r={20} fill="none" stroke="currentColor" strokeWidth={6} pathLength={100} strokeDasharray="75 100" transform="rotate(-90 24 24)" /></>
        : chart === "map" ? <circle cx={100} cy={24} r={8} fill="currentColor" />
        : <><path d={bookings.map((v, i) => `${i ? "L" : "M"}${i * 33},${48 - v * 0.8}`).join(" ")} fill="none" stroke="currentColor" strokeWidth={2} />{chart === "compare" && <path d={lastWeek.map((v, i) => `${i ? "L" : "M"}${i * 33},${48 - v * 0.8}`).join(" ")} fill="none" stroke="currentColor" strokeOpacity={0.4} strokeDasharray="4 3" />}{chart === "area" && <path d={`${bookings.map((v, i) => `${i ? "L" : "M"}${i * 33},${48 - v * 0.8}`).join(" ")} L198,48 L0,48 Z`} fill="currentColor" opacity={0.15} />}</>}
      </svg>}
    </article>''', "one key number with its change in words and an optional small chart; the number is text, the chart supports it.", {}, "", P)

gen("Series stat", r'''<div style={stack("2px")}>
      <span className="label-sm" style={{ ...row, gap: 6, ...muted }}>{showSwatch && <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: series[0] }} />}{label}</span>
      <span className={size === "large" ? "numeric-lg" : "numeric-md"}>{value}</span>
      {showChange && <span className="body-xs" style={muted}>{comparison}</span>}
    </div>''', "one series' headline value under or beside a chart, tied to it by the same colour swatch and name.",
 {"label": '"Haircut"', "value": '"98"', "comparison": '"Up 8 on last week"'}, "", P)

gen("Chart card", r'''<article style={{ ...card, background: tone === "inverse" ? "var(--color-surface-inverse)" : card.background, color: tone === "inverse" ? "var(--color-text-inverse)" : undefined, ...stack("var(--space-stack-sm)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h3 className="label-lg" style={{ margin: 0 }}>Bookings</h3>{showPeriod && <span className="label-sm" style={{ opacity: 0.7 }}>This week</span>}</div>
      {showStats && <p style={{ margin: 0, ...row, gap: 8, alignItems: "baseline" }}><span className="numeric-lg">225</span><span className="label-sm"><span className="one-sr-only">Up </span>↑ 12%</span></p>}
      <svg role="img" aria-label={`${(chart ?? "line").replace(/-/g, " ")} chart of bookings by day, peaking at 56 on Saturday`} viewBox="0 0 280 100" width="100%" height={100}>
        {isLine ? <><path d={pts} fill="none" stroke="currentColor" strokeWidth={2} />{(chart === "line-area" || chart === "line-gradient") && <path d={`${pts} L270,100 L0,100 Z`} fill="currentColor" opacity={0.12} />}</>
        : isRound ? <><circle cx={50} cy={50} r={38} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={chart === "pie" ? 38 : 14} /><circle cx={50} cy={50} r={38} fill="none" stroke="currentColor" strokeWidth={chart === "pie" ? 38 : 14} pathLength={100} strokeDasharray="62 100" transform="rotate(-90 50 50)" /></>
        : isProgress ? <><rect x={0} y={44} width={280} height={12} rx={6} fill="currentColor" opacity={0.15} /><rect x={0} y={44} width={chart === "progress-half" ? 140 : 210} height={12} rx={6} fill="currentColor" /></>
        : isBar ? bookings.map((v, i) => <rect key={i} x={0} y={i * 14} width={v * 4.5} height={10} rx={2} fill="currentColor" opacity={0.8} />)
        : bookings.map((v, i) => <rect key={i} x={i * 40 + 6} y={100 - v * 1.6} width={28} height={v * 1.6} rx={3} fill="currentColor" opacity={0.8} />)}
      </svg>
      {showLegend && <span className="label-xs" style={{ ...row, gap: 6, opacity: 0.75 }}><span aria-hidden style={{ width: 8, height: 8, borderRadius: 2, background: "currentColor" }} />Bookings</span>}
      {showFooter && <a href="#" className="label-sm" style={{ color: "inherit" }}>View report</a>}
    </article>''', "a self-contained dashboard card: title, period, headline number and one chart of any type, with its summary as the chart's name.",
 {}, "", P, pre='''  const c = chart ?? "line"; const isLine = c.startsWith("line"); const isRound = c === "donut" || c === "pie"; const isProgress = c.startsWith("progress"); const isBar = c.startsWith("bar");
  const pts = bookings.map((v, i) => `${i ? "L" : "M"}${i * 45},${100 - v * 1.6}`).join(" ");
''')

finish("wave9_charts")
