// A decorative, deterministic QR-style graphic generated from a seed.
// Not a scannable code — it's for visual flair on demo tickets.

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function isFinder(r: number, c: number, n: number): boolean {
  const inBox = (br: number, bc: number) =>
    r >= br && r < br + 7 && c >= bc && c < bc + 7;
  return inBox(0, 0) || inBox(0, n - 7) || inBox(n - 7, 0);
}

function finderFilled(r: number, c: number, n: number): boolean {
  const local = (br: number, bc: number) => {
    const lr = r - br;
    const lc = c - bc;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true; // outer ring
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true; // inner block
    return false;
  };
  if (r < 7 && c < 7) return local(0, 0);
  if (r < 7 && c >= n - 7) return local(0, n - 7);
  if (r >= n - 7 && c < 7) return local(n - 7, 0);
  return false;
}

export default function FauxQR({
  seed,
  size = 132,
  className = "",
}: {
  seed: string;
  size?: number;
  className?: string;
}) {
  const n = 25;
  const cells: boolean[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (isFinder(r, c, n)) {
        cells.push(finderFilled(r, c, n));
      } else {
        const v = hash(`${seed}:${r}:${c}`);
        cells.push((v & 7) > 3);
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${n} ${n}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Ticket QR code"
    >
      <rect width={n} height={n} fill="#ffffff" />
      {cells.map((on, i) =>
        on ? (
          <rect
            key={i}
            x={i % n}
            y={Math.floor(i / n)}
            width={1}
            height={1}
            fill="#0a0912"
          />
        ) : null,
      )}
    </svg>
  );
}
