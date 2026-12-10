import type { IconKind } from "@/lib/apps";

const INK = "#1B1B2F";
const SW = 3; // outline width in a 56×56 box

type Props = { kind: IconKind; size?: number; className?: string };

/** Original desktop/app icons: thick ink outlines, flat fills. Decorative (aria-hidden). */
export function AppIcon({ kind, size = 56, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {ICONS[kind]}
    </svg>
  );
}

const ICONS: Record<IconKind, React.ReactNode> = {
  monitor: (
    <>
      <rect
        x="6"
        y="8"
        width="44"
        height="32"
        rx="6"
        fill="#B9A8F0"
        stroke={INK}
        strokeWidth={SW}
      />
      <rect
        x="12"
        y="14"
        width="32"
        height="20"
        rx="3"
        fill="#ECE6F8"
        stroke={INK}
        strokeWidth={SW}
      />
      <circle cx="23" cy="22" r="1.8" fill={INK} />
      <circle cx="33" cy="22" r="1.8" fill={INK} />
      <path d="M23 27c3 3 7 3 10 0" stroke={INK} strokeWidth={2.4} />
      <path d="M22 40v6M34 40v6" stroke={INK} strokeWidth={SW} />
      <rect
        x="15"
        y="45"
        width="26"
        height="5"
        rx="2"
        fill="#5236B8"
        stroke={INK}
        strokeWidth={SW}
      />
    </>
  ),
  folder: (
    <>
      <path
        d="M5 14a4 4 0 0 1 4-4h12l5 5h21a4 4 0 0 1 4 4v4H5Z"
        fill="#F2B627"
        stroke={INK}
        strokeWidth={SW}
      />
      <path
        d="M5 20h46v22a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"
        fill="#FFCE4A"
        stroke={INK}
        strokeWidth={SW}
      />
      <path d="M11 26h34" stroke="#FFF4B8" strokeWidth={2.4} />
    </>
  ),
  skills: (
    <>
      <rect
        x="6"
        y="6"
        width="44"
        height="44"
        rx="12"
        fill="#5236B8"
        stroke={INK}
        strokeWidth={SW}
      />
      <path d="M21 20l-8 8 8 8M35 20l8 8-8 8" stroke="#FFFFFF" strokeWidth={3.4} />
      <path d="M31 17l-6 22" stroke="#B9A8F0" strokeWidth={3.4} />
    </>
  ),
  person: (
    <>
      <path d="M10 50c0-10 8-17 18-17s18 7 18 17Z" fill="#FFCE4A" stroke={INK} strokeWidth={SW} />
      <circle cx="28" cy="20" r="11" fill="#FFCE4A" stroke={INK} strokeWidth={SW} />
      <circle cx="24.5" cy="19" r="1.6" fill={INK} />
      <circle cx="31.5" cy="19" r="1.6" fill={INK} />
      <path d="M25 24c2 1.6 4 1.6 6 0" stroke={INK} strokeWidth={2.2} />
    </>
  ),
  document: (
    <>
      <path
        d="M12 5h22l11 11v33a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth={SW}
      />
      <path d="M34 5v11h11" fill="#ECE6F8" stroke={INK} strokeWidth={SW} />
      <path d="M16 24h22M16 31h22M16 38h14" stroke="#5236B8" strokeWidth={3} />
    </>
  ),
  envelope: (
    <>
      <rect
        x="5"
        y="12"
        width="46"
        height="32"
        rx="5"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth={SW}
      />
      <path d="M7 15l21 16 21-16" fill="#ECE6F8" stroke={INK} strokeWidth={SW} />
      <path d="M7 42l15-12M49 42 34 30" stroke={INK} strokeWidth={2.4} />
    </>
  ),
  controller: (
    <>
      <path
        d="M16 16h24c7 0 11 6 11 14v8c0 6-6 8-10 4l-5-5H20l-5 5c-4 4-10 2-10-4v-8c0-8 4-14 11-14Z"
        fill="#B9A8F0"
        stroke={INK}
        strokeWidth={SW}
      />
      <path d="M17 24v10M12 29h10" stroke={INK} strokeWidth={3} />
      <circle cx="38" cy="26" r="2.6" fill="#5236B8" stroke={INK} strokeWidth={1.6} />
      <circle cx="43" cy="31" r="2.6" fill="#F2B627" stroke={INK} strokeWidth={1.6} />
    </>
  ),
  terminal: (
    <>
      <rect
        x="5"
        y="8"
        width="46"
        height="40"
        rx="7"
        fill="#15131F"
        stroke={INK}
        strokeWidth={SW}
      />
      <path d="M14 22l7 6-7 6" stroke="#9FE08A" strokeWidth={3.2} />
      <path d="M25 36h14" stroke="#9FE08A" strokeWidth={3.2} />
    </>
  ),
  star: (
    <>
      <circle cx="28" cy="28" r="22" fill="#F2D46B" stroke={INK} strokeWidth={SW} />
      <path
        d="M28 15l3.8 8 8.7 1.1-6.4 6 1.6 8.6L28 34.5l-7.7 4.2 1.6-8.6-6.4-6 8.7-1.1Z"
        fill="#FFF4B8"
        stroke={INK}
        strokeWidth={2.4}
      />
    </>
  ),
};
