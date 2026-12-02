import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type VoiceRecorderProps = {
  /** Figma: State (variant) */
  state?: "idle" | "recording" | "recorded" | "disabled";
  /** Figma: Hint (text) */
  hint?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  maxSeconds?: number;
};

/** One DS Voice recorder: records audio with elapsed time and a maximum; never sends on its own. Ask for microphone permission with a reason first. */
export function VoiceRecorder({ state = "idle", hint = "Hold to record a voice note", showIcon = true, icon, maxSeconds = 60 }: VoiceRecorderProps) {
  const [rec, setRec] = React.useState(state === "recording"); const [secs, setSecs] = React.useState(0);
  React.useEffect(() => { if (!rec) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [rec]);
  return (
    <div style={{ ...row, ...card, borderRadius: "var(--radius-pill)", padding: "8px 8px 8px 16px", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <span className="body-sm" style={{ flex: 1, ...muted }} aria-live="polite">{rec ? `Recording ${secs}s of ${maxSeconds}s` : state === "recorded" ? "Recording ready" : hint}</span>
      <button type="button" aria-pressed={rec} disabled={state === "disabled"} onClick={() => setRec(!rec)} className="label-md" style={pill(true)}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{rec ? "Stop" : "Record"}</button>
    </div>
  );
}
