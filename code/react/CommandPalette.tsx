import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type CommandPaletteProps = {
  /** Figma: State (variant) */
  state?: "open" | "empty";
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Results (slot) */
  results?: React.ReactNode;
};

/** One DS Command palette: keyboard search for pages and actions (Ctrl or Cmd + K): a dialog with a combobox and a listbox; the result count is announced. Never the only route to a feature. */
export function CommandPalette({ state = "open", showIcon = true, icon, results }: CommandPaletteProps) {
  const id = React.useId(); const [q, setQ] = React.useState(state === "empty" ? "zzz" : ""); const all = ["New booking", "Open calendar", "Invite staff", "Export report"]; const hits = all.filter((a) => a.toLowerCase().includes(q.toLowerCase()));
  return (
    <div role="dialog" aria-modal="true" aria-label="Command palette" style={{ width: "min(100%, 560px)", ...card, padding: 0, boxShadow: "var(--elevation-4)" }}>
      <div style={{ ...row, padding: 12, borderBottom: "1px solid var(--color-border-subtle)" }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
        <input autoFocus role="combobox" aria-expanded="true" aria-controls={`${id}-r`} aria-label="Search commands" value={q} onChange={(e) => setQ(e.target.value)} className="body-lg" style={{ flex: 1, border: 0, background: "transparent" }} /></div>
      <ul id={`${id}-r`} role="listbox" aria-label="Results" style={{ listStyle: "none", margin: 0, padding: 6 }}>
        {results ?? (hits.length ? hits.map((h, i) => <li key={h} role="option" aria-selected={i === 0} className="body-md" style={{ padding: "8px 12px", borderRadius: "var(--radius-sm)", background: i === 0 ? "var(--color-surface-sunken)" : undefined }}>{h}</li>) : <li role="option" aria-selected={false} aria-disabled="true" className="body-md" style={{ padding: "8px 12px", ...muted }}>No results for "{q}"</li>)}
      </ul>
      <span aria-live="polite" className="one-sr-only">{hits.length} results</span>
    </div>
  );
}
