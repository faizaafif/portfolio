"use client";

import { skillGroups } from "@/lib/content";
import { ChipList } from "@/components/ui/Bits";
import { useWindow } from "@/components/window/WindowContext";
import { SkillsGlobe } from "./SkillsGlobe";

export default function Skills() {
  const { active } = useWindow();

  return (
    <div className="p-4 sm:p-5">
      <div className="rounded-xl border-2 border-ink bg-[radial-gradient(closest-side,#ECE6F8,#F8F7FB)]">
        <SkillsGlobe active={active} />
        <p className="pb-3 text-center font-mono text-xs text-ink-muted" aria-hidden="true">
          drag to spin · ← → keys
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {skillGroups.map((g) => (
          <section key={g.title}>
            <h3 className="mb-2 font-mono text-xs font-bold tracking-wider text-purple">
              {g.title}
            </h3>
            <ChipList items={g.items} hard label={g.title} />
          </section>
        ))}
      </div>
    </div>
  );
}
