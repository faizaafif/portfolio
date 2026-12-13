import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AppId } from "./apps";

/* ---------- Right-click menu and Properties dialog ---------- */

type IconMenuStore = {
  /** Open context menu: which icon, where (viewport px), and the icon element to refocus on close. */
  menu: { id: AppId; x: number; y: number } | null;
  /** Icon whose Properties dialog is open. */
  properties: AppId | null;
  openMenu: (id: AppId, x: number, y: number, opener: HTMLElement | null) => void;
  closeMenu: (restoreFocus?: boolean) => void;
  showProperties: (id: AppId) => void;
  closeProperties: (restoreFocus?: boolean) => void;
};

/** The icon that opened the menu, so focus can return to it (not React state). */
let opener: HTMLElement | null = null;

function refocusOpener() {
  const el = opener;
  if (el?.isConnected) requestAnimationFrame(() => el.focus({ preventScroll: true }));
}

export const useIconMenu = create<IconMenuStore>((set) => ({
  menu: null,
  properties: null,
  openMenu: (id, x, y, el) => {
    opener = el;
    set({ menu: { id, x, y } });
  },
  closeMenu: (restoreFocus = false) => {
    set({ menu: null });
    if (restoreFocus) refocusOpener();
  },
  showProperties: (id) => set({ menu: null, properties: id }),
  closeProperties: (restoreFocus = true) => {
    set({ properties: null });
    if (restoreFocus) refocusOpener();
  },
}));

/* ---------- Favourites (kept in localStorage) ---------- */

type FavouritesStore = {
  favourites: AppId[];
  toggleFavourite: (id: AppId) => void;
};

export const useFavourites = create<FavouritesStore>()(
  persist(
    (set, get) => ({
      favourites: [],
      toggleFavourite: (id) => {
        const favs = get().favourites;
        set({ favourites: favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id] });
      },
    }),
    {
      name: "faiza-os:favourites",
      storage: createJSONStorage(() => localStorage),
      // Read localStorage after the first render, so the prerendered HTML and the client agree.
      skipHydration: true,
    },
  ),
);
