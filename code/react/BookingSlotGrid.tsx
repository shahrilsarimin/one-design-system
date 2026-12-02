import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type BookingSlotGridProps = {
  /** Figma: Staff name (text) */
  staffName?: string;
  /** Figma: Show avatar (boolean) */
  showAvatar?: boolean;
};

/** One DS Booking slot grid: picks an available slot for one staff member; booked slots stay visible, struck and named, so people learn the pattern. */
export function BookingSlotGrid({ staffName = "Lim Wei Ling", showAvatar = true }: BookingSlotGridProps) {
  const slots = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30"].map((t, i) => ({ t, free: i !== 1 && i !== 4 })); const [pick, setPick] = React.useState("10:00");
  return (
    <div role="radiogroup" aria-label={`Times with ${staffName}`} style={stack("var(--space-stack-sm)")}>
      <div style={row}>{showAvatar && <span aria-hidden className="label-sm" style={{ width: 32, height: 32, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{staffName.slice(0, 1)}</span>}<span className="label-md">{staffName}</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(72px, 1fr))", gap: 8 }}>{slots.map((s) => <button key={s.t} type="button" role="radio" aria-checked={pick === s.t} aria-disabled={!s.free} onClick={() => s.free && setPick(s.t)} className="label-md"
        style={{ ...pill(pick === s.t), justifyContent: "center", textDecoration: s.free ? undefined : "line-through", opacity: s.free ? undefined : "var(--opacity-disabled)" }}>{s.t}{!s.free && <span className="one-sr-only">, booked</span>}</button>)}</div>
    </div>
  );
}
