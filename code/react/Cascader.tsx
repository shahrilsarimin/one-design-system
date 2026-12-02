import * as React from "react";
import { fieldStyle, useDismiss } from "./_internal";

export type CascaderNode = { value: string; label: string; children?: CascaderNode[] };
export type CascaderProps = { label: string; options: CascaderNode[]; value: string[]; onChange: (path: string[]) => void; placeholder?: string; disabled?: boolean };

/** One DS Cascader: pick one item from a hierarchy (up to 3 levels) in one field. The field shows the whole path; each level is a list of buttons; a leaf closes the panel. */
export function Cascader({ label, options, value, onChange, placeholder = "Choose", disabled }: CascaderProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [path, setPath] = React.useState<string[]>(value);
  const ref = React.useRef<HTMLDivElement>(null);
  useDismiss(open, () => setOpen(false), ref);
  const labels: string[] = []; let level: CascaderNode[] | undefined = options;
  for (const v of value) { const n: CascaderNode | undefined = level?.find((x) => x.value === v); if (!n) break; labels.push(n.label); level = n.children; }
  const columns: CascaderNode[][] = [options]; let cur: CascaderNode[] | undefined = options;
  for (const v of path) { const n: CascaderNode | undefined = cur?.find((x) => x.value === v); if (!n?.children) break; columns.push(n.children); cur = n.children; }
  return (
    <div ref={ref} style={{ position: "relative", display: "grid", gap: "var(--space-stack-sm)", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      <span id={`${id}-l`} className="label-md">{label}</span>
      <button type="button" aria-haspopup="true" aria-expanded={open} aria-labelledby={`${id}-l ${id}-v`} disabled={disabled} onClick={() => { setPath(value); setOpen((o) => !o); }} className="body-lg" style={{ ...fieldStyle(), textAlign: "left" }}>
        <span id={`${id}-v`}>{labels.length ? labels.join(" / ") : placeholder}</span>
      </button>
      {open && (
        <div role="group" aria-label={label} style={{ position: "absolute", top: "100%", left: 0, zIndex: "var(--z-dropdown)" as unknown as number, marginTop: 4, display: "flex", borderRadius: "var(--radius-md)", background: "var(--color-surface-overlay)", boxShadow: "var(--elevation-2)", overflow: "hidden" }}>
          {columns.map((col, ci) => (
            <ul key={ci} aria-label={`Level ${ci + 1}`} style={{ listStyle: "none", margin: 0, padding: 4, minWidth: 180, borderLeft: ci ? "1px solid var(--color-border-subtle)" : undefined }}>
              {col.map((n) => (
                <li key={n.value}><button type="button" aria-current={path[ci] === n.value ? "true" : undefined} onClick={() => { const next = [...path.slice(0, ci), n.value]; setPath(next); if (!n.children) { onChange(next); setOpen(false); } }}
                  className="body-md" style={{ width: "100%", minHeight: 36, padding: "8px 12px", textAlign: "left", border: 0, borderRadius: "var(--radius-sm)", background: path[ci] === n.value ? "var(--color-surface-sunken)" : "transparent", display: "flex", justifyContent: "space-between" }}>
                  {n.label}{n.children && <span aria-hidden>›</span>}</button></li>
              ))}
            </ul>
          ))}
        </div>
      )}
    </div>
  );
}
