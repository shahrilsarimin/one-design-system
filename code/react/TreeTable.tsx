import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type TreeTableProps = {
  /** Figma: Density (variant) */
  density?: "default" | "compact";
  /** Figma: Show header (boolean) */
  showHeader?: boolean;
  /** Figma: Rows (slot) */
  rows?: React.ReactNode;
};

/** One DS Tree table: rows that nest (treegrid with aria-level and aria-expanded); parents expand and collapse. */
export function TreeTable({ density = "default", showHeader = true, rows }: TreeTableProps) {
  const [open, setOpen] = React.useState(true); const data = [{ name: "Hair", level: 1, price: "" }, { name: "Haircut", level: 2, price: "RM 45" }, { name: "Colour", level: 2, price: "RM 180" }];
  return (
    <table role="treegrid" aria-label="Services" className="body-sm" style={{ width: "100%", borderCollapse: "collapse" }}>
      {showHeader && <thead><tr><th scope="col" style={{ textAlign: "left", padding: 8 }}>Service</th><th scope="col" style={{ textAlign: "right", padding: 8 }}>Price</th></tr></thead>}
      <tbody>{rows ?? data.filter((r) => r.level === 1 || open).map((r) => <tr key={r.name} aria-level={r.level} aria-expanded={r.level === 1 ? open : undefined}>
        <td style={{ padding: density === "compact" ? 6 : 10, paddingLeft: r.level === 1 ? 8 : 32, borderBottom: "1px solid var(--color-border-subtle)" }}>{r.level === 1 ? <button type="button" onClick={() => setOpen(!open)} aria-label={`${open ? "Collapse" : "Expand"} ${r.name}`} style={{ ...btnReset, marginRight: 6 }}><span aria-hidden>{open ? "▾" : "▸"}</span></button> : null}{r.name}</td>
        <td style={{ padding: density === "compact" ? 6 : 10, textAlign: "right", borderBottom: "1px solid var(--color-border-subtle)", fontVariantNumeric: "tabular-nums" }}>{r.price}</td></tr>)}</tbody>
    </table>
  );
}
