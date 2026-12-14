"use client";

import { DESKTOP_ICONS } from "@/lib/apps";
import { useFavourites, useIconMenu } from "@/lib/iconStore";
import { useWallpaper } from "@/lib/wallpaperStore";
import { useDesktop } from "@/lib/windowStore";
import { AppIcon } from "@/components/icons/AppIcons";
import { StarIcon } from "@/components/icons/UiIcons";

/** Desktop icons in columns that wrap above the taskbar (a 4-column home-screen grid on phones). */
export function DesktopIcons() {
  const open = useDesktop((s) => s.open);
  const openMenu = useIconMenu((s) => s.openMenu);
  const favourites = useFavourites((s) => s.favourites);
  // "Refresh" from the desktop menu remounts the icons so they blink in again.
  const refreshes = useWallpaper((s) => s.refreshes);

  return (
    <nav aria-label="Desktop">
      <ul
        key={refreshes}
        className={`${refreshes ? "icons-refresh " : ""}relative z-[1] grid w-fit gap-2.5 p-3 md:h-[calc(100dvh-52px)] md:grid-flow-col md:grid-rows-[repeat(auto-fill,97px)] max-md:w-full max-md:grid-cols-4 max-md:gap-y-4 max-md:px-4 max-md:pt-6`}
      >
        {DESKTOP_ICONS.map((icon) => {
          const key = icon.label;
          const isFavourite = favourites.includes(icon.opens);
          return (
            <li key={key} className="max-md:flex max-md:justify-center">
              <button
                type="button"
                aria-label={`Open ${icon.label}${isFavourite ? " (favourite)" : ""}`}
                aria-haspopup="menu"
                // A single click or tap opens the app (Enter and Space work too, as on any button).
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => open(icon.opens)}
                // Right-click (or a long press on touch) opens Open / Properties / Favourite.
                onContextMenu={(e) => {
                  e.preventDefault();
                  openMenu(icon.opens, e.clientX, e.clientY, e.currentTarget);
                }}
                // Keyboard: the Menu key or Shift+F10, as on a desktop OS.
                onKeyDown={(e) => {
                  if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
                    e.preventDefault();
                    const r = e.currentTarget.getBoundingClientRect();
                    openMenu(icon.opens, r.left + r.width / 2, r.bottom - 8, e.currentTarget);
                  }
                }}
                className="desktop-icon relative flex w-24 flex-col items-center gap-1 rounded-lg px-1 py-2 text-center hover:bg-white/10 active:bg-white/[.22]"
              >
                <AppIcon kind={icon.icon} />
                {isFavourite && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-recruiter text-ink"
                  >
                    <StarIcon size={13} filled />
                  </span>
                )}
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
