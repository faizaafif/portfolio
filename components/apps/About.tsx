import { about } from "@/lib/content";
import { FactsTable } from "@/components/ui/Bits";

export default function About() {
  return (
    <article className="space-y-4 p-5 sm:p-6">
      <h2 className="font-mono text-2xl font-bold text-ink">{about.file}</h2>
      <p className="text-base leading-relaxed text-ink-soft">{about.paragraph}</p>
      <FactsTable facts={about.facts} />
    </article>
  );
}
