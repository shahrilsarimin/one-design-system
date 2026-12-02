import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type FileUploadProps = {
  /** Figma: State (variant) */
  state?: "default" | "dragover" | "uploading" | "done" | "disabled";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Hint (text) */
  hint?: string;
  /** Figma: Filename (text) */
  filename?: string;
};

/** One DS File upload: drop a file or choose one; types and size limit are stated first, progress is announced, the form stays usable. */
export function FileUpload({ state = "default", title = "Drop a file or choose one", showIcon = true, icon, hint = "PDF or image, up to 10 MB", filename = "menu-2026.pdf" }: FileUploadProps) {
  const [over, setOver] = React.useState(false); const [name, setName] = React.useState("");
  return (
    <label onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); setName(e.dataTransfer.files[0]?.name ?? ""); }}
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-stack-sm)", padding: "var(--space-inset-lg)", borderRadius: "var(--radius-lg)", border: `1px dashed ${over || state === "dragover" ? "var(--color-text-primary)" : "var(--color-border-strong)"}`, background: "var(--color-surface-sunken)", textAlign: "center", cursor: state === "disabled" ? "not-allowed" : "pointer", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <span className="label-lg">{title}</span><span className="body-sm" style={muted}>{hint}</span>
      <input type="file" className="one-sr-only" disabled={state === "disabled"} onChange={(e) => setName(e.target.files?.[0]?.name ?? "")} />
      <span aria-live="polite" className="body-sm">{state === "uploading" ? `Uploading ${name || filename}…` : (name || (state === "done" ? filename : ""))}</span>
    </label>
  );
}
