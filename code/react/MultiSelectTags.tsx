import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type MultiSelectTagsProps = {
  /** Figma: State (variant) */
  state?: "default" | "focus" | "disabled";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Tags (slot) */
  tags?: React.ReactNode;
  values?: string[];
};

/** One DS Multi-select tags: pick many values shown as removable tags. Enter adds, Backspace removes the last, each tag has a named remove button. */
export function MultiSelectTags({ state = "default", label = "Services", tags, values = ["Haircut", "Colour"] }: MultiSelectTagsProps) {
  const id = React.useId(); const [list, setList] = React.useState(values); const [draft, setDraft] = React.useState("");
  return (
    <div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <div style={{ ...fieldStyle(), height: "auto", minHeight: "var(--field-height)", display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", padding: 6 }}>
        {tags ?? list.map((t) => <span key={t} className="label-sm" style={{ ...pill(), height: 28, paddingRight: 4 }}>{t}<button type="button" aria-label={`Remove ${t}`} disabled={state === "disabled"} onClick={() => setList(list.filter((x) => x !== t))} style={{ ...btnReset, width: 24, height: 24 }}><span aria-hidden>×</span></button></span>)}
        <input id={id} disabled={state === "disabled"} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && draft.trim()) { e.preventDefault(); setList([...list, draft.trim()]); setDraft(""); } if (e.key === "Backspace" && !draft) setList(list.slice(0, -1)); }} className="body-md" style={{ flex: 1, minWidth: 80, border: 0, background: "transparent" }} />
      </div>
    </div>
  );
}
