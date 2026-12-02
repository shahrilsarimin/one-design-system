import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type SeatMapProps = {
  /** Figma: Layout (variant) */
  layout?: "rows" | "tables";
  /** Figma: Show legend (boolean) */
  showLegend?: boolean;
  /** Figma: Available (text) */
  available?: string;
  /** Figma: Selected (text) */
  selected?: string;
  /** Figma: Taken (text) */
  taken?: string;
};

/** One DS Seat map: picks spots on a plan; each seat is a named toggle, taken seats are disabled and never shown by colour alone. */
export function SeatMap({ layout = "rows", showLegend = true, available = "Available", selected = "Selected", taken = "Taken" }: SeatMapProps) {
  const seats = Array.from({ length: 12 }, (_, i) => ({ id: `A${i + 1}`, taken: i % 5 === 2 })); const [sel, setSel] = React.useState<string[]>([]);
  return (
    <div style={stack("var(--space-stack-sm)")}>
      <div role="group" aria-label="Seats" style={{ display: "grid", gridTemplateColumns: `repeat(${layout === "tables" ? 4 : 6}, 36px)`, gap: 8 }}>
        {seats.map((s) => <button key={s.id} type="button" aria-pressed={sel.includes(s.id)} disabled={s.taken} aria-label={`Seat ${s.id}${s.taken ? ", taken" : ""}`} onClick={() => setSel(sel.includes(s.id) ? sel.filter((x) => x !== s.id) : [...sel, s.id])}
          className="label-xs" style={{ ...btnReset, width: 36, height: 36, borderRadius: layout === "tables" ? "50%" : 8, background: sel.includes(s.id) ? "var(--color-text-primary)" : s.taken ? "var(--color-border-default)" : "var(--color-surface-base)", color: sel.includes(s.id) ? "var(--color-text-inverse)" : undefined, boxShadow: "inset 0 0 0 1px var(--color-border-strong)", opacity: s.taken ? 0.6 : undefined }}>{s.id}</button>)}
      </div>
      {showLegend && <ul aria-label="Legend" className="body-sm" style={{ ...row, listStyle: "none", margin: 0, padding: 0 }}><li>□ {available}</li><li>■ {selected}</li><li>▨ {taken}</li></ul>}
      <span aria-live="polite" className="body-sm">{sel.length ? `${sel.length} selected: ${sel.join(", ")}` : "No seat selected"}</span>
    </div>
  );
}
