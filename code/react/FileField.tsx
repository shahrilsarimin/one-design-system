import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type FileFieldProps = {
  /** Figma: State (variant) */
  state?: "empty" | "selected" | "error" | "disabled";
  /** Figma: Label (text) */
  label?: string;
};

/** One DS File field: picks one file inside a form at text-field height; allowed types and size are said first, and why a file was rejected. */
export function FileField({ state = "empty", label = "Business licence" }: FileFieldProps) {
  const id = React.useId(); const [name, setName] = React.useState(state === "selected" ? "licence-2026.pdf" : "");
  return (
    <div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <div style={{ ...fieldStyle(state === "error" ? "e" : undefined), display: "flex", alignItems: "center", gap: 8, padding: "0 4px 0 12px" }}>
        <span className="body-md" style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", ...(name ? {} : muted) }}>{name || "No file chosen"}</span>
        <input id={id} type="file" disabled={state === "disabled"} aria-invalid={state === "error" ? true : undefined} aria-describedby={`${id}-n`} onChange={(e) => setName(e.target.files?.[0]?.name ?? "")} className="one-sr-only" />
        <label htmlFor={id} className="label-md" style={{ ...pill(), cursor: "pointer" }}>Choose file</label>
      </div>
      <span id={`${id}-n`} role={state === "error" ? "alert" : undefined} className="body-sm" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "error" ? "That file is over 10 MB" : "PDF, up to 10 MB"}</span>
    </div>
  );
}
