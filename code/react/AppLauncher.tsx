import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type AppLauncherProps = {
  /** Figma: State (variant) */
  state?: "closed" | "open";
  /** Figma: Apps (slot) */
  apps?: React.ReactNode;
};

/** One DS App launcher: switches between the parts of a product from one button; only destinations, no settings or actions; up to 12 tiles. */
export function AppLauncher({ state = "closed", apps }: AppLauncherProps) {
  const [open, setOpen] = React.useState(state === "open"); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);
  return (
    <div style={{ position: "relative", width: "fit-content" }} ref={ref}>
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)} aria-label="Apps" style={{ ...btnReset, width: 44, height: 44, display: "grid", placeItems: "center" }}><span aria-hidden>⋮⋮</span></button>
      {open && <div role="group" aria-label="Apps" style={{ position: "absolute", right: 0, top: "100%", marginTop: 8, display: "grid", gridTemplateColumns: "repeat(3, 88px)", gap: 8, padding: 12, ...card, boxShadow: "var(--elevation-3)", zIndex: "var(--z-dropdown)" as unknown as number }}>
        {apps ?? ["Bookings", "Payments", "Reports", "Inbox", "Reviews", "Staff"].map((a) => <a key={a} href="#" className="label-xs" style={{ display: "grid", justifyItems: "center", gap: 6, padding: 8, borderRadius: "var(--radius-md)", color: "inherit", textDecoration: "none" }}><span aria-hidden style={{ width: 40, height: 40, borderRadius: 12, background: "var(--color-surface-sunken)" }} />{a}</a>)}
      </div>}
    </div>
  );
}
