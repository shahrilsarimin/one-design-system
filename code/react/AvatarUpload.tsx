import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type AvatarUploadProps = {
  /** Figma: State (variant) */
  state?: "empty" | "uploaded" | "uploading" | "error";
  /** Figma: Label (text) */
  label?: string;
};

/** One DS Avatar upload: adds, replaces or removes a profile photo or logo with a preview; format and minimum size are stated before upload. */
export function AvatarUpload({ state = "empty", label = "Profile photo" }: AvatarUploadProps) {
  const [url, setUrl] = React.useState(""); const [msg, setMsg] = React.useState("");
  return (
    <div role="group" aria-label={label} style={row}>
      <span aria-hidden style={{ width: 64, height: 64, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)", overflow: "hidden" }} className="label-lg">{url ? <img src={url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : "SS"}</span>
      <div style={stack("var(--space-stack-xs)")}>
        <div style={row}><label className="label-md" style={{ ...pill(), cursor: "pointer" }}>Upload<input type="file" accept="image/*" className="one-sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setUrl(URL.createObjectURL(f)); setMsg("Photo uploaded"); } }} /></label>
          {url && <button type="button" onClick={() => { setUrl(""); setMsg("Photo removed"); }} className="label-md" style={{ ...btnReset, textDecoration: "underline", minHeight: 44 }}>Remove</button>}</div>
        <span aria-live="polite" className="body-sm" style={{ color: state === "error" ? "var(--color-feedback-error-text)" : "var(--color-text-secondary)" }}>{state === "error" ? "Use a JPG or PNG under 5 MB" : state === "uploading" ? "Uploading…" : msg || "JPG or PNG, at least 400 × 400"}</span>
      </div>
    </div>
  );
}
