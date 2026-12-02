import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type MenuProps = {
  /** Figma: Type (variant) */
  type?: "dropdown" | "compact";
  /** Figma: Items (slot) */
  items?: React.ReactNode;
};

/** One DS Menu: a list of actions from a button (role menu, arrow keys move, Escape closes); destructive items go last. */
export function Menu({ type = "dropdown", items }: MenuProps) {
  const id = React.useId(); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);
  return (
    <div style={{ position: "relative", width: "fit-content" }} ref={ref}>
      <button type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-md" style={pill()}>Booking options</button>
      {open && <ul id={id} role="menu" aria-label="Booking options" onKeyDown={(e) => { const it = [...e.currentTarget.querySelectorAll<HTMLElement>("[role=menuitem]")]; const i = it.indexOf(document.activeElement as HTMLElement); if (e.key === "ArrowDown") { e.preventDefault(); it[(i + 1) % it.length]?.focus(); } if (e.key === "ArrowUp") { e.preventDefault(); it[(i - 1 + it.length) % it.length]?.focus(); } }}
        style={{ position: "absolute", top: "100%", left: 0, marginTop: 6, minWidth: 200, listStyle: "none", padding: 6, ...card, boxShadow: "var(--elevation-3)", zIndex: "var(--z-dropdown)" as unknown as number }}>
        {items ?? ["Reschedule", "Send reminder", "Cancel booking"].map((t, i) => <li key={t} role="none"><button type="button" role="menuitem" tabIndex={i === 0 ? 0 : -1} onClick={() => setOpen(false)} className={type === "compact" ? "body-sm" : "body-md"} style={{ ...btnReset, width: "100%", textAlign: "left", minHeight: type === "compact" ? 32 : 44, padding: "0 12px", borderRadius: 8, color: i === 2 ? "var(--color-feedback-error-text)" : undefined }}>{t}</button></li>)}
      </ul>}
    </div>
  );
}
