/**
 * Pixel, the desktop pet: an original 19×16 pixel cat, drawn as SVG squares so it stays crisp
 * at any size. Each row is the left half of the face and body, mirrored, plus the tail.
 */
const COLORS: Record<string, string> = {
  K: "#1B1B2F", // outline
  W: "#FFFDF8", // white fur
  B: "#C8915F", // tan patches
  D: "#6B4226", // dark brown
  P: "#F6D5E6", // inner ear
  C: "#F6A9C2", // cheeks
};

const LEFT_HALF = [
  ".KK.....",
  "KDDK....",
  "KPDDKKKK",
  "KPPBDDDD",
  "KPBBBBDW",
  "KBBBBWWW",
  "KBBWWWWW",
  "KBWKKWWW",
  "KWWKKWWK",
  "KWCCWKWW",
  "KWWWWWKK",
  ".KWWWWWW",
  "..KBWWWW",
  ".KBBWWKW",
  ".KBWWWKW",
  ".KKKKKKK",
];

/** Tail pixels to the right of the body: [column, row, colour]. */
const TAIL: [number, number, string][] = [
  [16, 7, "K"],
  [17, 7, "K"],
  [16, 8, "B"],
  [17, 8, "B"],
  [18, 8, "K"],
  [16, 9, "B"],
  [17, 9, "K"],
  [16, 10, "B"],
  [17, 10, "K"],
  [15, 11, "B"],
  [16, 11, "K"],
  [15, 12, "B"],
  [16, 12, "K"],
  [15, 13, "B"],
  [16, 13, "K"],
  [15, 14, "K"],
];

const PIXELS: [number, number, string][] = [
  ...LEFT_HALF.flatMap((half, row) =>
    [...half, ...[...half].reverse()].map((c, col) => [col, row, c] as [number, number, string]),
  ),
  ...TAIL,
].filter(([, , c]) => c !== ".");

export const PET_COLUMNS = 19;
export const PET_ROWS = 16;

export function PetSprite({ scale }: { scale: number }) {
  return (
    <svg
      width={PET_COLUMNS * scale}
      height={PET_ROWS * scale}
      viewBox={`0 0 ${PET_COLUMNS} ${PET_ROWS}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {PIXELS.map(([x, y, c]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={COLORS[c]} />
      ))}
    </svg>
  );
}
