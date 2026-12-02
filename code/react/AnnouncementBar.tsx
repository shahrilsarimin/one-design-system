import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type AnnouncementBarProps = {
  /** Figma: Tone (variant) */
  tone?: "dark" | "stone";
  /** Figma: Message (text) */
  message?: string;
  /** Figma: Chevron icon (swap) */
  chevronIcon?: React.ReactNode;
  /** Figma: Link label (text) */
  linkLabel?: string;
  href?: string;
};

/** One DS Announcement bar: one promo line above the header with a link; never stack several, use Banner for urgent errors. */
export function AnnouncementBar({ tone = "dark", message = "New: deposits for no-shows.", chevronIcon, linkLabel = "See how", href = "#" }: AnnouncementBarProps) {
  return (
    <aside aria-label="Announcement" style={{ ...row, justifyContent: "center", padding: "10px var(--layout-margin)", background: tone === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: tone === "dark" ? "var(--color-text-inverse)" : undefined }} className="body-sm">
      <span>{message}</span><a href={href} className="label-sm" style={{ color: "inherit", display: "inline-flex", alignItems: "center", gap: 4 }}>{linkLabel}{chevronIcon && <span aria-hidden style={{ display: "flex" }}>{chevronIcon}</span>}</a>
    </aside>
  );
}
