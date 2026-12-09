"use client";
import type { HTMLAttributes } from "react";
import { useGlitch } from "@/utils/glitch";

type GlitchTextProps = {
  text: string;
  as?: keyof HTMLElementTagNameMap;
  enabled?: boolean;
  className?: string;
} & HTMLAttributes<HTMLElement>;

// ─── GlitchText ──────────────────────────────────────────────────────────────
/**
 * Props:
 *   text      — final text to display
 *   as        — HTML tag (default "span")
 *   enabled   — trigger the effect (pair with inView)
 *   className — extra Tailwind/CSS classes
 */
export default function GlitchText({
  text,
  as: Tag = "span",
  enabled = true,
  className = "",
  ...rest
}: GlitchTextProps) {
  const glitching = useGlitch(enabled);

  return (
    <Tag
      className={`gt-wrap${glitching ? " gt-on" : ""}${className ? " " + className : ""}`}
      data-text={text}
      {...rest}
    >
      {text}
    </Tag>
  );
}
