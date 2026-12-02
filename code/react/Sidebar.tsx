import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type SidebarProps = {
  /** Figma: State (variant) */
  state?: "expanded" | "collapsed";
  /** Figma: Workspace label (text) */
  workspaceLabel?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Show avatar (boolean) */
  showAvatar?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Nav items (slot) */
  navItems?: React.ReactNode;
  /** Figma: Agent label (text) */
  agentLabel?: string;
  /** Figma: Agent meta (text) */
  agentMeta?: string;
  /** Figma: User name (text) */
  userName?: string;
  /** Figma: User role (text) */
  userRole?: string;
};

/** One DS Sidebar: app navigation on tablet and up; collapsed keeps each link named. One level of nesting at most. */
export function Sidebar({ state = "expanded", workspaceLabel = "Seri Studio", showIcon = true, showAvatar = true, icon, navItems, agentLabel = "AI receptionist", agentMeta = "Answered 12 today", userName = "Nurul Huda", userRole = "Owner" }: SidebarProps) {
  return (
    <nav aria-label="App" style={{ width: state === "collapsed" ? 72 : 260, height: "100%", display: "grid", gridTemplateRows: "auto 1fr auto", gap: "var(--space-stack-md)", padding: "var(--space-inset-md)", background: "var(--color-surface-sunken)" }}>
      <div style={row}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{state !== "collapsed" && <span className="label-lg">{workspaceLabel}</span>}</div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("var(--space-stack-xs)") }}>{navItems ?? ["Today", "Calendar", "Customers", "Reports"].map((l, i) => <li key={l}><a href="#" aria-current={i === 0 ? "page" : undefined} aria-label={state === "collapsed" ? l : undefined} className="label-md" style={{ display: "block", padding: "10px 12px", borderRadius: "var(--radius-md)", color: "inherit", textDecoration: "none", background: i === 0 ? "var(--color-surface-base)" : undefined }}>{state === "collapsed" ? l[0] : l}</a></li>)}</ul>
      <div style={stack("var(--space-stack-sm)")}>
        {state !== "collapsed" && <div style={{ ...card, padding: 12 }}><span className="label-sm">{agentLabel}</span><br /><span className="body-xs" style={muted}>{agentMeta}</span></div>}
        <div style={row}>{showAvatar && <span aria-hidden className="label-sm" style={{ width: 32, height: 32, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-base)" }}>{userName.slice(0, 1)}</span>}{state !== "collapsed" && <span className="body-sm">{userName}<br /><span style={muted}>{userRole}</span></span>}</div>
      </div>
    </nav>
  );
}
