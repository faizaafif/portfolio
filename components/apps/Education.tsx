import { education } from "@/lib/content";
import { AppIcon } from "@/components/icons/AppIcons";
import { FactsTable, Kicker } from "@/components/ui/Bits";

/** Education folder: college, Class 12 and Class 10, each shown as a sub-folder with its details. */
export default function Education() {
  return (
    <div className="flex flex-col">
      <div className="mx-3 mt-2 flex items-center gap-2 rounded-md border-2 border-ink bg-paper px-3 py-1.5 font-mono text-sm text-ink">
        <span className="text-ink-muted">address</span>
        <span>{education.path}</span>
      </div>

      <ul className="space-y-5 p-4 sm:p-5" aria-label="Education folder">
        {education.entries.map((e) => (
          <li key={e.folder} className="flex gap-3 sm:gap-4">
            <div className="flex w-[72px] shrink-0 flex-col items-center gap-1 pt-1">
              <AppIcon kind="folder" size={44} />
              <span className="break-all text-center font-mono text-[11px] text-ink-muted">
                {e.folder}
              </span>
            </div>
            <section className="min-w-0 flex-1 space-y-1.5">
              <Kicker>{e.kicker}</Kicker>
              <h3 className="font-mono text-lg font-bold leading-snug text-ink">{e.school}</h3>
              <p className="text-sm text-ink-soft">{e.qualification}</p>
              <div className="pt-1">
                <FactsTable facts={e.facts} />
              </div>
            </section>
          </li>
        ))}
      </ul>
    </div>
  );
}
