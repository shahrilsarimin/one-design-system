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

export type BookingWidgetSectionProps = {
  /** Figma: Amount label (text) */
  amountLabel?: string;
  /** Figma: Amount (text) */
  amount?: string;
};

/** One DS Booking widget section: an embedded booking step on a marketing page: pick a time, see the deposit, book. */
export function BookingWidgetSection({ amountLabel = "Deposit today", amount = "RM 50.00" }: BookingWidgetSectionProps) {
  return (
    <Section tone="stone" title="Book a visit">
      <div style={{ ...card, maxWidth: 520, ...stack("var(--space-stack-md)") }}><BookingSlotGrid />
        <p style={{ margin: 0, ...row, justifyContent: "space-between" }}><span className="body-sm" style={muted}>{amountLabel}</span><span className="numeric-md">{amount}</span></p><Button size="lg">Book and pay deposit</Button></div>
    </Section>
  );
}
