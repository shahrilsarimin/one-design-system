import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type NotificationItemProps = {
  /** Figma: State (variant) */
  state?: "unread" | "read";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Time (text) */
  time?: string;
};

/** One DS Notification item: one inbox entry; unread is said in words as well as the dot. No notifications for things the user just did. */
export function NotificationItem({ state = "unread", title = "New booking", body = "Aisyah Rahman · Tue 2 Dec, 10:30", icon, time = "2 min" }: NotificationItemProps) {
  return (
    <article style={{ ...row, alignItems: "flex-start", padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      {icon && <span aria-hidden style={{ display: "flex", marginTop: 2 }}>{icon}</span>}
      <div style={{ flex: 1, ...stack("var(--space-stack-xs)") }}><h3 className="label-md" style={{ margin: 0 }}>{state === "unread" && <span className="one-sr-only">Unread: </span>}{title}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{body}</p></div>
      <time className="body-xs" style={muted}>{time}</time>{state === "unread" && <span aria-hidden style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-text-primary)", marginTop: 6 }} />}
    </article>
  );
}
