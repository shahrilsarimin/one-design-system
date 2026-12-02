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

export type ProfileHeaderProps = {
  /** Figma: Show tabs (boolean) */
  showTabs?: boolean;
  /** Figma: Name (text) */
  name?: string;
  /** Figma: Role (text) */
  role?: string;
};

/** One DS Profile header: the top of a person's or business's page: picture, name, role, and section links. */
export function ProfileHeader({ showTabs = true, name = "Lim Wei Ling", role = "Senior stylist at Seri Studio" }: ProfileHeaderProps) {
  return (
    <header style={{ ...stack("var(--space-stack-md)"), padding: "var(--space-inset-lg) var(--layout-margin) 0" }}>
      <div style={{ ...row, gap: 16 }}><Avatar name={name} size="lg" /><div><h1 className="heading-md" style={{ margin: 0 }}>{name}</h1><span className="body-md" style={muted}>{role}</span></div></div>
      {showTabs && <nav aria-label="Profile sections" style={{ ...row, gap: 4, borderBottom: "1px solid var(--color-border-subtle)" }}>{["Overview", "Bookings", "Reviews"].map((t, i) => <a key={t} href="#" aria-current={i === 0 ? "page" : undefined} className="label-md" style={{ padding: "12px", textDecoration: "none", color: "inherit", borderBottom: i === 0 ? "2px solid currentColor" : "2px solid transparent" }}>{t}</a>)}</nav>}
    </header>
  );
}
