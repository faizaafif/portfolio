import type { Fact } from "@/lib/content";
import { Rich, isShown } from "./Rich";

export function Chip({ children, hard = false }: { children: React.ReactNode; hard?: boolean }) {
  return (
    <li
      className={
        hard
          ? "rounded-full border-2 border-ink bg-paper px-3 py-1 font-mono text-xs text-ink shadow-hard"
          : "rounded-full bg-purple-soft px-3 py-1 font-mono text-xs text-ink"
      }
    >
      {children}
    </li>
  );
}

export function ChipList({
  items,
  hard,
  label,
}: {
  items: readonly string[];
  hard?: boolean;
  label?: string;
}) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((t) => (
        <Chip key={t} hard={hard}>
          {t}
        </Chip>
      ))}
    </ul>
  );
}

export function FactsTable({ facts }: { facts: readonly Fact[] }) {
  return (
    <dl className="overflow-hidden rounded-lg border-2 border-ink bg-paper">
      {facts
        .filter((f) => isShown(f.value))
        .map((f, i) => (
          <div
            key={f.label}
            className={`grid grid-cols-[110px_1fr] gap-3 px-3 py-2.5 text-[15px] sm:grid-cols-[130px_1fr] ${
              i > 0 ? "border-t-2 border-ink/15" : ""
            }`}
          >
            <dt className="font-mono text-[13px] text-ink-muted">{f.label}</dt>
            <dd className="text-ink-soft">
              <Rich text={f.value} />
            </dd>
          </div>
        ))}
    </dl>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs font-bold tracking-wider text-purple">{children}</p>;
}
