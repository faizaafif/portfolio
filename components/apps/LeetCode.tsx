import { leetcode, leetcodeSolved } from "@/lib/content";
import { FactsTable } from "@/components/ui/Bits";
import { LinkButton } from "@/components/ui/Button";
import { ExternalIcon } from "@/components/icons/UiIcons";

/** LeetCode folder: problems solved by difficulty, languages and topics, and a link to the profile. */
export default function LeetCode() {
  return (
    <div className="flex flex-col">
      <div className="mx-3 mt-2 flex items-center gap-2 rounded-md border-2 border-ink bg-paper px-3 py-1.5 font-mono text-sm text-ink">
        <span className="text-ink-muted">address</span>
        <span>~/faiza/leetcode</span>
      </div>

      <article className="space-y-5 p-5 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-purple">
              LEETCODE · @{leetcode.handle}
            </p>
            <p className="mt-1 font-mono text-5xl font-bold leading-none text-ink">
              {leetcodeSolved}{" "}
              <span className="text-base font-normal text-ink-soft">problems solved</span>
            </p>
          </div>
        </header>

        {/* One bar per difficulty, scaled to the total solved. */}
        <ul className="space-y-3" aria-label="Problems solved by difficulty">
          {leetcode.difficulties.map((d) => (
            <li key={d.label}>
              <div className="mb-1 flex items-baseline justify-between font-mono text-sm">
                <span className="font-bold text-ink">{d.label}</span>
                <span className="text-ink-soft">{d.solved}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-paper">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(d.solved / leetcodeSolved) * 100}%`,
                    minWidth: d.solved > 0 ? 8 : 0,
                    background: d.color,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>

        <FactsTable
          facts={[
            { label: "languages", value: leetcode.languages },
            { label: "favourite topics", value: leetcode.topics },
          ]}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <LinkButton href={leetcode.url} external>
            View my LeetCode profile <ExternalIcon size={16} />
          </LinkButton>
          <p className="font-mono text-xs text-ink-muted">as of {leetcode.asOf}</p>
        </div>
      </article>
    </div>
  );
}
