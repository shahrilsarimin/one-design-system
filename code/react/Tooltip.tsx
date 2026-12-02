import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type TooltipProps = {
  /** Figma: Placement (variant) */
  placement?: "top" | "bottom";
  /** Figma: Label (text) */
  label?: string;
};

/** One DS Tooltip: names or explains a control on hover and focus, Escape hides it. Never put actions or essential information only in a tooltip. */
export function Tooltip({ placement = "top", label = "RM 50 held until the visit" }: TooltipProps) {
  const id = React.useId(); const [open, setOpen] = React.useState(true);
  return (
    <span style={{ position: "relative", display: "inline-flex" }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-describedby={id} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} style={{ ...btnReset, width: 44, height: 44 }} aria-label="Deposit"><span aria-hidden>ⓘ</span></button>
      <span id={id} role="tooltip" hidden={!open} className="body-xs" style={{ position: "absolute", [placement === "bottom" ? "top" : "bottom"]: "100%", left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap", padding: "6px 8px", borderRadius: "var(--radius-sm)", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}>{label}</span>
    </span>
  );
}
