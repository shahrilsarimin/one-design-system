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

export type EventListProps = {
  /** Figma: Show eyebrow (boolean) */
  showEyebrow?: boolean;
  /** Figma: Eyebrow (text) */
  eyebrow?: string;
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Event list: upcoming events by date with time, place and one action each. */
export function EventList({ showEyebrow = true, eyebrow = "Events", title = "Coming up" }: EventListProps) {
  return (
    <Section eyebrow={showEyebrow ? eyebrow : undefined} title={title}>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("0px") }}>{[["13", "Dec", "Colour masterclass", "Seri Studio Sentul · 10:00–13:00"], ["20", "Dec", "Open day and free consults", "All branches · 11:00–17:00"]].map(([d, m, t, w]) => <li key={t} style={{ ...row, gap: 16, padding: "16px 0", borderBottom: "1px solid var(--color-border-subtle)" }}><time dateTime={`2026-12-${d}`} style={{ textAlign: "center", width: 48 }}><span className="numeric-md" style={{ display: "block" }}>{d}</span><span className="label-xs" style={muted}>{m}</span></time><span style={{ flex: 1 }}><span className="label-lg">{t}</span><br /><span className="body-sm" style={muted}>{w}</span></span><a href="#" className="label-md" style={{ ...pill(), textDecoration: "none" }}>Join<span className="one-sr-only"> {t}</span></a></li>)}</ul>
    </Section>
  );
}
