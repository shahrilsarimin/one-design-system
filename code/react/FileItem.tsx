import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type FileItemProps = {
  /** Figma: State (variant) */
  state?: "uploading" | "done" | "error";
  /** Figma: File name (text) */
  fileName?: string;
  /** Figma: File icon (swap) */
  fileIcon?: React.ReactNode;
};

/** One DS File item: one file being uploaded or attached: name, progress, result, and a remove or retry action. */
export function FileItem({ state = "uploading", fileName = "Price list 2026.pdf", fileIcon }: FileItemProps) {
  return (
    <div style={{ ...row, ...card, padding: "var(--space-inset-sm)" }}>
      <span aria-hidden style={{ display: "flex" }}>{fileIcon ?? "📄"}</span>
      <div style={{ flex: 1, ...stack("4px") }}><span className="label-md">{fileName}</span>
        {state === "uploading" && <progress aria-label={`Uploading ${fileName}`} value={60} max={100} style={{ width: "100%", accentColor: "var(--color-action-primary-bg)" }} />}
        <span role={state === "error" ? "alert" : "status"} className="body-xs" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "uploading" ? "Uploading, 60%" : state === "done" ? "Uploaded · 1.2 MB" : "Upload failed. File is over 10 MB."}</span></div>
      <button type="button" aria-label={state === "error" ? `Retry ${fileName}` : `Remove ${fileName}`} style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden>{state === "error" ? "↻" : "×"}</span></button>
    </div>
  );
}
