"use client";

import { TIMES, timeOfDay, useWallpaper, type WallpaperChoice } from "@/lib/wallpaperStore";
import { ContextMenu, MenuSeparator, menuItemClass } from "./ContextMenu";

/** Right-click menu on the desktop background: Refresh, and a choice of wallpaper. */
export function DesktopContextMenu() {
  const menu = useWallpaper((s) => s.menu);
  const closeMenu = useWallpaper((s) => s.closeMenu);
  const refresh = useWallpaper((s) => s.refresh);
  const wallpaper = useWallpaper((s) => s.wallpaper);
  const setWallpaper = useWallpaper((s) => s.setWallpaper);

  if (!menu) return null;

  const now = TIMES.find((t) => t.id === timeOfDay())!.label.toLowerCase();
  const choices: { id: WallpaperChoice; label: string }[] = [
    { id: "auto", label: `Current time (${now})` },
    ...TIMES,
  ];

  return (
    <ContextMenu x={menu.x} y={menu.y} label="Desktop options" width={260} onClose={closeMenu}>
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
          {choices.map((c) => {
            const checked = c.id === wallpaper;
            return (
              <li role="none" key={c.id}>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={checked}
                  className={menuItemClass}
                  onClick={() => {
                    setWallpaper(c.id);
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
