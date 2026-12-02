import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type HoverCardProps = {
  /** Figma: Type (variant) */
  type?: "person" | "booking";
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Actions (slot) */
  actions?: React.ReactNode;
};

/** One DS Hover card: a preview on hover or focus of a link; the link itself works without it, and nothing essential lives only in the card. */
export function HoverCard({ type = "person", showActions = true, actions }: HoverCardProps) {
  const id = React.useId(); const [open, setOpen] = React.useState(true);
  return (
    <span style={{ position: "relative", display: "inline-block" }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <a href="#" aria-describedby={open ? id : undefined} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} className="label-md">{type === "person" ? "Lim Wei Ling" : "Booking #4417"}</a>
      {open && <div id={id} role="tooltip" style={{ position: "absolute", top: "100%", left: 0, marginTop: 8, width: 260, ...card, boxShadow: "var(--elevation-3)", ...stack("6px"), zIndex: "var(--z-dropdown)" as unknown as number }}>
        <span className="label-md">{type === "person" ? "Lim Wei Ling" : "Haircut · Tue 10:30"}</span><span className="body-sm" style={muted}>{type === "person" ? "Senior stylist · 214 bookings" : "Aisyah Rahman · Deposit paid"}</span>
        {showActions && actions}</div>}
    </span>
  );
}
