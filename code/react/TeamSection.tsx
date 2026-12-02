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

export type TeamSectionProps = {

};

/** One DS Team section: the people behind the business, each with name and role. */
export function TeamSection({  }: TeamSectionProps) {
  return (
    <Section title="The team">
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: "var(--space-inline-lg)" }}>{[["Lim Wei Ling", "Senior stylist"], ["Muthu Kumar", "Barber"], ["Sarah Tan", "Colour specialist"], ["Nurul Huda", "Studio manager"]].map(([n, r]) => <li key={n}><Persona name={n} detail={r} size="large" /></li>)}</ul>
    </Section>
  );
}
