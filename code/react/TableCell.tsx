import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type TableCellProps = {
  /** Figma: Type (variant) */
  type?: "text" | "two-line" | "avatar" | "badge" | "status" | "progress" | "sparkline" | "toggle" | "checkbox" | "actions" | "amount" | "date";
};

/** One DS Table cell: one cell type for a data table; numbers and dates right-aligned in tabular figures, every control named for its row. */
export function TableCell({ type = "text" }: TableCellProps) {
  return (
    <div className="body-sm" style={{ ...row, minHeight: 44, padding: "0 12px", justifyContent: type === "amount" || type === "date" ? "flex-end" : "flex-start", fontVariantNumeric: "tabular-nums" }}>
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
    </div>
  );
}
