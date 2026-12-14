import { Fragment } from "react";
import { SHOW_PLACEHOLDERS } from "@/lib/content";

/**
 * Renders **bold** and [placeholder] markers from lib/content.ts. Placeholders show in purple
 * mono only while SHOW_PLACEHOLDERS is on; otherwise they're left out.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("[") && part.endsWith("]")) {
          return SHOW_PLACEHOLDERS ? <Placeholder key={i} text={part} /> : null;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Placeholder({ text }: { text: string }) {
  return (
    <span
      className="rounded bg-purple-soft px-1 font-mono text-[0.85em] text-purple"
      title="Placeholder"
    >
      {text}
    </span>
  );
}

export const isPlaceholder = (s: string) => /^\[[^\]]+\]$/.test(s.trim());

/** Whether a piece of content should be shown: always, unless it's only a hidden placeholder. */
export const isShown = (s: string | undefined): s is string =>
  !!s && (SHOW_PLACEHOLDERS || !isPlaceholder(s));
