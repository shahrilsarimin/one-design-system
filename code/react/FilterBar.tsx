import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type FilterBarProps = {
  /** Figma: Result count (text) */
  resultCount?: string;
  /** Figma: Filters (slot) */
  filters?: React.ReactNode;
};

/** One DS Filter bar: searches and narrows a list, shows applied filters, a live result count and one-tap Clear all. */
export function FilterBar({ resultCount = "24 bookings", filters }: FilterBarProps) {
  const [on, setOn] = React.useState<string[]>(["Today"]);
  return (
    <div role="search" aria-label="Filter" style={{ ...row, flexWrap: "wrap" }}>
      <input type="search" aria-label="Search" placeholder="Search bookings" className="body-md" style={{ ...fieldStyle(), width: 220, height: 36, borderRadius: "var(--radius-pill)" }} />
      {filters ?? ["Today", "Unpaid"].map((f) => <button key={f} type="button" aria-pressed={on.includes(f)} onClick={() => setOn(on.includes(f) ? on.filter((x) => x !== f) : [...on, f])} className="label-md" style={pill(on.includes(f))}>{f}</button>)}
      {on.length > 0 && <button type="button" onClick={() => setOn([])} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>Clear all</button>}
      <span aria-live="polite" className="body-sm" style={{ marginLeft: "auto", ...muted }}>{resultCount}</span>
    </div>
  );
}
