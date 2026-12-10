"use client";

import { useRef, useState } from "react";
import { projectFolders } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { AppIcon } from "@/components/icons/AppIcons";

/** File explorer: single click selects, double-click (or a tap on touch) opens. */
export default function Projects() {
  const open = useDesktop((s) => s.open);
  const [selected, setSelected] = useState<string | null>(null);
  const lastPointer = useRef("mouse");

  return (
    <div className="flex h-full flex-col">
      <div className="mx-3 mt-2 flex items-center gap-2 rounded-md border-2 border-ink bg-paper px-3 py-1.5 font-mono text-sm text-ink">
        <span className="text-ink-muted">address</span>
        <span>~/faiza/projects</span>
      </div>

      <ul
        className="flex flex-1 flex-wrap content-start gap-3 p-4"
        aria-label="Projects folder"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) setSelected(null);
        }}
      >
        {projectFolders.map((f) => (
          <li key={f.name}>
            <button
              type="button"
              aria-label={`Open ${f.name}`}
              onPointerDown={(e) => (lastPointer.current = e.pointerType)}
              onClick={() =>
                lastPointer.current === "touch" ? open(f.opens) : setSelected(f.name)
              }
              onDoubleClick={() => open(f.opens)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  open(f.opens);
                }
              }}
              className={`flex w-[116px] flex-col items-center gap-1.5 rounded-lg border-2 px-1 py-2 ${
                selected === f.name
                  ? "border-purple bg-purple-soft"
                  : "border-transparent hover:bg-purple-soft/60"
              }`}
            >
              <AppIcon kind="folder" size={52} />
              <span className="break-all text-center font-mono text-xs text-ink">{f.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <p className="border-t-2 border-ink/15 px-4 py-2 font-mono text-xs text-ink-muted">
        {projectFolders.length} items · double-click to open
      </p>
    </div>
  );
}
