import { create } from "zustand";
import { APPS, TASKBAR_HEIGHT, type AppId } from "./apps";

export type WindowState = {
  id: AppId;
  x: number;
  y: number;
  width: number;
  height?: number;
  minimized: boolean;
  maximized: boolean;
  z: number;
};

type Toast = { id: number; message: string };

type DesktopStore = {
  windows: WindowState[];
  topZ: number;
  startOpen: boolean;
  selectedIcon: string | null;
  toast: Toast | null;

  open: (id: AppId, opts?: { maximized?: boolean }) => void;
  close: (id: AppId) => void;
  focus: (id: AppId) => void;
  minimize: (id: AppId) => void;
  toggleMaximize: (id: AppId) => void;
  move: (id: AppId, x: number, y: number) => void;
  setBounds: (id: AppId, b: { x: number; y: number; width: number; height: number }) => void;

  setStartOpen: (open: boolean) => void;
  selectIcon: (key: string | null) => void;
  showToast: (message: string, ms?: number) => void;
};

/** Element that opened each window, so focus can return to it on close (not part of React state). */
const openers = new Map<AppId, HTMLElement | null>();

const MARGIN = 12;
const CASCADE_X = 40;
const CASCADE_Y = 32;
const BASE_X = 140;
const BASE_Y = 24;
const CASCADE_WRAP = 5;

function viewport() {
  if (typeof window === "undefined") return { w: 1280, h: 800 };
  return { w: window.innerWidth, h: window.innerHeight };
}

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), Math.max(min, max));
}

function initialPosition(id: AppId, openCount: number) {
  const { w: vw, h: vh } = viewport();
  const width = Math.min(APPS[id].width, vw - MARGIN * 2);
  const usableH = vh - TASKBAR_HEIGHT;

  if (id === "welcome") {
    const estimatedHeight = 470;
    return {
      width,
      x: Math.round((vw - width) / 2),
      y: Math.round(clamp((usableH - estimatedHeight) / 2, MARGIN, usableH)),
    };
  }

  // Cascade +40/+32 per open window, wrapping every 5 so windows never drift off the bottom.
  const step = openCount % CASCADE_WRAP;
  const round = Math.floor(openCount / CASCADE_WRAP);
  const x = clamp(BASE_X + CASCADE_X * step + 24 * round, MARGIN, vw - width - MARGIN);
  const y = clamp(BASE_Y + CASCADE_Y * step, MARGIN, Math.max(MARGIN, usableH * 0.35));
  return { width, x, y };
}

let toastSeq = 0;

export const useDesktop = create<DesktopStore>((set, get) => ({
  windows: [],
  topZ: 10,
  startOpen: false,
  selectedIcon: null,
  toast: null,

  open: (id, opts) => {
    const { windows, topZ } = get();
    const z = topZ + 1;
    const existing = windows.find((w) => w.id === id);

    if (typeof document !== "undefined" && !existing) {
      openers.set(
        id,
        document.activeElement instanceof HTMLElement ? document.activeElement : null,
      );
    }

    if (existing) {
      set({
        topZ: z,
        startOpen: false,
        windows: windows.map((w) => (w.id === id ? { ...w, minimized: false, z } : w)),
      });
      return;
    }

    const pos = initialPosition(id, windows.length);
    const maximized = opts?.maximized ?? APPS[id].maximized ?? false;
    set({
      topZ: z,
      startOpen: false,
      windows: [...windows, { id, ...pos, minimized: false, maximized, z }],
    });
  },

  close: (id) => {
    set({ windows: get().windows.filter((w) => w.id !== id) });
    const opener = openers.get(id);
    openers.delete(id);
    if (opener && opener.isConnected) {
      requestAnimationFrame(() => opener.focus({ preventScroll: true }));
    }
  },

  focus: (id) => {
    const { windows, topZ } = get();
    const target = windows.find((w) => w.id === id);
    if (!target) return;
    const currentTop = Math.max(...windows.map((w) => w.z));
    if (target.z === currentTop && !target.minimized) return;
    const z = topZ + 1;
    set({
      topZ: z,
      windows: windows.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)),
    });
  },

  minimize: (id) =>
    set({ windows: get().windows.map((w) => (w.id === id ? { ...w, minimized: true } : w)) }),

  toggleMaximize: (id) =>
    set({
      windows: get().windows.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)),
    }),

  move: (id, x, y) =>
    set({ windows: get().windows.map((w) => (w.id === id ? { ...w, x, y } : w)) }),

  setBounds: (id, b) =>
    set({ windows: get().windows.map((w) => (w.id === id ? { ...w, ...b } : w)) }),

  setStartOpen: (open) => set({ startOpen: open }),
  selectIcon: (key) => set({ selectedIcon: key }),
  showToast: (message, ms = 2400) => {
    const id = ++toastSeq;
    set({ toast: { id, message } });
    window.setTimeout(() => {
      if (get().toast?.id === id) set({ toast: null });
    }, ms);
  },
}));

/** The window with the highest z that isn't minimised. */
export function selectFocusedId(state: DesktopStore): AppId | null {
  let best: WindowState | null = null;
  for (const w of state.windows) {
    if (w.minimized) continue;
    if (!best || w.z > best.z) best = w;
  }
  return best?.id ?? null;
}

export const MIN_WINDOW_WIDTH = 320;
export const MIN_WINDOW_HEIGHT = 200;

export type ResizeDir = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

/**
 * New bounds while resizing from `dir`, starting from `start` and moved by (dx, dy).
 * Keeps the minimum size and stays inside the screen above the taskbar
 * (an edge that already starts off-screen may stay where it is).
 */
export function resizeBounds(
  start: { x: number; y: number; width: number; height: number },
  dir: ResizeDir,
  dx: number,
  dy: number,
) {
  const { w: vw, h: vh } = viewport();
  const maxBottom = Math.max(vh - TASKBAR_HEIGHT, start.y + start.height);
  const maxRight = Math.max(vw, start.x + start.width);
  let left = start.x;
  let top = start.y;
  let right = start.x + start.width;
  let bottom = start.y + start.height;

  if (dir.includes("e")) right = clamp(right + dx, left + MIN_WINDOW_WIDTH, maxRight);
  if (dir.includes("w")) left = clamp(left + dx, Math.min(0, start.x), right - MIN_WINDOW_WIDTH);
  if (dir.includes("s")) bottom = clamp(bottom + dy, top + MIN_WINDOW_HEIGHT, maxBottom);
  if (dir.includes("n")) top = clamp(top + dy, 0, bottom - MIN_WINDOW_HEIGHT);

  return { x: left, y: top, width: right - left, height: bottom - top };
}

/** Keep a window's title bar reachable: y ≥ 0 and at least 120px visible horizontally. */
export function clampWindowPosition(x: number, y: number, width: number) {
  const { w: vw, h: vh } = viewport();
  return {
    x: clamp(x, 120 - width, vw - 120),
    y: clamp(y, 0, vh - TASKBAR_HEIGHT - 44),
  };
}
