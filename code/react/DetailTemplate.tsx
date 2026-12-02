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

export type DetailTemplateProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Section title (text) */
  sectionTitle?: string;
};

/** One DS Detail template: one record's full details grouped under headings, with its actions at the end. */
export function DetailTemplate({ title = "Haircut · Aisyah Rahman", sectionTitle = "Booking details" }: DetailTemplateProps) {
  return (
    <main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-md)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1>
      <section aria-labelledby="dt-s" style={{ ...card, ...stack("8px") }}><h2 id="dt-s" className="label-lg" style={{ margin: 0 }}>{sectionTitle}</h2><dl className="body-sm" style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 16px" }}><dt style={muted}>When</dt><dd style={{ margin: 0 }}>Tue 2 Dec, 10:30</dd><dt style={muted}>With</dt><dd style={{ margin: 0 }}>Lim Wei Ling</dd><dt style={muted}>Deposit</dt><dd style={{ margin: 0 }}>RM 50, paid</dd></dl></section>
      <div style={row}><Button>Reschedule</Button><Button variant="danger">Cancel booking</Button></div>
    </main>
  );
}
