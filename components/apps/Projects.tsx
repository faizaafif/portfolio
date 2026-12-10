"use client";

import { projectFolders } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { AppIcon } from "@/components/icons/AppIcons";

/** File explorer: a single click or tap opens a folder. */
export default function Projects() {
  const open = useDesktop((s) => s.open);

  return (
    <div className="flex h-full flex-col">
      <div className="mx-3 mt-2 flex items-center gap-2 rounded-md border-2 border-ink bg-paper px-3 py-1.5 font-mono text-sm text-ink">
        <span className="text-ink-muted">address</span>
        <span>~/faiza/projects</span>
      </div>

      <ul className="flex flex-1 flex-wrap content-start gap-3 p-4" aria-label="Projects folder">
        {projectFolders.map((f) => (
          <li key={f.name}>
            <button
              type="button"
              aria-label={`Open ${f.name}`}
              onClick={() => open(f.opens)}
              className="flex w-[116px] flex-col items-center gap-1.5 rounded-lg border-2 border-transparent px-1 py-2 hover:bg-purple-soft/60 active:border-purple active:bg-purple-soft"
            >
              <AppIcon kind="folder" size={52} />
              <span className="break-all text-center font-mono text-xs text-ink">{f.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="border-t-2 border-ink/15 px-4 py-2 font-mono text-xs text-ink-muted">
        {projectFolders.length} items · click to open
      </p>
    </div>
  );
}
