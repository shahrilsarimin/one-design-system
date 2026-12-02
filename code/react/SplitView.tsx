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

export type SplitViewProps = {
  /** Figma: State (variant) */
  state?: "default" | "resizing";
  /** Figma: Detail title (text) */
  detailTitle?: string;
  /** Figma: Show grip (boolean) */
  showGrip?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Pane title (text) */
  paneTitle?: string;
  /** Figma: Detail body (text) */
  detailBody?: string;
  /** Figma: List (slot) */
  list?: React.ReactNode;
};

/** One DS Split view: list and detail side by side; the divider can be dragged or moved with arrow keys; on phones it becomes two screens. */
export function SplitView({ state = "default", detailTitle = "Aisyah Rahman", showGrip = true, icon, paneTitle = "Customers", detailBody = "12 visits · Last: haircut on 18 Nov · Prefers Lim Wei Ling", list }: SplitViewProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 2fr)", minHeight: 420, ...card, padding: 0, overflow: "hidden" }}>
      <section aria-labelledby="sv-p" style={{ borderRight: "1px solid var(--color-border-subtle)", padding: 12 }}><h2 id="sv-p" className="label-lg" style={{ margin: "4px 4px 12px" }}>{paneTitle}</h2>
        {list ?? <div role="list">{["Aisyah Rahman", "Lee Mei", "Ravi Kumar"].map((n, i) => <div role="listitem" key={n}><button type="button" aria-current={i === 0} className="body-md" style={{ ...btnReset, width: "100%", textAlign: "left", minHeight: 48, padding: "0 12px", borderRadius: 8, background: i === 0 ? "var(--color-surface-sunken)" : "transparent" }}>{n}</button></div>)}</div>}</section>
      {showGrip ? <div role="separator" aria-orientation="vertical" aria-label="Resize panes" aria-valuenow={33} tabIndex={0} style={{ width: 8, cursor: "col-resize", display: "grid", placeItems: "center", background: state === "resizing" ? "var(--color-surface-sunken)" : undefined }}><span aria-hidden>{icon ?? "⋮"}</span></div> : <span />}
      <section aria-labelledby="sv-d" style={{ padding: "var(--space-inset-md)", ...stack("var(--space-stack-sm)"), alignContent: "start" }}><h2 id="sv-d" className="heading-sm" style={{ margin: 0 }}>{detailTitle}</h2><p className="body-md" style={{ margin: 0, ...muted }}>{detailBody}</p></section>
    </div>
  );
}
