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

export type ArticleBodyProps = {

};

/** One DS Article body: readable long text: 65 characters a line, real headings, and pull quotes that repeat a line from the text. */
export function ArticleBody({  }: ArticleBodyProps) {
  return (
    <article style={{ maxWidth: "65ch", padding: "0 var(--layout-margin)", ...stack("var(--space-stack-md)") }} className="body-lg">
      <p style={{ margin: 0 }}>Most no-shows aren't rude. People forget. A reminder the day before fixes most of it.</p>
      <h2 className="heading-sm" style={{ margin: 0 }}>Send it the day before, not the hour before</h2>
      <p style={{ margin: 0 }}>A day gives people time to rebook instead of simply not turning up.</p>
      <PullQuote />
      <p style={{ margin: 0 }}>Pair the reminder with a small deposit and most studios see no-shows fall by half.</p>
    </article>
  );
}
