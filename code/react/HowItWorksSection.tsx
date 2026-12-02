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

export type HowItWorksSectionProps = {

};

/** One DS How it works section: the process in 3 or 4 numbered steps (an ordered list), each a title and one line. */
export function HowItWorksSection({  }: HowItWorksSectionProps) {
  return (
    <Section center title="How it works">
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "var(--space-inline-lg)", textAlign: "left" }}>{[["Share your link", "Put it on your social pages and in your chat replies."], ["Customers book and pay a deposit", "They pick a time that suits them."], ["Reminders go out", "No more chasing. Fewer no-shows."]].map(([t, b], i) => <li key={t} style={{ ...card, ...stack("8px") }}><span className="numeric-md" style={muted}>{i + 1}</span><h3 className="label-lg" style={{ margin: 0 }}>{t}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{b}</p></li>)}</ol>
    </Section>
  );
}
