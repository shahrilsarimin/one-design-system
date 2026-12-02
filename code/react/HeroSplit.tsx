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

export type HeroSplitProps = {
  /** Figma: Headline (text) */
  headline?: string;
  /** Figma: Show badge (boolean) */
  showBadge?: boolean;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Social proof (text) */
  socialProof?: string;
};

/** One DS Hero split: the page's opening: one headline, one supporting line, one primary action, and a picture beside it. */
export function HeroSplit({ headline = "Your salon, booked while you sleep", showBadge = true, showActions = true, body = "Seri Studio answers chats, fills empty slots and takes deposits, so you can stay with the customer in your chair.", socialProof = "Used by 1,200 studios across Malaysia" }: HeroSplitProps) {
  return (
    <Section as="header">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "var(--space-layout-md)", alignItems: "center" }}>
        <div style={stack("var(--space-stack-md)")}>{showBadge && <span className="label-sm" style={{ ...pill(), height: 28, width: "fit-content" }}>New: AI receptionist</span>}
          <h1 className="display-lg" style={{ margin: 0 }}>{headline}</h1><p className="body-lg" style={{ margin: 0, ...muted }}>{body}</p>
          {showActions && <div style={{ ...row, flexWrap: "wrap" }}><Button size="lg">Start free</Button><Button size="lg" variant="secondary">See how it works</Button></div>}
          <span className="body-sm" style={muted}>{socialProof}</span></div>
        <div aria-hidden style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 3", borderRadius: "var(--radius-xl, 24px)" }}><span aria-hidden className="one-gradient" /></div></div>
    </Section>
  );
}
