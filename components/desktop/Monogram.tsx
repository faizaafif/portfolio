import { profile } from "@/lib/content";

/** Faiza's monogram tile (start button, start menu, favicon). */
export function Monogram({ size = 26 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-md bg-purple font-pixel font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.62 }}
    >
      {profile.monogram}
    </span>
  );
}
