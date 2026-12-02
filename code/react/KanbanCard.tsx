import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type KanbanCardProps = {
  /** Figma: State (variant) */
  state?: "default" | "dragging";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Due label (text) */
  dueLabel?: string;
  /** Figma: Comment count (text) */
  commentCount?: string;
  /** Figma: Show move (boolean) */
  showMove?: boolean;
};

/** One DS Kanban card: one work item on a board; Move to opens a menu so moving never depends on drag. Up to 3 meta items. */
export function KanbanCard({ state = "default", title = "Restock colour range", icon, dueLabel = "Due Fri", commentCount = "2", showMove = true }: KanbanCardProps) {
  return (
    <article style={{ ...card, ...stack("var(--space-stack-sm)"), boxShadow: state === "dragging" ? "var(--elevation-3)" : card.boxShadow }}>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-md">{title}</span>{showMove && <button type="button" aria-haspopup="menu" aria-label={`Move ${title}`} style={{ ...btnReset, width: 32, height: 32 }}><span aria-hidden>⋯</span></button>}</div>
      <div style={{ ...row, gap: 12 }} className="body-xs"><span style={{ ...row, gap: 4, ...muted }}>{icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{dueLabel}</span><span style={muted}>{commentCount} comments</span></div>
    </article>
  );
}
