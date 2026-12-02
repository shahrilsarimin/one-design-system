import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type SectionHeaderProps = {
  /** Figma: Size (variant) */
  size?: "large" | "medium";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Show action (boolean) */
  showAction?: boolean;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Eyebrow (text) */
  eyebrow?: string;
  /** Figma: Description (text) */
  description?: string;
  /** Figma: Show eyebrow (boolean) */
  showEyebrow?: boolean;
  /** Figma: Show description (boolean) */
  showDescription?: boolean;
  /** Figma: Action label (text) */
  actionLabel?: string;
};

/** One DS Section header: titles a section with an optional standalone link that makes sense on its own (View all upcoming). */
export function SectionHeader({ size = "large", title = "Upcoming", showAction = true, showIcon = true, icon, eyebrow = "This week", description = "Bookings in the next 7 days", showEyebrow = true, showDescription = true, actionLabel = "View all" }: SectionHeaderProps) {
  return (
    <div style={{ ...row, justifyContent: "space-between", alignItems: "flex-end" }}>
      <div style={stack("var(--space-stack-xs)")}>{showEyebrow && <span className="label-sm" style={muted}>{eyebrow}</span>}
        <h2 className={size === "large" ? "heading-md" : "label-lg"} style={{ margin: 0, ...row, gap: 8 }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{title}</h2>
        {showDescription && <p className="body-sm" style={{ margin: 0, ...muted }}>{description}</p>}</div>
      {showAction && <a href="#" className="one-link-standalone label-md">{actionLabel}<span className="one-sr-only"> {title}</span></a>}
    </div>
  );
}
