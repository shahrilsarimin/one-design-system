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

export type AppPromoSectionProps = {
  /** Figma: Eyebrow (text) */
  eyebrow?: string;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
};

/** One DS App promo section: points people to the mobile app with store links in text. */
export function AppPromoSection({ eyebrow = "Mobile app", title = "Your studio in your pocket", body = "See today's bookings and reply to customers between appointments." }: AppPromoSectionProps) {
  return (
    <Section eyebrow={eyebrow} title={title} body={body}>
      <div style={{ ...row, flexWrap: "wrap" }}><a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Get it on the App Store</a><a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Get it on Google Play</a></div>
    </Section>
  );
}
