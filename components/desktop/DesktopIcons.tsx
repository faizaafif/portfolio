"use client";

import { useRef } from "react";
import { DESKTOP_ICONS, type AppId } from "@/lib/apps";
import { useDesktop } from "@/lib/windowStore";
import { AppIcon } from "@/components/icons/AppIcons";

/** Desktop icons in columns that wrap above the taskbar (a 4-column home-screen grid on phones). */
export function DesktopIcons() {
  const selected = useDesktop((s) => s.selectedIcon);
  const selectIcon = useDesktop((s) => s.selectIcon);
  const open = useDesktop((s) => s.open);
  const lastPointer = useRef<string>("mouse");

  function activate(opens: AppId) {
    selectIcon(null);
    open(opens);
  }

  return (
    <nav aria-label="Desktop">
      <ul className="relative z-[1] grid w-fit gap-2.5 p-3 md:h-[calc(100dvh-52px)] md:grid-flow-col md:grid-rows-[repeat(auto-fill,97px)] max-md:w-full max-md:grid-cols-4 max-md:gap-y-4 max-md:px-4 max-md:pt-6">
        {DESKTOP_ICONS.map((icon) => {
          const key = icon.label;
          const isSelected = selected === key;
          return (
            <li key={key} className="max-md:flex max-md:justify-center">
              <button
                type="button"
                aria-label={`Open ${icon.label}`}
                onPointerDown={(e) => {
                  lastPointer.current = e.pointerType;
                  e.stopPropagation();
                }}
                onClick={() => {
                  // Touch: a single tap opens. Mouse: a single click only selects.
                  if (lastPointer.current === "touch") activate(icon.opens);
                  else selectIcon(key);
                }}
                onDoubleClick={() => activate(icon.opens)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    activate(icon.opens);
                  }
                }}
                className={`desktop-icon flex w-24 flex-col items-center gap-1 rounded-lg px-1 py-2 text-center ${
                  isSelected ? "bg-white/[.22]" : "hover:bg-white/10"
                }`}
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
