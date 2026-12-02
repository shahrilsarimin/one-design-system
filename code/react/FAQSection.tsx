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

export type FAQSectionProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Questions (slot) */
  questions?: React.ReactNode;
};

/** One DS FAQ section: common questions as an accordion list; 4 to 8 real questions, answers start with the answer. */
export function FAQSection({ title = "Questions studios ask", body = "Can't find yours? Message us any time.", questions }: FAQSectionProps) {
  return (
    <Section title={title} body={body}>
      {questions ?? <div style={{ maxWidth: 720 }}>{[["Can customers cancel online?", "Yes, up to 24 hours before. Deposits are refunded automatically."], ["Do I need a card reader?", "No. Customers pay by card, online banking or e-wallet when they book."], ["Can I move my existing bookings?", "Import them from a spreadsheet in a few minutes."]].map(([q, a]) => <Accordion key={q} question={q} answer={a} state="closed" />)}</div>}
    </Section>
  );
}
