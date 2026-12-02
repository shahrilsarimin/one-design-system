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

export type ListAndSearchTemplateProps = {
  /** Figma: Title (text) */
  title?: string;
};

/** One DS List and search template: a searchable list screen: title, search, results; the empty result names the query. */
export function ListAndSearchTemplate({ title = "Customers" }: ListAndSearchTemplateProps) {
  return (
    <main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-sm)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1><SearchField label="Search customers" placeholder="Name or phone" />
      <div role="list" style={{ ...card, padding: "0 16px" }}>{["Aisyah Rahman", "Lee Mei", "Ravi Kumar"].map((n) => <div role="listitem" key={n}><ListItem title={n} subtitle="Last visit 18 Nov" /></div>)}</div>
    </main>
  );
}
