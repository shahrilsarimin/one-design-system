import * as React from "react";

export type SearchFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & { label?: string; size?: "lg" | "md"; icon?: React.ReactNode };

/** One DS Search field: a pill search input. Its accessible name is the label (visually hidden by default, "Search" when none is given). */
export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField({ label = "Search", size = "md", icon, placeholder = "Search", disabled, style, ...rest }, ref) {
  return (
    <div role="search" style={{ position: "relative", display: "flex", alignItems: "center", opacity: disabled ? "var(--opacity-disabled)" : undefined }}>
      {icon && <span aria-hidden style={{ position: "absolute", left: "var(--space-inset-md)", display: "inline-flex", color: "var(--field-icon)" }}>{icon}</span>}
      <input ref={ref} type="search" aria-label={label} placeholder={placeholder} disabled={disabled} {...rest}
        className="body-md" style={{ width: "100%", height: size === "lg" ? 48 : 40, borderRadius: "var(--radius-pill)", border: "1px solid var(--field-border)", background: "var(--field-bg)",
          color: "var(--field-text)", padding: `0 var(--space-inset-md) 0 ${icon ? "calc(var(--space-inset-md) + 28px)" : "var(--space-inset-md)"}`, ...style }} />
    </div>
  );
});
SearchField.displayName = "SearchField";
