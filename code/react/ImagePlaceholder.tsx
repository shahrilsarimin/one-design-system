import { Image as ImageIcon } from "lucide-react";

export type ImagePlaceholderProps = {
  /** Ratio label shown in the centre, also used in the accessible name. */
  ratio?: "16:9" | "4:3" | "1:1" | "3:4" | "9:16";
  /** What the real image will show, for screen readers. */
  alt?: string;
  showLabel?: boolean;
  /** Image glyph above the label (Figma Show icon). */
  showIcon?: boolean;
};

const aspect: Record<string, string> = { "16:9": "16 / 9", "4:3": "4 / 3", "1:1": "1 / 1", "3:4": "3 / 4", "9:16": "9 / 16" };

/** One DS Image placeholder: black stand-in for any photo or video until real media exists. */
export function ImagePlaceholder({ ratio = "16:9", alt, showLabel = true, showIcon = true }: ImagePlaceholderProps) {
  return (
    <div
      className="one-media-placeholder"
      role="img"
      aria-label={alt ? `Image placeholder: ${alt}` : `Image placeholder ${ratio}`}
      data-label={showLabel ? `Image · ${ratio}` : ""}
      style={{ aspectRatio: aspect[ratio], width: "100%" }}
    >
      {showIcon && <ImageIcon aria-hidden style={{ width: "var(--size-icon-md)", height: "var(--size-icon-md)", strokeWidth: "var(--border-width-icon)" }} />}
    </div>
  );
}
