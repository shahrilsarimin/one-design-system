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

export type HeroStatementBandProps = {
  /** Figma: Headline (text) */
  headline?: string;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Eyebrow (text) */
  eyebrow?: string;
  /** Figma: Body (text) */
  body?: string;
};

/** One DS Hero statement band: a centred statement that opens a page or section; one sentence, up to 2 actions. */
export function HeroStatementBand({ headline = "Fewer no-shows. Fuller weeks.", showActions = true, eyebrow = "For salons and studios", body = "Booking, reminders and deposits in one calm place." }: HeroStatementBandProps) {
  return (
    <Section as="header" center eyebrow={eyebrow} title={headline} body={body}>
      {showActions && <div style={{ ...row, justifyContent: "center", flexWrap: "wrap" }}><Button size="lg">Start free</Button><Button size="lg" variant="secondary">Talk to us</Button></div>}
    </Section>
  );
}
