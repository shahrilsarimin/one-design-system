import * as React from "react";
import { fieldStyle } from "./_internal";

export type ComboboxOption = { value: string; label: string };
export type ComboboxProps = { label: string; options: ComboboxOption[]; value: string | null; onChange: (value: string | null) => void; placeholder?: string; icon?: React.ReactNode; emptyText?: string; error?: string; disabled?: boolean };

/** One DS Combobox: type to filter, ARIA 1.2 combobox with a listbox. Arrow keys move, Enter picks, Escape closes; matched text is highlighted; an empty result says so. Use Select for fewer than 8 options. */
export function Combobox({ label, options, value, onChange, placeholder, icon, emptyText = "No matches", error, disabled }: ComboboxProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState(options.find((o) => o.value === value)?.label ?? "");
  const [active, setActive] = React.useState(0);
  const list = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const pick = (o: ComboboxOption) => { onChange(o.value); setQuery(o.label); setOpen(false); };
  const mark = (t: string) => { const q = query.trim(); const i = q ? t.toLowerCase().indexOf(q.toLowerCase()) : -1; return i < 0 ? t : <>{t.slice(0, i)}<mark style={{ background: "transparent", fontWeight: 600, color: "inherit" }}>{t.slice(i, i + q.length)}</mark>{t.slice(i + q.length)}</>; };
  return (
    <div style={{ position: "relative", display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <div style={{ position: "relative" }}>
        {icon && <span aria-hidden style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", display: "flex", color: "var(--color-text-secondary)" }}>{icon}</span>}
        <input id={id} role="combobox" aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list" aria-activedescendant={open && list[active] ? `${id}-o${active}` : undefined}
          aria-invalid={error ? true : undefined} disabled={disabled} value={query} placeholder={placeholder}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); if (!e.target.value) onChange(null); }}
          onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, list.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter" && open && list[active]) { e.preventDefault(); pick(list[active]!); }
            else if (e.key === "Escape") setOpen(false);
          }}
          className="body-lg" style={{ ...fieldStyle(error), paddingLeft: icon ? 40 : undefined }} />
      </div>
      {open && (
        <ul id={`${id}-list`} role="listbox" aria-label={label} style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: "var(--z-dropdown)" as unknown as number, margin: "4px 0 0", padding: 4, listStyle: "none", borderRadius: "var(--radius-md)", background: "var(--color-surface-overlay)", boxShadow: "var(--elevation-2)", maxHeight: 280, overflowY: "auto" }}>
          {list.length ? list.map((o, i) => (
            <li key={o.value} id={`${id}-o${i}`} role="option" aria-selected={o.value === value} onMouseDown={(e) => { e.preventDefault(); pick(o); }} onMouseEnter={() => setActive(i)}
              className="body-md" style={{ padding: "8px 12px", borderRadius: "var(--radius-sm)", minHeight: 36, background: i === active ? "var(--color-surface-sunken)" : undefined, cursor: "pointer" }}>{mark(o.label)}</li>
          )) : <li role="option" aria-disabled="true" aria-selected="false" className="body-md" style={{ padding: "8px 12px", color: "var(--color-text-secondary)" }}>{emptyText}</li>}
        </ul>
      )}
      {error && <span role="alert" className="body-sm" style={{ color: "var(--color-feedback-error-text)" }}>{error}</span>}
    </div>
  );
}
