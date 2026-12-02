import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type CameraViewfinderProps = {
  /** Figma: Mode (variant) */
  mode?: "scan-code" | "document" | "face";
  /** Figma: Show shutter (boolean) */
  showShutter?: boolean;
  /** Figma: Close icon (swap) */
  closeIcon?: React.ReactNode;
};

/** One DS Camera viewfinder: frames the camera for a code, document or face with one plain instruction; a file upload is always offered as an alternative. */
export function CameraViewfinder({ mode = "scan-code", showShutter = true, closeIcon }: CameraViewfinderProps) {
  const hint = mode === "document" ? "Fit the whole document in the frame" : mode === "face" ? "Centre your face in the circle" : "Point at the QR code";
  return (
    <div role="group" aria-label={hint} style={{ position: "relative", height: 420, maxWidth: 320, borderRadius: 24, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", overflow: "hidden" }}>
      <button type="button" aria-label="Close camera" style={{ ...btnReset, color: "inherit", position: "absolute", top: 8, left: 8, width: 44, height: 44 }}><span aria-hidden>{closeIcon ?? "×"}</span></button>
      <span aria-hidden style={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%, -50%)", width: mode === "document" ? 240 : 200, height: mode === "document" ? 160 : 200, borderRadius: mode === "face" ? "50%" : 16, border: "2px solid currentColor" }} />
      <p role="status" className="body-sm" style={{ position: "absolute", left: 0, right: 0, bottom: 96, textAlign: "center", margin: 0 }}>{hint}</p>
      {showShutter && <button type="button" aria-label="Take photo" style={{ ...btnReset, position: "absolute", left: "50%", bottom: 20, transform: "translateX(-50%)", width: 64, height: 64, borderRadius: "50%", border: "4px solid currentColor" }} />}
    </div>
  );
}
