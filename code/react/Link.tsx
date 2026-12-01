import * as React from "react";

export type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "inline" | "standalone" };

/** One DS Link: inline links are underlined in the theme link colour; standalone links are label-md with an underline on hover. Links navigate; actions use Button. */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link({ variant = "inline", className, style, children, ...rest }, ref) {
  return (
    <a ref={ref} {...rest} className={[variant === "standalone" ? "label-md one-link-standalone" : "one-link", className].filter(Boolean).join(" ")}
      style={{ color: "var(--color-text-link)", textDecoration: variant === "inline" ? "underline" : undefined, textUnderlineOffset: "0.2em", ...style }}>
      {children}
    </a>
  );
});
Link.displayName = "Link";
