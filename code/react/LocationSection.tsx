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

export type LocationSectionProps = {
  /** Figma: Address (text) */
  address?: string;
  /** Figma: Phone (text) */
  phone?: string;
  /** Figma: Hours title (text) */
  hoursTitle?: string;
};

/** One DS Location section: where to find the business: map, address and phone as text, and opening hours. */
export function LocationSection({ address = "12 Jalan Damai, Sentul, Kuala Lumpur", phone = "03-1234 5678", hoursTitle = "Opening hours" }: LocationSectionProps) {
  return (
    <Section title="Visit us">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "var(--space-inline-lg)" }}>
        <Map placeholder={address} />
        <div style={stack("var(--space-stack-sm)")}><address className="body-md" style={{ fontStyle: "normal" }}>{address}<br />{phone}</address>
          <h3 className="label-lg" style={{ margin: 0 }}>{hoursTitle}</h3><dl className="body-sm" style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 16px" }}><dt>Tue to Sun</dt><dd style={{ margin: 0 }}>10:00–20:00</dd><dt>Monday</dt><dd style={{ margin: 0 }}>Closed</dd></dl></div></div>
    </Section>
  );
}
