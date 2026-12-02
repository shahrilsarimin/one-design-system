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

export type AIChatTemplateProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Disclaimer (text) */
  disclaimer?: string;
  /** Figma: Sources title (text) */
  sourcesTitle?: string;
  /** Figma: Sources caption (text) */
  sourcesCaption?: string;
};

/** One DS AI chat template: a conversation with the AI: messages as a log, sources shown, and a plain note that answers can be wrong. */
export function AIChatTemplate({ title = "Ask Seri", disclaimer = "AI can make mistakes. Check bookings before confirming.", sourcesTitle = "Sources", sourcesCaption = "Today's calendar · Staff rota" }: AIChatTemplateProps) {
  return (
    <main style={{ maxWidth: 520, padding: 16, ...stack("var(--space-stack-md)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1>
      <div role="log" aria-label="Conversation" style={stack("var(--space-stack-sm)")}><ChatMessage sender="customer" message="Who's free on Friday afternoon?" time="09:12" /><AIAnswer showSources={false} answer="Lim Wei Ling is free from 14:00 to 17:00, and Muthu Kumar from 15:30." /></div>
      <section aria-labelledby="ac-s" style={{ ...stone, padding: 12 }}><h2 id="ac-s" className="label-sm" style={{ margin: 0 }}>{sourcesTitle}</h2><span className="body-xs" style={muted}>{sourcesCaption}</span></section>
      <TextArea label="Message" helper={disclaimer} />
    </main>
  );
}
