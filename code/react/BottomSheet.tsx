import * as React from "react";
import { useModal } from "./_internal";

export type BottomSheetProps = { open: boolean; title: string; onClose: () => void; children?: React.ReactNode; actions?: React.ReactNode; showClose?: boolean; closeLabel?: string };

/** One DS Bottom sheet: mobile panel from the bottom (role="dialog", aria-modal). Focus moves in and stays, Escape or the scrim closes, focus returns to the opener. Rows and actions inset 16 on phones. Not for long forms. */
export function BottomSheet({ open, title, onClose, children, actions, showClose = true, closeLabel = "Close" }: BottomSheetProps) {
  const ref = React.useRef<HTMLDivElement>(null); const titleId = React.useId();
  useModal(open, onClose, ref);
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: "var(--z-modal)" as unknown as number, display: "flex", alignItems: "flex-end" }}>
      <div aria-hidden onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgb(0 0 0 / var(--opacity-scrim))" }} />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}
        style={{ position: "relative", width: "100%", maxHeight: "90vh", overflowY: "auto", padding: "8px var(--layout-edge-inset) calc(16px + env(safe-area-inset-bottom))", borderRadius: "var(--radius-sheet) var(--radius-sheet) 0 0", background: "var(--color-surface-overlay)", boxShadow: "var(--elevation-4)", display: "grid", gap: "var(--space-stack-md)" }}>
        <span aria-hidden style={{ justifySelf: "center", width: 36, height: 4, borderRadius: 2, background: "var(--color-border-strong)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 id={titleId} className="heading-sm" style={{ margin: 0 }}>{title}</h2>
          {showClose && <button type="button" aria-label={closeLabel} onClick={onClose} className="one-hit" style={{ position: "relative", border: 0, background: "transparent" }}><span aria-hidden>×</span></button>}
        </div>
        {children}
        {actions && <div style={{ display: "grid", gap: "var(--space-stack-sm)" }}>{actions}</div>}
      </div>
    </div>
  );
}
