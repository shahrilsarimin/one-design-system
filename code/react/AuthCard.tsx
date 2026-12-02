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

export type AuthCardProps = {
  /** Figma: Step (variant) */
  step?: "sign-in" | "sign-up" | "forgot-password" | "check-email" | "new-password" | "two-factor" | "done";
};

/** One DS Auth card: every sign-in step in one card (sign in, sign up, reset, check email, new password, two-factor, done), one task per step. */
export function AuthCard({ step = "sign-in" }: AuthCardProps) {
  const M: Record<string, { t: string; b?: string; f: [string, string, string][]; a: string; l?: string }> = {
    "sign-in": { t: "Sign in", f: [["Email", "email", "email"], ["Password", "password", "current-password"]], a: "Sign in", l: "Forgot password?" },
    "sign-up": { t: "Create your account", f: [["Name", "text", "name"], ["Email", "email", "email"], ["Password", "password", "new-password"]], a: "Create account", l: "Already have an account? Sign in" },
    "forgot-password": { t: "Reset your password", b: "We'll email you a link.", f: [["Email", "email", "email"]], a: "Send link" },
    "check-email": { t: "Check your email", b: "We sent a link to wei.ling@example.com. It expires in 30 minutes.", f: [], a: "Open email app", l: "Resend link" },
    "new-password": { t: "Choose a new password", f: [["New password", "password", "new-password"]], a: "Save password" },
    "two-factor": { t: "Enter your code", b: "We sent a 6-digit code to your phone ending 4417.", f: [["Code", "text", "one-time-code"]], a: "Verify" },
    done: { t: "You're all set", b: "Your password has been changed.", f: [], a: "Continue to Seri Studio" },
  }; const m = M[step ?? "sign-in"];
  return (
    <section aria-labelledby="ac-t" style={{ ...card, boxSizing: "border-box", width: "min(100%, 400px)", ...stack("var(--space-stack-md)") }}>
      <h2 id="ac-t" className="heading-sm" style={{ margin: 0 }}>{m.t}</h2>{m.b && <p className="body-sm" style={{ margin: 0, ...muted }}>{m.b}</p>}
      {m.f.map((f) => <TextField key={f[0]} label={f[0]} type={f[1]} autoComplete={f[2]} />)}
      <Button>{m.a}</Button>{m.l && <a href="#" className="label-sm" style={{ textAlign: "center" }}>{m.l}</a>}
    </section>
  );
}
