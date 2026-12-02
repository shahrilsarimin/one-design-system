import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, Section } from "./_parts";
import { Button } from "./Button";
import { TextField } from "./TextField";
import { TextArea } from "./TextArea";
import { Checkbox } from "./Checkbox";
import { SearchField } from "./SearchField";
import { StatTile } from "./StatTile";
import { FeatureCard } from "./FeatureCard";
import { PricingCard } from "./PricingCard";
import { Accordion } from "./Accordion";
import { TestimonialCard } from "./TestimonialCard";
import { LogoCloud } from "./LogoCloud";
import { AudioPlayer } from "./AudioPlayer";
import { TopNavigation } from "./TopNavigation";
import { Sidebar } from "./Sidebar";
import { DataTable } from "./DataTable";
import { BookingSlotGrid } from "./BookingSlotGrid";
import { PostCard } from "./PostCard";
import { ProjectCard } from "./ProjectCard";
import { ReviewCard } from "./ReviewCard";
import { ReviewSummary } from "./ReviewSummary";
import { ComparisonCard } from "./ComparisonCard";
import { DeliverableRow } from "./DeliverableRow";
import { KanbanCard } from "./KanbanCard";
import { ChatMessage } from "./ChatMessage";
import { AIAnswer } from "./AIAnswer";
import { NotificationItem } from "./NotificationItem";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { Persona } from "./Persona";
import { Map } from "./Map";
import { Byline } from "./Byline";
import { PullQuote } from "./PullQuote";
import { TrustRow } from "./TrustRow";
import { RevenueHero } from "./RevenueHero";
import { ListItem } from "./ListItem";
import { Avatar } from "./Avatar";

export type KanbanBoardProps = {
  /** Figma: Columns (slot) */
  columns?: React.ReactNode;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Show action (boolean) */
  showAction?: boolean;
  /** Figma: Swipe hint (text) */
  swipeHint?: string;
};

/** One DS Kanban board: work items in columns by status; each card can be moved with a menu, not only by dragging. */
export function KanbanBoard({ columns, title = "Studio tasks", showAction = true, swipeHint = "Swipe sideways to see more columns" }: KanbanBoardProps) {
  return (
    <section aria-labelledby="kb-t" style={{ padding: 16, ...stack("var(--space-stack-sm)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 id="kb-t" className="heading-sm" style={{ margin: 0 }}>{title}</h2>{showAction && <Button size="sm">Add task</Button>}</div>
      <span className="body-xs" style={muted}>{swipeHint}</span>
      {columns ?? <div style={{ display: "grid", gridAutoFlow: "column", gridAutoColumns: "minmax(240px, 1fr)", gap: 12, overflowX: "auto" }}>{[["To do", ["Restock colour range", "Order towels"]], ["Doing", ["Train new stylist"]], ["Done", ["Fix dryer 3"]]].map(([c, items]) => <section key={c as string} aria-label={`${c}, ${(items as string[]).length} tasks`} style={{ ...stone, padding: 12, ...stack("8px"), alignContent: "start" }}><h3 className="label-md" style={{ margin: 0 }}>{c}</h3><ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("8px") }}>{(items as string[]).map((t) => <li key={t}><KanbanCard title={t} /></li>)}</ul></section>)}</div>}
    </section>
  );
}
