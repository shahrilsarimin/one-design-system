import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type StatusTimelineProps = {
  /** Figma: Progress (variant) */
  progress?: "in-progress" | "done" | "failed";
  /** Figma: Step title (text) */
  stepTitle?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Steps (slot) */
  steps?: React.ReactNode;
};

/** One DS Status timeline: where a multi-step process is now, with each step's state in words; failures say what to do. */
export function StatusTimeline({ progress = "in-progress", stepTitle = "Sending to your bank", showIcon = true, icon, steps }: StatusTimelineProps) {
  const labels = ["Payout requested", "Sending to your bank", "Received"]; const cur = progress === "done" ? 3 : 1;
  return (
    <ol aria-label="Payout status" style={{ listStyle: "none", margin: 0, padding: 0, ...stack("0px") }}>
      {steps ?? labels.map((l, i) => { const st = i < cur ? "done" : i === cur ? (progress === "failed" ? "failed" : progress === "done" ? "done" : "current") : "upcoming"; return <li key={l} aria-current={st === "current" ? "step" : undefined} style={{ display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", gap: 12, paddingBottom: 16 }}>
        <span aria-hidden style={{ width: 20, height: 20, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 12, background: st === "done" ? "var(--color-text-primary)" : st === "failed" ? "var(--color-feedback-error-icon)" : "var(--color-surface-sunken)", color: st === "done" || st === "failed" ? "var(--color-text-inverse)" : undefined }}>{showIcon ? (st === "done" ? "✓" : st === "failed" ? "!" : "") : ""}</span>
        <span><span className="label-md">{i === cur ? stepTitle : l}</span><span className="one-sr-only">, {st}</span><br /><span className="body-xs" style={muted}>{st === "failed" ? "Bank rejected the transfer. Check your account details." : st === "upcoming" ? "Next" : "2 Dec, 10:31"}</span></span></li>; })}
    </ol>
  );
}
