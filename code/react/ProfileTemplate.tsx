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

export type ProfileTemplateProps = {

};

/** One DS Profile template: the account screen: who you are, then settings as a list; sign out last. */
export function ProfileTemplate({  }: ProfileTemplateProps) {
  return (
    <main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-md)") }}>
      <div style={{ ...row, gap: 16 }}><Avatar name="Lim Wei Ling" size="lg" /><div><h1 className="heading-md" style={{ margin: 0 }}>Lim Wei Ling</h1><span className="body-sm" style={muted}>Senior stylist</span></div></div>
      <div role="list" style={{ ...card, padding: "0 16px" }}>{["Personal details", "Working hours", "Notifications", "Sign out"].map((t) => <div role="listitem" key={t}><ListItem title={t} /></div>)}</div>
    </main>
  );
}
