import * as React from "react";

export type AvatarProps = { name: string; initials?: string; size?: "lg" | "md" | "sm"; icon?: React.ReactNode; status?: "online" | "away"; decorative?: boolean };

const SIZE = { lg: "var(--size-avatar-lg)", md: "var(--size-avatar-md)", sm: "var(--size-avatar-sm)" };
const ini = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("");

/** One DS Avatar: initials or an icon on stone. Named with the person's name (role img) unless decorative, where the name sits beside it. */
export function Avatar({ name, initials, size = "md", icon, status, decorative }: AvatarProps) {
  return (
    <span role={decorative ? undefined : "img"} aria-label={decorative ? undefined : name + (status ? `, ${status}` : "")} aria-hidden={decorative || undefined}
      className={size === "sm" ? "label-sm" : "label-md"} style={{ position: "relative", display: "inline-grid", placeItems: "center", width: SIZE[size], height: SIZE[size], flex: "none",
        borderRadius: "50%", background: "var(--color-surface-sunken)", color: "var(--color-text-primary)" }}>
      <span aria-hidden>{icon ?? initials ?? ini(name)}</span>
      {status && <span aria-hidden style={{ position: "absolute", right: 0, bottom: 0, width: 10, height: 10, borderRadius: "50%", border: "2px solid var(--color-surface-base)",
        background: status === "online" ? "var(--color-feedback-success-icon)" : "var(--color-feedback-warning-icon)" }} />}
    </span>
  );
}
