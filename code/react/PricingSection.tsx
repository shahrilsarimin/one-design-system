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

export type PricingSectionProps = {
  /** Figma: Headline (text) */
  headline?: string;
  /** Figma: Note (text) */
  note?: string;
  /** Figma: Plans (slot) */
  plans?: React.ReactNode;
};

/** One DS Pricing section: 2 to 4 plans side by side with the recommended one marked; prices shown, the same features listed in the same order. */
export function PricingSection({ headline = "Simple monthly pricing", note = "Every plan includes a 30-day free trial. Cancel any time.", plans }: PricingSectionProps) {
  return (
    <Section center title={headline} body={note}>
      {plans ?? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "var(--space-inline-lg)" }}><PricingCard name="Starter" description="For a new studio" price="RM 49" showListPrice={false} showGuarantee={false} /><PricingCard name="Growth" tier="featured" /><PricingCard name="Studio" description="For several branches" price="RM 299" showListPrice={false} showGuarantee={false} /></div>}
    </Section>
  );
}
