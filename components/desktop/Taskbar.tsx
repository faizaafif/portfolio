"use client";

import { useRef } from "react";
import { APPS } from "@/lib/apps";
import { useIsMobile } from "@/lib/hooks";
import { selectFocusedId, useDesktop } from "@/lib/windowStore";
import { FolderSmallIcon, VolumeIcon, WifiIcon } from "@/components/icons/UiIcons";
import { Clock } from "./Clock";
import { Monogram } from "./Monogram";
import { StartMenu } from "./StartMenu";

export function Taskbar() {
  const windows = useDesktop((s) => s.windows);
  const focusedId = useDesktop(selectFocusedId);
  const startOpen = useDesktop((s) => s.startOpen);
  const setStartOpen = useDesktop((s) => s.setStartOpen);
  const open = useDesktop((s) => s.open);
  const minimize = useDesktop((s) => s.minimize);
  const isMobile = useIsMobile();
  const startRef = useRef<HTMLButtonElement>(null);

  const recruiterOpen = windows.some((w) => w.id === "recruiter" && !w.minimized);

  return (
    <>
      <StartMenu anchorRef={startRef} />
      <footer
        aria-label="Taskbar"
        className="absolute inset-x-0 bottom-0 z-[9000] flex h-taskbar items-center gap-1 bg-taskbar px-1.5 text-taskbar-text"
      >
        <button
          ref={startRef}
          type="button"
          aria-label="Start menu"
          aria-haspopup="menu"
          aria-expanded={startOpen}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setStartOpen(!startOpen)}
          className={`grid h-10 w-11 shrink-0 place-items-center rounded-md ${
            startOpen ? "bg-taskbar-active" : "hover:bg-taskbar-active/70"
          }`}
        >
          <Monogram />
        </button>
        <span className="mx-1 h-7 w-px shrink-0 bg-white/20" aria-hidden="true" />

        {isMobile ? (
          <p className="min-w-0 flex-1 truncate px-1 font-mono text-sm">
            {focusedId ? APPS[focusedId].title : "Desktop"}
          </p>
        ) : (
          <ul
            className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden"
            aria-label="Open windows"
          >
            {windows.map((w) => {
              const active = w.id === focusedId;
              const title = APPS[w.id].title;
              return (
                <li key={w.id} className="min-w-[44px] shrink">
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-label={`${title}${w.minimized ? " (minimised)" : ""}`}
                    onClick={() => (active ? minimize(w.id) : open(w.id))}
                    className={`flex h-10 w-full max-w-[220px] items-center gap-2 rounded-md border-b-[3px] px-3 font-mono text-[13px] ${
                      active
                        ? "border-lavender bg-taskbar-active"
                        : "border-transparent hover:bg-taskbar-active/60"
                    } ${w.minimized ? "opacity-70" : ""}`}
                  >
                    <FolderSmallIcon size={16} className="shrink-0 text-folder-light" />
                    <span className="truncate">{title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <button
          type="button"
          aria-pressed={recruiterOpen}
          onClick={() => open("recruiter")}
          className={`h-9 shrink-0 rounded-full border-2 border-recruiter px-3 font-mono text-[13px] font-bold ${
            recruiterOpen ? "bg-recruiter text-ink" : "text-recruiter hover:bg-recruiter/15"
          }`}
        >
          Recruiter<span className="max-sm:hidden"> mode</span>
        </button>

        <span
          className="flex items-center gap-2 px-2 text-taskbar-text/80 max-md:hidden"
          aria-hidden="true"
        >
          <WifiIcon size={17} />
          <VolumeIcon size={17} />
        </span>
        <span className="mx-1 h-7 w-px shrink-0 bg-white/20 max-md:hidden" aria-hidden="true" />
        <Clock compact={isMobile} />
      </footer>
    </>
  );
}
