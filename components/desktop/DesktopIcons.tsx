"use client";

import { DESKTOP_ICONS } from "@/lib/apps";
import { useDesktop } from "@/lib/windowStore";
import { AppIcon } from "@/components/icons/AppIcons";

/** Desktop icons in columns that wrap above the taskbar (a 4-column home-screen grid on phones). */
export function DesktopIcons() {
  const open = useDesktop((s) => s.open);

  return (
    <nav aria-label="Desktop">
      <ul className="relative z-[1] grid w-fit gap-2.5 p-3 md:h-[calc(100dvh-52px)] md:grid-flow-col md:grid-rows-[repeat(auto-fill,97px)] max-md:w-full max-md:grid-cols-4 max-md:gap-y-4 max-md:px-4 max-md:pt-6">
        {DESKTOP_ICONS.map((icon) => {
          const key = icon.label;
          return (
            <li key={key} className="max-md:flex max-md:justify-center">
              <button
                type="button"
                aria-label={`Open ${icon.label}`}
                // A single click or tap opens the app (Enter and Space work too, as on any button).
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => open(icon.opens)}
                className="desktop-icon flex w-24 flex-col items-center gap-1 rounded-lg px-1 py-2 text-center hover:bg-white/10 active:bg-white/[.22]"
              >
                <AppIcon kind={icon.icon} />
                <span className="icon-label font-pixel text-[17px] leading-tight text-white">
                  {icon.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
