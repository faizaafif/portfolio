"use client";

import { useEffect, useRef, type RefObject } from "react";
import { DESKTOP_ICONS, START_ITEMS } from "@/lib/apps";
import { useFavourites } from "@/lib/iconStore";
import { StarIcon } from "@/components/icons/UiIcons";
import { profile } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { Monogram } from "./Monogram";

export function StartMenu({ anchorRef }: { anchorRef: RefObject<HTMLButtonElement | null> }) {
  const openState = useDesktop((s) => s.startOpen);
  const setStartOpen = useDesktop((s) => s.setStartOpen);
  const open = useDesktop((s) => s.open);
  const favourites = useFavourites((s) => s.favourites);
  const pinned = favourites
    .map((id) => DESKTOP_ICONS.find((i) => i.opens === id))
    .filter((i) => i !== undefined);
  const menuRef = useRef<HTMLDivElement>(null);

  // Focus the first item on open; close on outside click.
  useEffect(() => {
    if (!openState) return;
    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();

    function onPointerDown(e: PointerEvent) {
      const t = e.target as Node;
      if (menuRef.current?.contains(t) || anchorRef.current?.contains(t)) return;
      setStartOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openState, setStartOpen, anchorRef]);

  // Escape closes the menu from anywhere.
  useEffect(() => {
    if (!openState) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setStartOpen(false);
        anchorRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openState, setStartOpen, anchorRef]);

  if (!openState) return null;

  function onMenuKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );
    const i = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % items.length;
    else if (e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "Tab") {
      setStartOpen(false);
      return;
    }
    if (next >= 0) {
      e.preventDefault();
      items[next]?.focus();
    }
  }

  return (
    <div
      ref={menuRef}
      onKeyDown={onMenuKeyDown}
      className="absolute bottom-[58px] left-1.5 z-[9500] max-h-[calc(100dvh-70px)] w-[300px] max-w-[calc(100vw-12px)] overflow-y-auto overscroll-contain rounded-xl border-2 border-ink bg-window-bg shadow-window"
    >
      <div className="flex items-center gap-3 border-b-2 border-ink bg-titlebar px-4 py-3">
        <Monogram size={40} />
        <div>
          <p className="font-mono text-base font-bold text-ink">{profile.name}</p>
          <p className="font-mono text-xs text-ink-soft">{profile.role}</p>
        </div>
      </div>
      <ul role="menu" aria-label="Start menu" className="py-1">
        {pinned.length > 0 && (
          <>
            <li
              role="presentation"
              className="px-4 pb-1 pt-2 font-mono text-[11px] font-bold tracking-wider text-purple"
            >
              FAVOURITES
            </li>
            {pinned.map((item) => (
              <li key={`fav-${item.opens}`} role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => open(item.opens)}
                  className="flex h-11 w-full items-center gap-2 px-4 text-left font-mono text-sm text-ink hover:bg-purple-soft focus-visible:bg-purple-soft"
                >
                  <StarIcon size={15} filled className="text-purple" />
                  {item.label}
                </button>
              </li>
            ))}
            <li role="separator" className="my-1 border-t-2 border-ink/15" />
          </>
        )}
        {START_ITEMS.map((item) => (
          <li key={item.label} role="none">
            <button
              type="button"
              role="menuitem"
              onClick={() => open(item.opens)}
              className="flex h-11 w-full items-center px-4 text-left font-mono text-sm text-ink hover:bg-purple-soft focus-visible:bg-purple-soft"
            >
              {item.label}
            </button>
          </li>
        ))}
        <li role="none" className="border-t-2 border-ink">
          <button
            type="button"
            role="menuitem"
            onClick={() => open("recruiter")}
            className="flex h-12 w-full items-center bg-recruiter-light px-4 text-left font-mono text-sm font-bold text-ink hover:bg-recruiter"
          >
            Recruiter mode: 30-second view
          </button>
        </li>
      </ul>
    </div>
  );
}
