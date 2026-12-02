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

export type GallerySectionProps = {
  /** Figma: Show eyebrow (boolean) */
  showEyebrow?: boolean;
  /** Figma: Eyebrow (text) */
  eyebrow?: string;
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Gallery section: a grid of photos, each with a real description as its name, opening in a viewer. */
export function GallerySection({ showEyebrow = true, eyebrow = "Our work", title = "Recent looks" }: GallerySectionProps) {
  return (
    <Section eyebrow={showEyebrow ? eyebrow : undefined} title={title}>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: 8 }}>{["Balayage, honey tones", "Bob cut with fringe", "Fade with line detail", "Curly cut and treatment", "Bridal updo", "Copper colour"].map((alt) => <li key={alt}><a href="#" aria-label={`${alt}, open photo`} className="one-media-placeholder" data-label="Photo" style={{ display: "block", aspectRatio: "1", borderRadius: 12 }} /></li>)}</ul>
    </Section>
  );
}
