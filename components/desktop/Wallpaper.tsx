"use client";

import { useEffect } from "react";
import { timeOfDay, useWallpaper } from "@/lib/wallpaperStore";
import { useDesktop } from "@/lib/windowStore";

/** Stars for the night wallpaper: [left %, top %, size px]. */
const STARS: [number, number, number][] = [
  [6, 8, 2],
  [14, 22, 3],
  [22, 6, 2],
  [29, 31, 2],
  [37, 12, 3],
  [44, 25, 2],
  [51, 5, 2],
  [57, 18, 3],
  [63, 33, 2],
  [69, 9, 2],
  [76, 27, 3],
  [82, 14, 2],
  [88, 36, 2],
  [94, 7, 3],
  [10, 40, 2],
  [33, 44, 2],
  [48, 38, 3],
  [72, 46, 2],
  [91, 24, 2],
  [18, 14, 2],
];

/**
 * Pure CSS/SVG wallpaper: sky gradient, soft clouds, two rolling hills, in a day, evening or night
 * version. It follows the visitor's clock unless they pick one from the desktop's right-click menu.
 * Clicking it closes the start menu.
 */
export function Wallpaper() {
  const setStartOpen = useDesktop((s) => s.setStartOpen);
  const wallpaper = useWallpaper((s) => s.wallpaper);

  // A script in <head> sets the time of day before the first paint; keep it current while the
  // page stays open (checked each minute and whenever the tab comes back into view).
  useEffect(() => {
    const update = () => {
      document.documentElement.dataset.tod = timeOfDay();
    };
    update();
    const timer = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-wallpaper={wallpaper}
      className="wallpaper absolute inset-0 overflow-hidden"
      onPointerDown={() => {
        setStartOpen(false);
      }}
    >
      <div className="sky sky-evening" />
      <div className="sky sky-night" />

      <div className="stars">
        {STARS.map(([left, top, size], i) => (
          <span
            key={i}
            className="star"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
          />
        ))}
      </div>
      <span className="sun" />
      <span className="moon" />

      <span
        className="cloud"
        style={{ top: "9%", right: "12%", width: 220, height: 70, opacity: 0.85 }}
      />
      <span
        className="cloud"
        style={{ top: "6%", right: "22%", width: 120, height: 54, opacity: 0.7 }}
      />
      <span
        className="cloud"
        style={{ top: "22%", right: "4%", width: 170, height: 56, opacity: 0.6 }}
      />
      <span
        className="cloud"
        style={{ top: "16%", right: "38%", width: 150, height: 46, opacity: 0.55 }}
      />
      <span
        className="cloud"
        style={{ top: "30%", left: "34%", width: 110, height: 38, opacity: 0.5 }}
      />

      <svg
        className="absolute bottom-0 left-0 h-[44%] w-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="hill-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="hill-back-top" />
            <stop offset="1" className="hill-back-bottom" />
          </linearGradient>
          <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="hill-front-top" />
            <stop offset="1" className="hill-front-bottom" />
          </linearGradient>
        </defs>
        <path
          d="M0 170C180 80 360 60 560 120S920 230 1120 140 1360 60 1440 90V400H0Z"
          fill="url(#hill-back)"
        />
        <path
          d="M0 290C220 190 420 180 640 250S1000 330 1220 240 1400 200 1440 210V400H0Z"
          fill="url(#hill-front)"
        />
      </svg>
    </div>
  );
}
