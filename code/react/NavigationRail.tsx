import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type NavigationRailProps = {
  /** Figma: Style (variant) */
  style?: "default" | "with-labels";
  /** Figma: Show fifth item (boolean) */
  showFifthItem?: boolean;
  /** Figma: Home icon (swap) */
  homeIcon?: React.ReactNode;
  /** Figma: Calendar icon (swap) */
  calendarIcon?: React.ReactNode;
  /** Figma: Inbox icon (swap) */
  inboxIcon?: React.ReactNode;
  /** Figma: User icon (swap) */
  userIcon?: React.ReactNode;
  /** Figma: Settings icon (swap) */
  settingsIcon?: React.ReactNode;
  /** Figma: Items (slot) */
  items?: React.ReactNode;
};

/** One DS Navigation rail: compact vertical navigation for tablet and laptop; icon-only items keep an accessible name. Up to 7 items, no nesting. */
export function NavigationRail({ style = "default", showFifthItem = true, homeIcon, calendarIcon, inboxIcon, userIcon, settingsIcon, items }: NavigationRailProps) {
  return (
    <nav aria-label="App" style={{ width: style === "with-labels" ? 88 : 72, ...stack("var(--space-stack-sm)"), padding: "12px 0", background: "var(--color-surface-sunken)", justifyItems: "center" }}>
      {items ?? ([[homeIcon, "Today"], [calendarIcon, "Calendar"], [inboxIcon, "Inbox"], [userIcon, "Customers"], ...(showFifthItem ? [[settingsIcon, "Settings"]] : [])] as [React.ReactNode, string][]).map(([ic, l], i) => <a key={l} href="#" aria-current={i === 0 ? "page" : undefined} aria-label={style === "with-labels" ? undefined : l}
        style={{ display: "grid", justifyItems: "center", gap: 4, padding: "8px 0", width: 64, borderRadius: "var(--radius-md)", color: "inherit", textDecoration: "none", background: i === 0 ? "var(--color-surface-base)" : undefined }}><span aria-hidden style={{ display: "flex", minHeight: 20 }}>{ic ?? "•"}</span>{style === "with-labels" && <span className="label-xs">{l}</span>}</a>)}
    </nav>
  );
}
