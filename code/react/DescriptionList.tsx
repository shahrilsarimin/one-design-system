import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type DescriptionListProps = {
  /** Figma: Layout (variant) */
  layout?: "horizontal" | "stacked";
  /** Figma: Term (text) */
  term?: string;
  /** Figma: Rows (slot) */
  rows?: React.ReactNode;
  /** Figma: Detail (text) */
  detail?: string;
};

/** One DS Description list: key-value details as a real description list (dl, dt, dd). Not a form. */
export function DescriptionList({ layout = "horizontal", term = "Service", rows, detail = "Haircut and colour" }: DescriptionListProps) {
  const pairs = [[term ?? "Service", detail ?? ""], ["With", "Lim Wei Ling"], ["When", "Tue 2 Dec, 10:30"]];
  return (
    <dl style={{ margin: 0, display: "grid", gridTemplateColumns: layout === "horizontal" ? "minmax(120px, 1fr) 2fr" : "1fr", gap: layout === "horizontal" ? "8px 16px" : 4 }}>
      {rows ?? pairs.map(([t, d]) => <React.Fragment key={t}><dt className="body-sm" style={muted}>{t}</dt><dd className="body-md" style={{ margin: 0, marginBottom: layout === "stacked" ? 8 : 0 }}>{d}</dd></React.Fragment>)}
    </dl>
  );
}
