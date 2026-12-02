import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type ProviderRowProps = {
  /** Figma: State (variant) */
  state?: "available" | "connected";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Subtitle (text) */
  subtitle?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Status (text) */
  status?: string;
};

/** One DS Provider row: an integration to connect; Connect opens the provider's own consent screen, never asks for credentials in the row. */
export function ProviderRow({ state = "available", title = "Google Calendar", subtitle = "Two-way sync of bookings", icon, status = "Connected" }: ProviderRowProps) {
  return (
    <div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      {icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <div style={{ flex: 1 }}><span className="label-md">{title}</span><br /><span className="body-xs" style={muted}>{subtitle}</span></div>
      {state === "connected" ? <span className="label-sm" style={muted}>{status}</span> : <a href="#" aria-label={`Connect ${title}`} className="label-md" style={{ ...pill(), textDecoration: "none" }}>Connect</a>}
    </div>
  );
}
