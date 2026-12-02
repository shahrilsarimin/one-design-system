import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type InlineEditProps = {
  /** Figma: State (variant) */
  state?: "read" | "hover" | "edit" | "saving";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Value (text) */
  value?: string;
  /** Figma: Field value (text) */
  fieldValue?: string;
  /** Figma: Status (text) */
  status?: string;
};

/** One DS Inline edit: changes one value in place: Enter saves, Escape cancels, a quiet Saved confirms. Use a form when a value needs several fields. */
export function InlineEdit({ state = "read", label = "Business name", value = "Seri Studio", fieldValue = "Seri Studio", status = "Saving…" }: InlineEditProps) {
  const id = React.useId(); const [editing, setEditing] = React.useState(state === "edit"); const [saved, setSaved] = React.useState(value ?? ""); const [draft, setDraft] = React.useState(fieldValue ?? value ?? ""); const [msg, setMsg] = React.useState("");
  return (
    <div style={stack("var(--space-stack-xs)")}>
      <span id={`${id}-l`} className="label-sm" style={muted}>{label}</span>
      {editing ? <input autoFocus aria-labelledby={`${id}-l`} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { setSaved(draft); setEditing(false); setMsg("Saved"); } if (e.key === "Escape") { setDraft(saved); setEditing(false); } }} className="body-lg" style={{ ...fieldStyle(), height: 40 }} />
        : <div style={row}><span className="body-lg">{saved}</span><button type="button" aria-label={`Edit ${label}`} onClick={() => setEditing(true)} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>Edit</button></div>}
      <span aria-live="polite" className="body-sm" style={muted}>{state === "saving" ? status : msg}</span>
    </div>
  );
}
