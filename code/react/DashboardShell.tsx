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

export type DashboardShellProps = {
  /** Figma: Date (text) */
  date?: string;
  /** Figma: Page title (text) */
  pageTitle?: string;
};

/** One DS Dashboard shell: the frame of a back-office app: sidebar navigation, page title, and the main area; one main landmark. */
export function DashboardShell({ date = "Tuesday, 2 December", pageTitle = "Good morning" }: DashboardShellProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, auto) minmax(0, 1fr)", minHeight: 480, background: "var(--color-surface-sunken)" }}>
      <Sidebar />
      <main style={{ padding: "var(--space-inset-lg)", ...stack("var(--space-stack-md)") }}><span className="body-sm" style={muted}>{date}</span><h1 className="heading-lg" style={{ margin: 0 }}>{pageTitle}</h1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "var(--space-inline-lg)" }}><StatTile label="Bookings today" value="18" delta="Up 3 on last Tue" trend="up" /><StatTile label="Revenue today" value="RM 2,450" delta="Up 12% on last Tue" trend="up" /><StatTile label="No-shows" value="0" delta="Same as last Tue" /></div></main>
    </div>
  );
}
