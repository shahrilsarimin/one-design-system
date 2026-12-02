import * as React from "react";
import { useDismiss } from "./_internal";

export type SplitButtonProps = { label: string; onClick: () => void; options: { label: string; onSelect: () => void }[]; variant?: "primary" | "secondary"; disabled?: boolean; menuLabel?: string };

/** One DS Split button: the main action on the left, a menu button (aria-haspopup="menu") with alternatives on the right. Arrow keys move in the menu, Escape closes and returns focus. Never hide the main action in the menu. */
export function SplitButton({ label, onClick, options, variant = "primary", disabled, menuLabel = "More options" }: SplitButtonProps) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLDivElement>(null); const trigger = React.useRef<HTMLButtonElement>(null);
  const items = React.useRef<(HTMLButtonElement | null)[]>([]);
  useDismiss(open, () => { setOpen(false); trigger.current?.focus(); }, wrap);
  React.useEffect(() => { if (open) items.current[0]?.focus(); }, [open]);
  const fill = variant === "primary" ? { background: "var(--button-primary-bg)", color: "var(--button-primary-label)" } : { background: "var(--button-secondary-bg)", color: "var(--button-secondary-label)" };
  const part: React.CSSProperties = { ...fill, border: 0, height: "var(--button-height-md)", padding: "0 var(--button-padding-x)", opacity: disabled ? "var(--opacity-disabled)" : undefined };
  return (
    <div ref={wrap} style={{ position: "relative", display: "inline-flex", borderRadius: "var(--radius-pill)", overflow: "visible", boxShadow: variant === "secondary" ? "var(--elevation-1)" : undefined }}>
      <button type="button" disabled={disabled} onClick={onClick} className="label-md" style={{ ...part, borderRadius: "var(--radius-pill) 0 0 var(--radius-pill)" }}>{label}</button>
      <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={open} aria-label={menuLabel} disabled={disabled} onClick={() => setOpen((o) => !o)}
        style={{ ...part, padding: "0 12px", borderRadius: "0 var(--radius-pill) var(--radius-pill) 0", borderLeft: "1px solid rgb(255 255 255 / 0.24)" }}><span aria-hidden>▾</span></button>
      {open && (
        <div role="menu" aria-label={menuLabel} onKeyDown={(e) => { const i = items.current.indexOf(document.activeElement as HTMLButtonElement);
          if (e.key === "ArrowDown") { e.preventDefault(); items.current[(i + 1) % options.length]?.focus(); }
          if (e.key === "ArrowUp") { e.preventDefault(); items.current[(i - 1 + options.length) % options.length]?.focus(); } }}
          style={{ position: "absolute", top: "100%", right: 0, marginTop: 4, minWidth: 200, padding: 4, borderRadius: "var(--radius-md)", background: "var(--color-surface-overlay)", boxShadow: "var(--elevation-2)", zIndex: "var(--z-dropdown)" as unknown as number }}>
          {options.map((o, i) => <button key={o.label} ref={(el) => { items.current[i] = el; }} role="menuitem" type="button" tabIndex={-1} onClick={() => { o.onSelect(); setOpen(false); trigger.current?.focus(); }}
            className="body-md" style={{ display: "block", width: "100%", minHeight: 36, padding: "8px 12px", textAlign: "left", border: 0, borderRadius: "var(--radius-sm)", background: "transparent" }}>{o.label}</button>)}
        </div>
      )}
    </div>
  );
}
