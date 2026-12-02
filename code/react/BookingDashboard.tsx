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

export type BookingDashboardProps = {
  /** Figma: Show floating action button (boolean) */
  showFloatingActionButton?: boolean;
  /** Figma: Page title (text) */
  pageTitle?: string;
  /** Figma: Page subtitle (text) */
  pageSubtitle?: string;
  /** Figma: Side panel title (text) */
  sidePanelTitle?: string;
};

/** One DS Booking dashboard: the owner's home: today's revenue, the booking table and a free-slot panel; the add action is always one tap away. */
export function BookingDashboard({ showFloatingActionButton = true, pageTitle = "Today", pageSubtitle = "18 bookings · 3 slots free", sidePanelTitle = "Free slots" }: BookingDashboardProps) {
  return (
    <main style={{ padding: "var(--space-inset-lg)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "var(--space-inline-lg)", background: "var(--color-surface-sunken)", position: "relative", paddingBottom: 96 }}>
      <div style={{ ...stack("var(--space-stack-md)"), gridColumn: "span 2" }}><div><h1 className="heading-lg" style={{ margin: 0 }}>{pageTitle}</h1><span className="body-md" style={muted}>{pageSubtitle}</span></div><RevenueHero /><DataTable /></div>
      <aside aria-labelledby="bd-side" style={{ ...card, ...stack("var(--space-stack-sm)") }}><h2 id="bd-side" className="label-lg" style={{ margin: 0 }}>{sidePanelTitle}</h2><BookingSlotGrid /></aside>
      {showFloatingActionButton && <button type="button" aria-label="New booking" style={{ ...pill(true), position: "absolute", right: 24, bottom: 24, width: 56, height: 56, padding: 0, justifyContent: "center", boxShadow: "var(--elevation-3)" }}><span aria-hidden>＋</span></button>}
    </main>
  );
}
