import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type ProgressRingProps = {
  /** Figma: Value (variant) */
  value?: "0" | "25" | "50" | "75" | "100";
  /** Figma: Show value (boolean) */
  showValue?: boolean;
  label?: string;
};

/** One DS Progress ring: progress toward a known total in a small space (role progressbar with a value); use a bar when there is room. */
export function ProgressRing({ value = "0", showValue = true, label = "Profile complete" }: ProgressRingProps) {
  const n = Number(value ?? "50");
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={n} aria-valuemin={0} aria-valuemax={100} style={{ position: "relative", width: 64, height: 64 }}>
      <svg width={64} height={64} viewBox="0 0 64 64" aria-hidden><circle cx={32} cy={32} r={28} fill="none" stroke="var(--color-surface-sunken)" strokeWidth={6} />
        <circle cx={32} cy={32} r={28} fill="none" stroke="var(--color-text-primary)" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${(n / 100) * 175.9} 175.9`} transform="rotate(-90 32 32)" /></svg>
      {showValue && <span aria-hidden className="label-sm" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{n}%</span>}
    </div>
  );
}
