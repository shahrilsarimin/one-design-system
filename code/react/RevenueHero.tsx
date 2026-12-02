import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type RevenueHeroProps = {
  /** Figma: Tone (variant) */
  tone?: "plain" | "gradient";
  /** Figma: Account label (text) */
  accountLabel?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Balance (text) */
  balance?: string;
  /** Figma: Cents (text) */
  cents?: string;
  /** Figma: Delta (text) */
  delta?: string;
  /** Figma: Quick actions (slot) */
  quickActions?: React.ReactNode;
};

/** One DS Revenue hero: the headline figure of a business home screen: today's revenue or bookings, its change in words, quick actions under it. One per screen. */
export function RevenueHero({ tone = "plain", accountLabel = "Today's revenue", showIcon = true, icon, balance = "RM 2,450", cents = ".00", delta = "Up 12% on last Tuesday", quickActions }: RevenueHeroProps) {
  return (
    <section aria-label={accountLabel} className={tone === "gradient" ? "one-gradient" : undefined} style={{ ...stone, background: tone === "gradient" ? undefined : stone.background, ...stack("var(--space-stack-md)") }}>
      <span className="label-sm" style={{ ...row, gap: 6, ...muted }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{accountLabel}</span>
      <p style={{ margin: 0 }} className="numeric-xl"><span>{balance}</span><span className="numeric-md" style={muted}>{cents}</span></p>
      <span className="body-sm" aria-label={`Change: ${delta}`}>{delta}</span>
      {quickActions}
    </section>
  );
}
