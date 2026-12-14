"use client";

import { useEffect } from "react";
import { DEEP_LINKS } from "@/lib/apps";
import { useFavourites } from "@/lib/iconStore";
import { useWallpaper } from "@/lib/wallpaperStore";
import { useDesktop } from "@/lib/windowStore";
import { WindowLayer } from "@/components/window/WindowLayer";
import { DesktopContextMenu } from "./DesktopContextMenu";
import { DesktopIcons } from "./DesktopIcons";
import { IconContextMenu } from "./IconContextMenu";
import { PropertiesDialog } from "./PropertiesDialog";
import { Taskbar } from "./Taskbar";
import { MobileHint, Toast } from "./Toasts";
import { Wallpaper } from "./Wallpaper";

export function Desktop() {
  const open = useDesktop((s) => s.open);
  const openDesktopMenu = useWallpaper((s) => s.openMenu);

  // Boot: Welcome.exe is always open. `?app=<name>` opens that window on top; `?mode=recruiter` opens Recruiter mode maximised.
  // Favourites and the chosen wallpaper live in localStorage; load them once the page is interactive.
  useEffect(() => {
    void useFavourites.persist.rehydrate();
    void useWallpaper.persist.rehydrate();
  }, []);

  useEffect(() => {
    open("welcome");
    const params = new URLSearchParams(window.location.search);
    const app = params.get("app");
    const target = app ? DEEP_LINKS[app] : undefined;
    if (target && target !== "welcome") open(target);
    if (params.get("mode") === "recruiter") open("recruiter", { maximized: true });
  }, [open]);

  return (
    <div
      className="desktop fixed inset-0 overflow-hidden"
      // Right-click on the bare desktop (the wallpaper, or the gaps between icons) opens
      // Refresh / Wallpaper. Icons, windows and the taskbar keep their own behaviour.
      onContextMenu={(e) => {
        const t = e.target as HTMLElement;
        const onBackground =
          t.closest(".wallpaper") ||
          (t.closest('nav[aria-label="Desktop"]') && !t.closest("button"));
        if (!onBackground) return;
        e.preventDefault();
        openDesktopMenu(e.clientX, e.clientY);
      }}
    >
      <Wallpaper />
      <DesktopIcons />
      <WindowLayer />
      <IconContextMenu />
      <DesktopContextMenu />
      <PropertiesDialog />
      <Toast />
      <MobileHint />
      <Taskbar />
    </div>
  );
}
