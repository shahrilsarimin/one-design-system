import * as React from "react";
export type SegmentedControlProps = { options: string[]; value: string; onChange: (v: string) => void; label: string; disabled?: boolean };

/** One DS Segmented control: stone pill track, selected segment white with elevation/1. 2 to 4 options. Segments are 32 high; .one-hit extends the hit area to the touch target. */
export function SegmentedControl({ options, value, onChange, label, disabled }: SegmentedControlProps) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  // If no option is selected, the first one takes the tab stop so the group stays keyboard reachable.
  const tabStop = options.includes(value) ? value : options[0];
  // WAI-ARIA radio group: one tab stop, arrow keys move and select.
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    const to = e.key === "Home" ? 0 : e.key === "End" ? options.length - 1 : step ? (i + step + options.length) % options.length : -1;
    if (to < 0) return;
    e.preventDefault();
    onChange(options[to]);
    refs.current[to]?.focus();
  };
  return (
    <div role="radiogroup" aria-label={label} aria-disabled={disabled || undefined} style={{ display: "inline-flex", gap: "var(--space-inline-xs)", padding: "var(--space-inset-xs)", borderRadius: "var(--radius-pill)", background: disabled ? "var(--color-action-disabled-bg)" : "var(--color-surface-sunken)" }}>
      {options.map((o, i) => (
        <button key={o} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={o === value} tabIndex={o === tabStop && !disabled ? 0 : -1} disabled={disabled}
          onClick={() => onChange(o)} onKeyDown={(e) => onKeyDown(e, i)} className="label-md one-hit"
          style={{ height: "var(--button-height-sm)", padding: "0 var(--space-inline-lg)", borderRadius: "var(--radius-pill)", border: 0, background: o === value ? "var(--color-surface-raised)" : "transparent",
            boxShadow: o === value ? "var(--elevation-1)" : "none", color: disabled ? "var(--color-text-disabled)" : o === value ? "var(--color-text-primary)" : "var(--color-text-secondary)", cursor: disabled ? "not-allowed" : undefined }}>{o}</button>
      ))}
    </div>
  );
}
