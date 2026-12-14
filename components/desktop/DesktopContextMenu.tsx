"use client";

import { TIMES, timeOfDay, useWallpaper } from "@/lib/wallpaperStore";
import { ContextMenu, MenuSeparator, menuItemClass } from "./ContextMenu";

/**
 * Right-click menu on the desktop background: Refresh, then Day / Evening / Night. The wallpaper
 * follows the clock, so the time of day it is now is ticked until the visitor picks another.
 */
export function DesktopContextMenu() {
  const menu = useWallpaper((s) => s.menu);
  const closeMenu = useWallpaper((s) => s.closeMenu);
  const refresh = useWallpaper((s) => s.refresh);
  const wallpaper = useWallpaper((s) => s.wallpaper);
  const setWallpaper = useWallpaper((s) => s.setWallpaper);

  if (!menu) return null;

  const now = timeOfDay();
  const shown = wallpaper === "auto" ? now : wallpaper;

  return (
    <ContextMenu x={menu.x} y={menu.y} label="Desktop options" onClose={closeMenu}>
      <li role="none">
        <button type="button" role="menuitem" className={menuItemClass} onClick={refresh}>
          <span className="w-4" aria-hidden="true" />
          Refresh
        </button>
      </li>
      <MenuSeparator />
      <li role="none">
        <ul role="group" aria-label="Wallpaper">
          {TIMES.map((c) => {
            const checked = c.id === shown;
            return (
              <li role="none" key={c.id}>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={checked}
                  className={menuItemClass}
                  onClick={() => {
                    // Picking the time of day it is now goes back to following the clock.
                    setWallpaper(c.id === now ? "auto" : c.id);
                    closeMenu();
                  }}
                >
                  <span className="w-4 shrink-0 text-center text-purple" aria-hidden="true">
                    {checked ? "●" : ""}
                  </span>
                  {c.label}
                </button>
              </li>
            );
          })}
        </ul>
      </li>
    </ContextMenu>
  );
}
