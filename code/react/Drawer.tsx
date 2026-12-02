import * as React from "react";
import { useModal } from "./_internal";

export type DrawerProps = { open: boolean; title: string; onClose: () => void; children?: React.ReactNode; actions?: React.ReactNode; size?: "medium" | "large"; closeLabel?: string };

/** One DS Drawer: side panel on tablet and up (role="dialog", aria-modal) with the same focus rules as Dialog. On phones use Bottom sheet or a page. */
export function Drawer({ open, title, onClose, children, actions, size = "medium", closeLabel = "Close" }: DrawerProps) {
  const ref = React.useRef<HTMLDivElement>(null); const titleId = React.useId();
  useModal(open, onClose, ref);
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: "var(--z-modal)" as unknown as number, display: "flex", justifyContent: "flex-end" }}>
      <div aria-hidden onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgb(0 0 0 / var(--opacity-scrim))" }} />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}
        style={{ position: "relative", width: size === "large" ? "min(100%, 640px)" : "min(100%, 420px)", height: "100%", display: "grid", gridTemplateRows: "auto 1fr auto", background: "var(--color-surface-overlay)", boxShadow: "var(--elevation-4)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "var(--space-inset-lg)" }}>
          <h2 id={titleId} className="heading-sm" style={{ margin: 0 }}>{title}</h2>
          <button type="button" aria-label={closeLabel} onClick={onClose} className="one-hit" style={{ position: "relative", border: 0, background: "transparent" }}><span aria-hidden>×</span></button>
        </div>
        <div style={{ overflowY: "auto", padding: "0 var(--space-inset-lg)" }} className="body-md">{children}</div>
        {actions && <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-inline-sm)", padding: "var(--space-inset-lg)", borderTop: "1px solid var(--color-border-subtle)" }}>{actions}</div>}
      </div>
    </div>
  );
}
