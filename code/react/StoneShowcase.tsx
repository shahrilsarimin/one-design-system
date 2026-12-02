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

export type StoneShowcaseProps = {
  /** Figma: Show audio player (boolean) */
  showAudioPlayer?: boolean;
};

/** One DS Stone showcase: a product moment on a stone panel: a real exchange, optionally with audio, that shows rather than tells. */
export function StoneShowcase({ showAudioPlayer = true }: StoneShowcaseProps) {
  return (
    <Section tone="stone" title="Hear a real booking" body="The AI receptionist booked Aisyah while the owner was mid-cut.">
      <div style={{ ...card, maxWidth: 560, ...stack("var(--space-stack-sm)") }}><ChatMessage sender="customer" message="Can I come Tuesday morning?" time="10:40" /><ChatMessage sender="ai-agent" message="Tuesday 10:30 is free with Lim Wei Ling. Shall I book it?" time="10:40" />
        {showAudioPlayer && <AudioPlayer title="Voice note from Aisyah" />}</div>
    </Section>
  );
}
