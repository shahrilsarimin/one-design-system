import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type WatermarkProps = {
  /** Figma: Text (variant) */
  text?: "draft" | "sample" | "confidential";
  /** Figma: Document title (text) */
  documentTitle?: string;
  /** Figma: Content body (text) */
  contentBody?: string;
};

/** One DS Watermark: marks a document as Draft, Sample or Confidential; the status is also in the title text, not only in the faint mark. */
export function Watermark({ text = "draft", documentTitle = "Service agreement", contentBody = "This agreement sets out the services Seri Studio provides and the fees that apply." }: WatermarkProps) {
  const label = (text ?? "draft").charAt(0).toUpperCase() + (text ?? "draft").slice(1);
  return (
    <article aria-label={`${documentTitle}, ${label}`} style={{ position: "relative", ...card, minHeight: 240, overflow: "hidden" }}>
      <span aria-hidden className="display-lg" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", transform: "rotate(-24deg)", color: "var(--color-text-primary)", opacity: 0.06, pointerEvents: "none", userSelect: "none" }}>{label.toUpperCase()}</span>
      <h2 className="label-lg" style={{ margin: 0, position: "relative" }}>{documentTitle} <span className="label-xs" style={{ ...pill(), height: 22 }}>{label}</span></h2>
      <p className="body-sm" style={{ position: "relative", ...muted }}>{contentBody}</p>
    </article>
  );
}
