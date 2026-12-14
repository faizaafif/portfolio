import { create } from "zustand";

/** Times of day the wallpaper can show, and the local hour each one starts at. */
export const TIMES = [
  { id: "day", label: "Day", from: 6 },
  { id: "evening", label: "Evening", from: 17 },
  { id: "night", label: "Night", from: 20 },
] as const;

export type TimeOfDay = (typeof TIMES)[number]["id"];
/** "auto" follows the visitor's clock; the others are picked from the desktop menu. */
export type WallpaperChoice = "auto" | TimeOfDay;

/** Which wallpaper the clock calls for: day 6:00–17:00, evening 17:00–20:00, night 20:00–6:00. */
export function timeOfDay(date = new Date()): TimeOfDay {
  const h = date.getHours();
  if (h >= TIMES[2].from || h < TIMES[0].from) return "night";
  if (h >= TIMES[1].from) return "evening";
  return "day";
}

/**
 * Runs in <head> before the page paints, so the right sky shows straight away (the page is
 * prerendered, so the server can't know the visitor's time). Kept in step with timeOfDay().
 */
export const timeOfDayScript = `(function(){var h=new Date().getHours();document.documentElement.dataset.tod=h>=${TIMES[2].from}||h<${TIMES[0].from}?"night":h>=${TIMES[1].from}?"evening":"day";})();`;

type WallpaperStore = {
  wallpaper: WallpaperChoice;
  setWallpaper: (choice: WallpaperChoice) => void;
  /** Right-click menu on the desktop background, at viewport px. */
  menu: { x: number; y: number } | null;
  openMenu: (x: number, y: number) => void;
  closeMenu: () => void;
  /** Bumped by "Refresh"; the icons blink when it changes. */
  refreshes: number;
  refresh: () => void;
};

/** A picked wallpaper lasts for the visit; the next visit follows the clock again. */
export const useWallpaper = create<WallpaperStore>((set) => ({
  wallpaper: "auto",
  setWallpaper: (wallpaper) => set({ wallpaper }),
  menu: null,
  openMenu: (x, y) => set({ menu: { x, y } }),
  closeMenu: () => set({ menu: null }),
  refreshes: 0,
  refresh: () => set((s) => ({ menu: null, refreshes: s.refreshes + 1 })),
}));
