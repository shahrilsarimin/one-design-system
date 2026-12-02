import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type FileCardProps = {
  /** Figma: Layout (variant) */
  layout?: "tile" | "row" | "list";
};

/** One DS File card: a stored file to open; type and size are in its name for screen readers. */
export function FileCard({ layout = "tile" }: FileCardProps) {
  return (
    <a href="#" aria-label="Price list 2026.pdf, PDF, 1.2 MB" style={{ ...card, display: layout === "tile" ? "grid" : "flex", gap: 12, alignItems: "center", textDecoration: "none", color: "inherit", padding: layout === "list" ? "8px 0" : card.padding, boxShadow: layout === "list" ? "none" : card.boxShadow, borderRadius: layout === "list" ? 0 : card.borderRadius, borderBottom: layout === "list" ? "1px solid var(--color-border-subtle)" : undefined }}>
      <span aria-hidden className="label-xs" style={{ width: layout === "tile" ? "100%" : 40, height: layout === "tile" ? 96 : 40, borderRadius: 8, display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>PDF</span>
      <span style={stack("2px")}><span className="label-md">Price list 2026.pdf</span><span className="body-xs" style={muted}>1.2 MB · Updated 2 Dec</span></span>
    </a>
  );
}
