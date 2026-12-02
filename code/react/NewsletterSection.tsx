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

export type NewsletterSectionProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
};

/** One DS Newsletter section: an email signup with what people get and how often, and how to leave. */
export function NewsletterSection({ title = "Tips for busier studios", body = "One practical idea each month, from studios like yours." }: NewsletterSectionProps) {
  return (
    <Section tone="stone" title={title} body={body}>
      <form onSubmit={(e) => e.preventDefault()} aria-label="Newsletter signup" style={{ ...row, flexWrap: "wrap", alignItems: "flex-end", maxWidth: 520 }}><div style={{ flex: 1, minWidth: 220 }}><TextField label="Email" type="email" autoComplete="email" /></div><Button type="submit">Subscribe</Button></form>
      <span className="body-xs" style={muted}>One email a month. Unsubscribe any time.</span>
    </Section>
  );
}
