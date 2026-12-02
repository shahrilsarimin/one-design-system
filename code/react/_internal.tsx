import * as React from "react";

/** Shared field frame: visible label above, helper or error below (error uses role="alert"). Internal to One DS. */
export function FieldShell({ id, label, hideLabel, helper, error, disabled, children }: { id: string; label: string; hideLabel?: boolean; helper?: string; error?: string; disabled?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className={hideLabel ? "one-sr-only" : "label-md"}>{label}</label>
      {children}
      {error ? <span id={`${id}-note`} role="alert" className="body-sm" style={{ color: "var(--color-feedback-error-text)" }}>{error}</span>
        : helper ? <span id={`${id}-note`} className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{helper}</span> : null}
    </div>
  );
}

export const fieldStyle = (error?: string): React.CSSProperties => ({
  height: "var(--field-height)", padding: "0 var(--field-padding)", borderRadius: "var(--field-radius)", background: "var(--field-bg)", color: "var(--field-text)",
  border: `1px solid ${error ? "var(--field-border-error)" : "var(--field-border)"}`, width: "100%", boxSizing: "border-box",
});

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Modal behaviour: focus moves in on open, Tab stays inside, Escape closes, focus returns to the opener. */
export function useModal(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement>) {
  React.useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>(FOCUSABLE);
        if (!f.length) { e.preventDefault(); return; }
        const first = f[0]!, last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); opener?.focus(); };
  }, [open, onClose, ref]);
}

/** Closes a popup on Escape or a click outside. */
export function useDismiss(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement>) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    document.addEventListener("keydown", onKey); document.addEventListener("mousedown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [open, onClose, ref]);
}
