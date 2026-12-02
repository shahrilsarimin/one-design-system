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

export type AppHomeTemplateProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Subtitle (text) */
  subtitle?: string;
};

/** One DS App home template: a mobile home screen: greeting, the headline figure, and what needs attention next. */
export function AppHomeTemplate({ title = "Good morning, Wei Ling", subtitle = "Tue 2 Dec · 6 bookings today" }: AppHomeTemplateProps) {
  return (
    <main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-md)"), background: "var(--color-surface-sunken)" }}>
      <header><h1 className="heading-md" style={{ margin: 0 }}>{title}</h1><span className="body-sm" style={muted}>{subtitle}</span></header>
      <RevenueHero /><section aria-labelledby="ah-n" style={{ ...card, padding: "4px 16px" }}><h2 id="ah-n" className="one-sr-only">Next bookings</h2><NotificationItem /><NotificationItem title="Deposit received" body="RM 50 from Lee Mei" time="1h" state="read" /></section>
    </main>
  );
}
