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

export type SettingsPageProps = {
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Settings page: grouped settings in one column, each group under a heading, with one Save for the page. */
export function SettingsPage({ title = "Settings" }: SettingsPageProps) {
  return (
    <main style={{ padding: "var(--space-inset-lg)", maxWidth: 720, ...stack("var(--space-stack-group)") }}>
      <h1 className="heading-lg" style={{ margin: 0 }}>{title}</h1>
      <section aria-labelledby="st-b" style={stack("var(--space-stack-sm)")}><h2 id="st-b" className="label-lg" style={{ margin: 0 }}>Business</h2><TextField label="Studio name" defaultValue="Seri Studio" /><TextField label="Booking link" defaultValue="seri.studio/book" helper="Customers book from this link" /></section>
      <section aria-labelledby="st-n" style={stack("var(--space-stack-sm)")}><h2 id="st-n" className="label-lg" style={{ margin: 0 }}>Notifications</h2><Checkbox label="Email me each new booking" defaultChecked /><Checkbox label="Text customers a reminder the day before" defaultChecked /></section>
      <div style={row}><Button>Save changes</Button><Button variant="ghost">Cancel</Button></div>
    </main>
  );
}
