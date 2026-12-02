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

export type ArticleHeaderProps = {
  /** Figma: Type (variant) */
  type?: "article" | "case-study";
};

/** One DS Article header: an article's title, standfirst and byline; case studies name the customer and the outcome. */
export function ArticleHeader({ type = "article" }: ArticleHeaderProps) {
  return (
    <header style={{ maxWidth: 720, padding: "var(--space-layout-md) var(--layout-margin)", ...stack("var(--space-stack-md)") }}>
      <span className="label-sm" style={muted}>{type === "case-study" ? "Case study" : "Guides"}</span>
      <h1 className="display-lg" style={{ margin: 0 }}>{type === "case-study" ? "How Huda Hair halved no-shows" : "Five reminders that stop no-shows"}</h1>
      <p className="body-lg" style={{ margin: 0, ...muted }}>{type === "case-study" ? "A two-chair salon in Sentul, three months after switching." : "What we learned from 40,000 bookings at Malaysian salons."}</p>
      <Byline />
    </header>
  );
}
