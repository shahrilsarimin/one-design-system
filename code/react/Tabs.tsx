import * as React from "react";

export type Tab = { id: string; label: string; disabled?: boolean };
export type TabsProps = { label: string; tabs: Tab[]; value: string; onChange: (id: string) => void; variant?: "underline" | "pill" };

/** One DS Tabs: WAI-ARIA tablist. Arrow keys move between tabs, Home and End jump, Enter or Space are not needed (selection follows focus). Panels use id `${id}-panel`. */
export function Tabs({ label, tabs, value, onChange, variant = "underline" }: TabsProps) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const enabled = tabs.map((t, i) => (t.disabled ? -1 : i)).filter((i) => i >= 0);
  const move = (from: number, step: number) => {
    const pos = enabled.indexOf(from);
    const next = enabled[(pos + step + enabled.length) % enabled.length]!;
    refs.current[next]?.focus();
    onChange(tabs[next]!.id);
  };
  return (
    <div role="tablist" aria-label={label} style={{ display: "flex", gap: variant === "pill" ? "var(--space-inline-sm)" : "var(--space-inline-lg)", borderBottom: variant === "underline" ? "1px solid var(--color-border-default)" : 0, overflowX: "auto" }}>
      {tabs.map((t, i) => {
        const sel = t.id === value;
        return (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${t.id}-tab`} aria-selected={sel} aria-controls={`${t.id}-panel`} tabIndex={sel ? 0 : -1} disabled={t.disabled}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); move(i, 1); } if (e.key === "ArrowLeft") { e.preventDefault(); move(i, -1); } if (e.key === "Home") { e.preventDefault(); move(enabled[0]!, 0); } if (e.key === "End") { e.preventDefault(); move(enabled[enabled.length - 1]!, 0); } }}
            className="label-md one-press" style={{ minHeight: 44, padding: variant === "pill" ? "0 var(--space-inset-md)" : 0, border: 0, background: variant === "pill" && sel ? "var(--color-action-primary-bg)" : "transparent",
              color: variant === "pill" && sel ? "var(--color-text-on-action)" : sel ? "var(--color-text-primary)" : "var(--color-text-secondary)", borderRadius: variant === "pill" ? "var(--radius-pill)" : 0,
              boxShadow: variant === "underline" && sel ? "inset 0 -2px 0 var(--color-text-primary)" : "none", opacity: t.disabled ? "var(--opacity-disabled)" : undefined, whiteSpace: "nowrap" }}>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
