import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type LoadingScreenProps = {
  /** Figma: Platform (variant) */
  platform?: "ios" | "android" | "iphone-duo" | "tablet" | "web-mobile" | "web-desktop";
  /** Figma: Layout (variant) */
  layout?: "list" | "dashboard";
};

/** One DS Loading screen: a whole screen while its data loads: skeletons in the real layout, announced once, never an endless spinner. */
export function LoadingScreen({ platform = "ios", layout = "list" }: LoadingScreenProps) {
  return (
    <div role="status" aria-busy="true" aria-label="Loading bookings" style={{ maxWidth: platform === "web-desktop" ? 960 : platform === "tablet" ? 720 : 390, padding: 16, ...stack("12px") }}>
      <span className="one-sr-only">Loading bookings…</span>
      {[0, 1, 2, 3].map((i) => layout === "dashboard" && i === 0 ? <div key={i} aria-hidden className="one-skeleton" style={{ height: 120, borderRadius: 16 }} />
        : <div key={i} aria-hidden style={{ ...row }}><span className="one-skeleton" style={{ width: 40, height: 40, borderRadius: "50%" }} /><span style={{ flex: 1, ...stack("6px") }}><span className="one-skeleton" style={{ height: 12, width: "60%", borderRadius: 4 }} /><span className="one-skeleton" style={{ height: 10, width: "40%", borderRadius: 4 }} /></span></div>)}
    </div>
  );
}
