import { Fragment } from "react";

/** Renders **bold** and [placeholder] markers from lib/content.ts. Placeholders stay visible in purple mono. */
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
          return <Placeholder key={i} text={part} />;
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
