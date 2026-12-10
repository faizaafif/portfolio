"use client";

import { useDesktop } from "@/lib/windowStore";

/** Pure CSS/SVG wallpaper: sky gradient, soft clouds, two rolling hills. Clicking it deselects icons and closes the start menu. */
export function Wallpaper() {
  const selectIcon = useDesktop((s) => s.selectIcon);
  const setStartOpen = useDesktop((s) => s.setStartOpen);

  return (
    <div
      aria-hidden="true"
      className="wallpaper absolute inset-0 overflow-hidden"
      onPointerDown={() => {
        selectIcon(null);
        setStartOpen(false);
      }}
    >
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
            <stop offset="0" stopColor="#8CC84B" />
            <stop offset="1" stopColor="#3E8A22" />
          </linearGradient>
          <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6DB33F" />
            <stop offset="1" stopColor="#2F6E1A" />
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
