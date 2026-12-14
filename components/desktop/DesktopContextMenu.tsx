"use client";

import { WALLPAPERS, useWallpaper } from "@/lib/wallpaperStore";
import { ContextMenu, MenuSeparator, menuItemClass } from "./ContextMenu";

/** Right-click menu on the desktop background: Refresh, and a choice of wallpaper. */
export function DesktopContextMenu() {
  const menu = useWallpaper((s) => s.menu);
  const closeMenu = useWallpaper((s) => s.closeMenu);
  const refresh = useWallpaper((s) => s.refresh);
  const wallpaper = useWallpaper((s) => s.wallpaper);
  const setWallpaper = useWallpaper((s) => s.setWallpaper);

  if (!menu) return null;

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
        <p aria-hidden="true" className="px-3 pb-1 pt-1.5 font-mono text-xs uppercase text-ink/60">
          Wallpaper
        </p>
        <ul role="group" aria-label="Wallpaper">
          {WALLPAPERS.map((w) => {
            const checked = w.id === wallpaper;
            return (
              <li role="none" key={w.id}>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={checked}
                  className={menuItemClass}
                  onClick={() => {
                    setWallpaper(w.id);
                    closeMenu();
                  }}
                >
                  <span className="w-4 text-center text-purple" aria-hidden="true">
                    {checked ? "●" : ""}
                  </span>
                  {w.label}
                </button>
              </li>
            );
          })}
        </ul>
      </li>
    </ContextMenu>
  );
}
