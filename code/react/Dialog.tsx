import * as React from "react";

export type DialogProps = { open: boolean; title: string; onClose: () => void; children?: React.ReactNode; actions?: React.ReactNode; closeLabel?: string };

/** One DS Dialog: modal (role="dialog", aria-modal). Focus moves to the dialog on open, Tab stays inside, Escape closes, and focus returns to the opener. */
export function Dialog({ open, title, onClose, children, actions, closeLabel = "Close" }: DialogProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();
  React.useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0]!, last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); opener?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: "var(--z-modal)" as unknown as number, display: "grid", placeItems: "center", padding: "var(--space-inset-md)", background: "rgb(0 0 0 / var(--opacity-scrim))" }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}
        style={{ width: "min(100%, 480px)", display: "grid", gap: "var(--space-stack-md)", padding: "var(--space-inset-lg)", borderRadius: "var(--radius-sheet)", background: "var(--color-surface-overlay)", boxShadow: "var(--elevation-4)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "var(--space-inline-md)" }}>
          <h2 id={titleId} className="heading-sm" style={{ margin: 0 }}>{title}</h2>
          <button type="button" aria-label={closeLabel} onClick={onClose} className="one-hit" style={{ position: "relative", border: 0, background: "transparent" }}><span aria-hidden>×</span></button>
        </div>
        {children && <div className="body-md">{children}</div>}
        {actions && <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-inline-sm)", flexWrap: "wrap" }}>{actions}</div>}
      </div>
    </div>
  );
}
