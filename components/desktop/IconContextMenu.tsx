"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { DESKTOP_ICONS } from "@/lib/apps";
import { useFavourites, useIconMenu } from "@/lib/iconStore";
import { useDesktop } from "@/lib/windowStore";
import { StarIcon } from "@/components/icons/UiIcons";

const MARGIN = 8;

/** Right-click menu for a desktop icon: Open, Properties, Add to / Remove from favourites. */
export function IconContextMenu() {
  const menu = useIconMenu((s) => s.menu);
  const closeMenu = useIconMenu((s) => s.closeMenu);
  const showProperties = useIconMenu((s) => s.showProperties);
  const favourites = useFavourites((s) => s.favourites);
  const toggleFavourite = useFavourites((s) => s.toggleFavourite);
  const open = useDesktop((s) => s.open);
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  // Place the menu at the pointer, flipped or nudged so it stays on screen.
  useLayoutEffect(() => {
    if (!menu || !ref.current) {
      setPos(null);
      return;
    }
    const { width, height } = ref.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const left = menu.x + width + MARGIN > vw ? Math.max(MARGIN, menu.x - width) : menu.x;
    const top = menu.y + height + MARGIN > vh ? Math.max(MARGIN, menu.y - height) : menu.y;
    setPos({ left, top });
  }, [menu]);

  // Focus the first item once the menu is placed (it can't take focus while still hidden).
  useEffect(() => {
    if (pos)
      ref.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus({ preventScroll: true });
  }, [pos]);

  // Close on outside press, scroll, resize or leaving the page.
  useEffect(() => {
    if (!menu) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) closeMenu();
    };
    const onDismiss = () => closeMenu();
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("resize", onDismiss);
    window.addEventListener("blur", onDismiss);
    document.addEventListener("scroll", onDismiss, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("resize", onDismiss);
      window.removeEventListener("blur", onDismiss);
      document.removeEventListener("scroll", onDismiss, true);
    };
  }, [menu, closeMenu]);

  if (!menu) return null;
  const icon = DESKTOP_ICONS.find((i) => i.opens === menu.id);
  if (!icon) return null;
  const isFavourite = favourites.includes(menu.id);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const i = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % items.length;
    else if (e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "Escape" || e.key === "Tab") {
      e.preventDefault();
      closeMenu(true);
      return;
    }
    if (next >= 0) {
      e.preventDefault();
      items[next]?.focus();
    }
  }

  const item =
    "flex h-10 w-full items-center gap-2.5 px-3 text-left font-mono text-sm text-ink hover:bg-purple-soft focus-visible:bg-purple-soft focus-visible:outline-none";

  return (
    <div
      ref={ref}
      onKeyDown={onKeyDown}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        left: pos?.left ?? menu.x,
        top: pos?.top ?? menu.y,
        visibility: pos ? "visible" : "hidden",
      }}
      className="fixed z-[9600] w-[220px] overflow-hidden rounded-lg border-2 border-ink bg-window-bg py-1 shadow-hard"
    >
      <ul role="menu" aria-label={`${icon.label} options`}>
        <li role="none">
          <button
            type="button"
            role="menuitem"
            className={`${item} font-bold`}
            onClick={() => {
              closeMenu();
              open(menu.id);
            }}
          >
            <span className="w-4" aria-hidden="true" />
            Open
          </button>
        </li>
        <li role="none">
          <button
            type="button"
            role="menuitem"
            className={item}
            onClick={() => showProperties(menu.id)}
          >
            <span className="w-4" aria-hidden="true" />
            Properties
          </button>
        </li>
        <li role="separator" className="my-1 border-t-2 border-ink/15" />
        <li role="none">
          <button
            type="button"
            role="menuitem"
            className={item}
            onClick={() => {
              toggleFavourite(menu.id);
              closeMenu(true);
            }}
          >
            <StarIcon size={16} filled={isFavourite} className="text-purple" />
            {isFavourite ? "Remove from favourites" : "Add to favourites"}
          </button>
        </li>
      </ul>
    </div>
  );
}
