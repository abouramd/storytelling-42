export type Point = { x: number; y: number };

export const GLYPH_WIDTH = 9.2;
export const GLYPH_HEIGHT = 6.4;

function bowl(): Point[] {
  const points: Point[] = [];
  for (let deg = 180; deg <= 395; deg += 5) {
    const a = (deg * Math.PI) / 180;
    points.push({ x: 7.3 + 1.75 * Math.cos(a), y: 1.75 + 1.75 * Math.sin(a) });
  }
  return points;
}

// The stem skips the crossing so no two dots land on the crossbar.
const segments: { path: Point[]; skipStart?: boolean }[] = [
  { path: [{ x: 2.8, y: 0 }, { x: 0, y: 4.3 }] },
  { path: [{ x: 0, y: 4.3 }, { x: 4.65, y: 4.3 }], skipStart: true },
  { path: [{ x: 3.1, y: 4.3 }, { x: 3.1, y: 2.8 }], skipStart: true },
  { path: [{ x: 3.1, y: 4.3 }, { x: 3.1, y: 6.4 }], skipStart: true },
  { path: bowl() },
  { path: [bowl().at(-1)!, { x: 5.55, y: 6.4 }], skipStart: true },
  { path: [{ x: 5.55, y: 6.4 }, { x: 9.2, y: 6.4 }], skipStart: true },
];

const lengthOf = (path: Point[]) =>
  path.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.x - path[i].x, p.y - path[i].y), 0);

function pointAt(path: Point[], distance: number): Point {
  let left = distance;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    if (left <= d) return { x: a.x + ((b.x - a.x) * left) / d, y: a.y + ((b.y - a.y) * left) / d };
    left -= d;
  }
  return path[path.length - 1];
}

/** Spreads `count` points evenly along the strokes of "42", in writing order. */
export function glyphPoints(count: number): Point[] {
  const lengths = segments.map((s) => lengthOf(s.path));
  const openStarts = segments.filter((s) => !s.skipStart).length;
  const gap = lengths.reduce((a, b) => a + b, 0) / (count - openStarts);
  const steps = lengths.map((l) => Math.max(1, Math.round(l / gap)));

  // Rounding can miss the total by a dot or two. The longest segments absorb it.
  let missing = count - openStarts - steps.reduce((a, b) => a + b, 0);
  while (missing !== 0) {
    const by = Math.sign(missing);
    const error = steps.map((n, i) => (lengths[i] / gap - n) * by);
    steps[error.indexOf(Math.max(...error))] += by;
    missing -= by;
  }

  return segments.flatMap(({ path, skipStart }, s) =>
    Array.from({ length: steps[s] + (skipStart ? 0 : 1) }, (_, i) =>
      pointAt(path, (lengths[s] * (i + (skipStart ? 1 : 0))) / steps[s]),
    ),
  );
}
