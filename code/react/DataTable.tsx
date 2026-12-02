import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type DataTableProps = {
  /** Figma: Density (variant) */
  density?: "default" | "compact";
  /** Figma: Content (variant) */
  content?: "bookings" | "orders" | "team" | "payments" | "rankings";
  /** Figma: Rows (slot) */
  rows?: React.ReactNode;
  caption?: string;
};

/** One DS Data table: compares records in a real table with a caption, scoped headers and sortable columns (aria-sort); numbers right-aligned. */
export function DataTable({ density = "default", content = "bookings", rows, caption = "Today's bookings" }: DataTableProps) {
  const [sortCol, setSortCol] = React.useState(1); const cols = ["Customer", "Time", "Service", "Amount"];
  const data = [["Aisyah Rahman", "10:30", "Haircut", "RM 45.00"], ["Lee Mei", "11:15", "Colour", "RM 180.00"], ["Ravi Kumar", "13:00", "Beard trim", "RM 25.00"]];
  return (
    <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse" }} className="body-sm">
      <caption className="label-lg" style={{ textAlign: "left", padding: "0 0 8px" }}>{caption}</caption>
      <thead><tr>{cols.map((c, i) => <th key={c} scope="col" aria-sort={i === sortCol ? "ascending" : undefined} style={{ textAlign: i === 3 ? "right" : "left", padding: density === "compact" ? "6px 8px" : "10px 12px", borderBottom: "1px solid var(--color-border-default)" }}><button type="button" onClick={() => setSortCol(i)} className="label-sm" style={btnReset}>{c}</button></th>)}</tr></thead>
      <tbody>{rows ?? data.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ textAlign: i === 3 ? "right" : "left", padding: density === "compact" ? "6px 8px" : "10px 12px", borderBottom: "1px solid var(--color-border-subtle)", fontVariantNumeric: i === 3 ? "tabular-nums" : undefined, whiteSpace: i === 3 || i === 1 ? "nowrap" : undefined }}>{c}</td>)}</tr>)}</tbody>
    </table></div>
  );
}
