"use client";

import { useEffect } from "react";
import { DEEP_LINKS } from "@/lib/apps";
import { useDesktop } from "@/lib/windowStore";
import { WindowLayer } from "@/components/window/WindowLayer";
import { DesktopIcons } from "./DesktopIcons";
import { Taskbar } from "./Taskbar";
import { MobileHint, Toast } from "./Toasts";
import { Wallpaper } from "./Wallpaper";

export function Desktop() {
  const open = useDesktop((s) => s.open);

  // Boot: Welcome.exe is always open. `?app=<name>` opens that window on top; `?mode=recruiter` opens Recruiter mode maximised.
  useEffect(() => {
    open("welcome");
    const params = new URLSearchParams(window.location.search);
    const app = params.get("app");
    const target = app ? DEEP_LINKS[app] : undefined;
    if (target && target !== "welcome") open(target);
    if (params.get("mode") === "recruiter") open("recruiter", { maximized: true });
  }, [open]);

  return (
    <div className="desktop fixed inset-0 overflow-hidden">
      <Wallpaper />
      <DesktopIcons />
      <WindowLayer />
      <Toast />
      <MobileHint />
      <Taskbar />
    </div>
  );
}
