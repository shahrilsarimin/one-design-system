import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type RichTextEditorProps = {
  /** Figma: State (variant) */
  state?: "default" | "focus" | "disabled";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Content (text) */
  content?: string;
  /** Figma: Helper (text) */
  helper?: string;
};

/** One DS Rich text editor: formatted long text with a labelled toolbar of toggles and a multi-line textbox; autosave status in the helper. */
export function RichTextEditor({ state = "default", label = "Notes", content = "Client prefers a quieter chair by the window.", helper = "Saved just now" }: RichTextEditorProps) {
  const id = React.useId(); const [fmt, setFmt] = React.useState<string[]>([]);
  return (
    <div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <span id={`${id}-l`} className="label-md">{label}</span>
      <div style={{ ...card, padding: 0 }}>
        <div role="toolbar" aria-label="Formatting" style={{ ...row, gap: 4, padding: 6, borderBottom: "1px solid var(--color-border-subtle)" }}>
          {["Bold", "Italic", "Bulleted list", "Link"].map((t) => <button key={t} type="button" aria-pressed={fmt.includes(t)} disabled={state === "disabled"} onClick={() => setFmt(fmt.includes(t) ? fmt.filter((x) => x !== t) : [...fmt, t])} className="label-sm" style={{ ...pill(fmt.includes(t)), height: 28 }}>{t}</button>)}
        </div>
        <div role="textbox" aria-multiline="true" aria-labelledby={`${id}-l`} aria-describedby={`${id}-h`} contentEditable={state !== "disabled"} suppressContentEditableWarning tabIndex={0} className="body-md" style={{ minHeight: 120, padding: "var(--space-inset-md)" }}>{content}</div>
      </div>
      <span id={`${id}-h`} className="body-sm" style={muted}>{helper}</span>
    </div>
  );
}
