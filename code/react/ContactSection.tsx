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

export type ContactSectionProps = {
  /** Figma: Show eyebrow (boolean) */
  showEyebrow?: boolean;
  /** Figma: Eyebrow (text) */
  eyebrow?: string;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Lead (text) */
  lead?: string;
  /** Figma: Form title (text) */
  formTitle?: string;
  /** Figma: Helper (text) */
  helper?: string;
};

/** One DS Contact section: a short contact form with name, email and message, plus how fast you reply. */
export function ContactSection({ showEyebrow = true, eyebrow = "Contact", title = "Talk to a person", lead = "We reply within one working day.", formTitle = "Send us a message", helper = "Tell us about your studio" }: ContactSectionProps) {
  return (
    <Section eyebrow={showEyebrow ? eyebrow : undefined} title={title} body={lead}>
      <form onSubmit={(e) => e.preventDefault()} aria-label={formTitle} style={{ ...card, maxWidth: 560, ...stack("var(--space-stack-sm)") }}>
        <h3 className="label-lg" style={{ margin: 0 }}>{formTitle}</h3><TextField label="Name" autoComplete="name" /><TextField label="Email" type="email" autoComplete="email" /><TextArea label="Message" helper={helper} />
        <Button type="submit">Send message</Button></form>
    </Section>
  );
}
