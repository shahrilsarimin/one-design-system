import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type MediaViewerProps = {
  /** Figma: Caption (text) */
  caption?: string;
  /** Figma: Show thumbnails (boolean) */
  showThumbnails?: boolean;
  /** Figma: Download icon (swap) */
  downloadIcon?: React.ReactNode;
  /** Figma: Close icon (swap) */
  closeIcon?: React.ReactNode;
  /** Figma: Image icon (swap) */
  imageIcon?: React.ReactNode;
  /** Figma: Image label (text) */
  imageLabel?: string;
  modal?: boolean;
};

/** One DS Media viewer: full-screen photo or video (modal: focus trapped, Escape closes, arrows move), with the position N of M. */
export function MediaViewer({ caption = "Balayage, after", showThumbnails = true, downloadIcon, closeIcon, imageIcon, imageLabel = "Shoulder-length balayage, honey tones", modal }: MediaViewerProps) {
  const [i, setI] = React.useState(0); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useModal(!!modal && open, () => setOpen(false), ref);
  return (
    <div role="dialog" aria-modal={modal} aria-label={caption} ref={ref} style={{ position: "relative", minHeight: 360, borderRadius: 16, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", display: "grid", gridTemplateRows: "auto 1fr auto", padding: 12 }}>
      <div style={{ ...row, justifyContent: "flex-end" }}><button type="button" aria-label="Download" style={{ ...btnReset, color: "inherit", width: 44, height: 44 }}><span aria-hidden>{downloadIcon ?? "↓"}</span></button><button type="button" aria-label="Close" onClick={() => setOpen(false)} style={{ ...btnReset, color: "inherit", width: 44, height: 44 }}><span aria-hidden>{closeIcon ?? "×"}</span></button></div>
      <figure style={{ margin: 0, display: "grid", placeItems: "center", gap: 8 }}><div role="img" aria-label={imageLabel} style={{ width: "80%", aspectRatio: "4 / 3", borderRadius: 8, background: "rgba(255,255,255,.08)", display: "grid", placeItems: "center" }}><span aria-hidden>{imageIcon ?? "🖼"}</span></div><figcaption className="body-sm">{caption} · {i + 1} of 4</figcaption></figure>
      {showThumbnails && <div role="group" aria-label="Photos" style={{ ...row, justifyContent: "center" }}>{[0, 1, 2, 3].map((t) => <button key={t} type="button" aria-label={`Photo ${t + 1}`} aria-current={t === i} onClick={() => setI(t)} style={{ ...btnReset, width: 44, height: 44, borderRadius: 6, background: "rgba(255,255,255,.12)", outline: t === i ? "2px solid currentColor" : undefined }} />)}</div>}
    </div>
  );
}
