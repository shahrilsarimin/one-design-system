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

export type FeatureGridProps = {
  /** Figma: Cards (slot) */
  cards?: React.ReactNode;
};

/** One DS Feature grid: 3 to 6 capabilities in an even grid, each with a title and one line; same treatment for every card. */
export function FeatureGrid({ cards }: FeatureGridProps) {
  return (
    <Section title="Everything a busy studio needs" body="Set it up in an afternoon. It keeps working after you close.">
      {cards ?? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "var(--space-inline-lg)" }}>{[["Books while you sleep", "The AI receptionist answers chats and fills empty slots."], ["Deposits that stick", "Customers pay a small deposit when they book."], ["Reminders that work", "Messages go out the day before, automatically."], ["Payouts every day", "Money lands in your account the next morning."]].map(([t, b]) => <FeatureCard key={t} title={t} body={b} />)}</div>}
    </Section>
  );
}
