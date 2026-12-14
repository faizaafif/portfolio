import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const WALLPAPERS = [
  { id: "day", label: "Day" },
  { id: "sunset", label: "Sunset" },
  { id: "night", label: "Night" },
] as const;

export type WallpaperId = (typeof WALLPAPERS)[number]["id"];

type WallpaperStore = {
  wallpaper: WallpaperId;
  setWallpaper: (id: WallpaperId) => void;
  /** Right-click menu on the desktop background, at viewport px. */
  menu: { x: number; y: number } | null;
  openMenu: (x: number, y: number) => void;
  closeMenu: () => void;
  /** Bumped by "Refresh"; the icons blink when it changes. */
  refreshes: number;
  refresh: () => void;
};

export const useWallpaper = create<WallpaperStore>()(
  persist(
    (set) => ({
      wallpaper: "day",
      setWallpaper: (wallpaper) => set({ wallpaper }),
      menu: null,
      openMenu: (x, y) => set({ menu: { x, y } }),
      closeMenu: () => set({ menu: null }),
      refreshes: 0,
      refresh: () => set((s) => ({ menu: null, refreshes: s.refreshes + 1 })),
    }),
    {
      name: "faiza-os:wallpaper",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ wallpaper: s.wallpaper }),
      // Read localStorage after the first render, so the prerendered HTML and the client agree.
      skipHydration: true,
    },
  ),
);
