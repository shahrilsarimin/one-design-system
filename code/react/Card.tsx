import * as React from "react";

export type CardProps = { variant?: "outlined" | "stone" | "elevated"; eyebrow?: string; title: string; body?: string; meta?: string; action?: React.ReactNode;
  /** Figma State=Disabled: dims the card and marks it unavailable. Hover is a runtime state. */ disabled?: boolean;
  /** Heading level of the title so the card fits the page outline (default 3). */ headingLevel?: 2 | 3 | 4 | 5 | 6 };

/** One DS Card: --card-radius, --card-padding, white with ring, stone, or elevated. */
export function Card({ variant = "outlined", eyebrow, title, body, meta, action, disabled = false, headingLevel = 3 }: CardProps) {
  const bg = variant === "stone" ? "var(--color-surface-sunken)" : "var(--color-surface-raised)";
  const shadow = variant === "outlined" ? "var(--elevation-1)" : variant === "elevated" ? "var(--elevation-2)" : "none";
  const Heading = `h${headingLevel}` as "h3";
  // A disabled card makes only its action unreachable (the meta caption stays readable). The attribute is set on the
  // element directly so it works the same on React 18 and 19 (React 19 treats inert as a boolean prop).
  const actionRef = React.useRef<HTMLSpanElement>(null);
  const noteId = React.useId();
  React.useEffect(() => {
    const el = actionRef.current;
    if (!el) return;
    if (disabled) el.setAttribute("inert", ""); else el.removeAttribute("inert");
  }, [disabled, action]);
  return (
    <article aria-describedby={disabled ? noteId : undefined} style={{ opacity: disabled ? "var(--opacity-disabled)" : undefined, background: bg, boxShadow: shadow, borderRadius: "var(--card-radius)", padding: "var(--card-padding)", display: "grid", gap: "var(--space-stack-sm)" }}>
      {disabled && <span id={noteId} hidden>Unavailable</span>}
      {eyebrow && <p className="overline" style={{ color: "var(--color-text-brand)" }}>{eyebrow}</p>}
      <Heading className="heading-sm" style={{ color: "var(--color-text-primary)" }}>{title}</Heading>
      {body && <p className="body-md" style={{ color: "var(--color-text-secondary)" }}>{body}</p>}
      {(meta || action) && (
        <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "var(--space-stack-md)" }}>
          <span className="caption" style={{ color: "var(--color-text-secondary)" }}>{meta}</span>{action && <span ref={actionRef} style={{ display: "contents" }}>{action}</span>}
        </footer>
      )}
    </article>
  );
}
