import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type BannerProps = {
  /** Figma: Tone (variant) */
  tone?: "info" | "success" | "warning" | "error";
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Show action (boolean) */
  showAction?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  message?: string;
  actionLabel?: string;
};

/** One DS Banner: a page-wide message about the system or account, above the content; errors and warnings interrupt, info waits politely. */
export function Banner({ tone = "info", showIcon = true, showAction = true, icon, message = "Payouts are paused until you confirm your bank account.", actionLabel = "Confirm account" }: BannerProps) {
  const fb = (t: string) => ({ background: `var(--color-feedback-${t}-surface)`, color: `var(--color-feedback-${t}-text)`, borderColor: `var(--color-feedback-${t}-border)` });
  return (
    <div role={tone === "error" || tone === "warning" ? "alert" : "status"} style={{ ...fb(tone ?? "info"), ...row, padding: "12px var(--layout-margin)", borderBottom: "1px solid", flexWrap: "wrap" }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? (tone === "success" ? "✓" : tone === "info" ? "i" : "!")}</span>}
      <span className="body-sm" style={{ flex: 1, minWidth: 200 }}>{message}</span>
      {showAction && <a href="#" className="label-sm" style={{ color: "inherit" }}>{actionLabel}</a>}
    </div>
  );
}
