import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type NotificationPanelProps = {
  /** Figma: State (variant) */
  state?: "default" | "empty";
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Notification panel: the list of recent notifications behind a bell; the empty state says what will appear here. */
export function NotificationPanel({ state = "default", title = "Notifications" }: NotificationPanelProps) {
  const id = React.useId();
  return (
    <section aria-labelledby={id} style={{ width: 380, ...card, boxShadow: "var(--elevation-3)", padding: 0 }}>
      <div style={{ ...row, justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid var(--color-border-subtle)" }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{title}</h2>{state !== "empty" && <button type="button" className="label-sm" style={{ ...btnReset, minHeight: 36 }}>Mark all read</button>}</div>
      {state === "empty" ? <div role="status" style={{ padding: 32, textAlign: "center" }}><span className="label-md">You're all caught up</span><br /><span className="body-sm" style={muted}>New bookings and messages show here.</span></div>
        : <ul style={{ listStyle: "none", margin: 0, padding: "0 16px" }}>{[["New booking", "Aisyah Rahman · Tue 10:30", "2m"], ["Deposit received", "RM 50 from Lee Mei", "1h"]].map(([t, b, w]) => <li key={t} style={{ ...row, alignItems: "flex-start", padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}><span style={{ flex: 1 }}><span className="label-md">{t}</span><br /><span className="body-sm" style={muted}>{b}</span></span><span className="body-xs" style={muted}>{w}</span></li>)}</ul>}
    </section>
  );
}
