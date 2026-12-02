import React from "react";
import { createRoot } from "react-dom/client";
import * as One from "../../code/react/index";
const G = (window as unknown as { __G: { ALL: string[]; DONE: Record<string, string>; STAMP: string } }).__G; const { ALL, DONE, STAMP } = G;

const noop = () => {};
const TALL = new Set(["Scrim", "Menu", "Popover", "Hover card", "Contextual help", "Mega menu", "Command palette", "Split button", "Combobox", "Reactions", "Cascader", "Date picker", "Select"]);
const opts = [{ value: "cut", label: "Haircut" }, { value: "colour", label: "Colour" }, { value: "trim", label: "Beard trim" }];
const SAMPLE: Record<string, Record<string, unknown>> = {
  Select: { label: "Service", options: opts },
  Combobox: { label: "Service", options: opts, value: null, onChange: noop },
  RadioGroup: { label: "Stylist", options: [{ value: "a", label: "Lim Wei Ling" }, { value: "b", label: "Muthu Kumar" }], value: "a" },
  SegmentedControl: { label: "View", options: ["Day", "Week", "Month"], value: "Week", onChange: noop },
  OTPInput: { label: "Verification code", value: "", onChange: noop },
  MaskedValue: { label: "Account number", value: "8004417260114417" },
  Cascader: { label: "Location", options: [{ value: "kl", label: "Kuala Lumpur", children: [{ value: "sentul", label: "Sentul" }] }], value: [], onChange: noop },
  CardInput: { value: { number: "", expiry: "", cvc: "", name: "" }, onChange: noop },
  Tabs: { label: "Bookings", tabs: [{ id: "up", label: "Upcoming" }, { id: "past", label: "Past" }], value: "up", onChange: noop },
  BottomNavigation: { items: [{ label: "Home", icon: "⌂", active: true }, { label: "Bookings", icon: "▦" }, { label: "Inbox", icon: "✉", badge: "3" }, { label: "Profile", icon: "◯" }] },
  StatusPill: { status: "confirmed" },
  Avatar: { name: "Lim Wei Ling" },
};
const MODAL = new Set(["Dialog", "Drawer", "BottomSheet"]);
function ModalDemo({ C }: { C: React.ComponentType<any> }) {
  const [open, setOpen] = React.useState(false);
  return <><button type="button" onClick={() => setOpen(true)} className="label-md" style={{ height: 44, padding: "0 16px", borderRadius: 999, border: "1px solid var(--color-border-default)", background: "transparent", color: "inherit", cursor: "pointer" }}>Open preview</button>
    <C open={open} onClose={() => setOpen(false)} title="Cancel this booking?" actions={<button type="button" onClick={() => setOpen(false)} className="label-md" style={{ height: 44, padding: "0 16px", borderRadius: 999, border: 0, background: "var(--color-text-primary)", color: "var(--color-surface-base)" }}>Keep booking</button>}>
      <p className="body-md" style={{ margin: 0 }}>Aisyah's deposit of RM 50 will be refunded.</p></C></>;
}
class Safe extends React.Component<{ children: React.ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() { return this.state.err ? <span className="body-sm" style={{ color: "var(--color-text-tertiary)" }}>Needs props to preview</span> : this.props.children; }
}

function App() {
  const [q, setQ] = React.useState("");
  const [show, setShow] = React.useState<"all" | "done" | "todo">("all");
  const done = ALL.filter((n) => DONE[n]);
  const pct = Math.round((done.length / ALL.length) * 100);
  const list = ALL.filter((n) => n.toLowerCase().includes(q.toLowerCase()) && (show === "all" || (show === "done") === !!DONE[n]));
  return (
    <main style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px 80px" }}>
      <h1 className="heading-lg" style={{ margin: 0 }}>One DS · Code Connect progress</h1>
      <p className="body-md" style={{ color: "var(--color-text-secondary)", margin: "8px 0 20px" }}>Every Figma component with a real React component and a Code Connect template. Updated {STAMP}.</p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}><span className="numeric-xl">{done.length}</span><span className="body-lg" style={{ color: "var(--color-text-secondary)" }}>of {ALL.length} components · {pct}%</span></div>
      <div role="progressbar" aria-label="Components connected" aria-valuenow={done.length} aria-valuemin={0} aria-valuemax={ALL.length} style={{ height: 8, borderRadius: 4, background: "var(--color-surface-sunken)", margin: "12px 0 24px", overflow: "hidden" }}><div style={{ width: `${pct}%`, height: "100%", background: "var(--color-text-primary)" }} /></div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        <input aria-label="Filter components" placeholder="Filter components" value={q} onChange={(e) => setQ(e.target.value)} className="body-md" style={{ flex: "1 1 240px", height: 44, padding: "0 16px", borderRadius: 999, border: "1px solid var(--color-border-default)", background: "var(--color-surface-base)", color: "inherit" }} />
        {(["all", "done", "todo"] as const).map((s) => <button key={s} type="button" aria-pressed={show === s} onClick={() => setShow(s)} className="label-md" style={{ height: 44, padding: "0 16px", borderRadius: 999, border: "1px solid var(--color-border-default)", background: show === s ? "var(--color-text-primary)" : "transparent", color: show === s ? "var(--color-surface-base)" : "inherit", cursor: "pointer" }}>{s === "all" ? "All" : s === "done" ? `Connected (${done.length})` : `To do (${ALL.length - done.length})`}</button>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {list.map((n) => { const C = DONE[n] ? (One as Record<string, any>)[DONE[n]] : null; return (
          <section key={n} aria-label={n} style={{ borderRadius: 16, border: "1px solid var(--color-border-subtle)", background: C ? "var(--color-surface-base)" : "var(--color-surface-sunken)", padding: 16, display: "grid", gap: 12, alignContent: "start", minHeight: 120 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><h2 className="label-md" style={{ margin: 0 }}>{n}</h2><span className="label-xs" style={{ color: C ? "var(--color-feedback-success-text)" : "var(--color-text-tertiary)" }}>{C ? "✓ Connected" : "To do"}</span></div>
            {C ? <div style={{ overflow: "hidden", position: "relative", transform: MODAL.has(DONE[n]) ? undefined : "translateZ(0)", minHeight: TALL.has(n) ? 320 : 0 }}><Safe>{MODAL.has(DONE[n]) ? <ModalDemo C={C} /> : <C {...(SAMPLE[DONE[n]] ?? {})} />}</Safe></div> : null}
          </section>); })}
      </div>
    </main>);
}
createRoot(document.getElementById("root")!).render(<App />);
