import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type DocumentViewerProps = {
  /** Figma: Mode (variant) */
  mode?: "page" | "extraction";
  /** Figma: File name (text) */
  fileName?: string;
  /** Figma: File icon (swap) */
  fileIcon?: React.ReactNode;
  /** Figma: Zoom out icon (swap) */
  zoomOutIcon?: React.ReactNode;
  /** Figma: Zoom in icon (swap) */
  zoomInIcon?: React.ReactNode;
  /** Figma: Previous page icon (swap) */
  previousPageIcon?: React.ReactNode;
  /** Figma: Next page icon (swap) */
  nextPageIcon?: React.ReactNode;
  /** Figma: Page count (text) */
  pageCount?: string;
  /** Figma: Zoom level (text) */
  zoomLevel?: string;
};

/** One DS Document viewer: reads a document page by page; extraction mode puts the found values beside the page so people can check them. */
export function DocumentViewer({ mode = "page", fileName = "Invoice 0412.pdf", fileIcon, zoomOutIcon, zoomInIcon, previousPageIcon, nextPageIcon, pageCount = "1 of 3", zoomLevel = "100%" }: DocumentViewerProps) {
  return (
    <section aria-label={fileName} style={{ ...card, padding: 0, overflow: "hidden" }}>
      <div role="toolbar" aria-label="Document controls" style={{ ...row, padding: 8, borderBottom: "1px solid var(--color-border-subtle)" }}>
        <span aria-hidden style={{ display: "flex" }}>{fileIcon ?? "📄"}</span><span className="label-md" style={{ flex: 1 }}>{fileName}</span>
        <button type="button" aria-label="Previous page" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{previousPageIcon ?? "‹"}</span></button><span className="label-sm">{pageCount}</span><button type="button" aria-label="Next page" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{nextPageIcon ?? "›"}</span></button>
        <button type="button" aria-label="Zoom out" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{zoomOutIcon ?? "−"}</span></button><span className="label-sm">{zoomLevel}</span><button type="button" aria-label="Zoom in" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>{zoomInIcon ?? "+"}</span></button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: mode === "extraction" ? "1fr 1fr" : "1fr", minHeight: 240 }}>
        <div style={{ background: "var(--color-surface-sunken)", padding: 24 }}><div aria-hidden style={{ background: "var(--color-surface-base)", height: 200, borderRadius: 4 }} /></div>
        {mode === "extraction" && <dl className="body-sm" style={{ margin: 0, padding: 16 }}><dt style={muted}>Total</dt><dd style={{ margin: 0 }}>RM 1,240.00</dd></dl>}
      </div>
    </section>
  );
}
