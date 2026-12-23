// The lines at their loudest, for the pages in depth: life on the surface, which gets faster and
// wilder (`surface`), a line that runs level until it breaks (`broken`), and the storm around a ring
// that stays quiet inside (`storm`). They are drawn once, at build time, and do not move.
import { draw, flowPoints, type Line } from './lines';

export interface Drawn {
  kind: 'drawn';
  width: number;
  height: number;
  /** `bold` is the width of a line that stands out from the others. */
  lines: (Line & { bold?: number })[];
}

type Point = [x: number, y: number];

const smooth = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Chance that falls the same way on every build. */
const chance = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/** Level lines that grow wild from `from` to the right. `scale` is 1 on a wide screen. */
export function surface(width: number, height: number, count: number, scale: number, from: number): Drawn {
  const next = chance(7);
  const lines: Drawn['lines'] = [];
  const step = width > 1000 ? 12 : 5;
  const beyond = width > 1000 ? 700 : 180;
  for (let i = 0; i < count; i++) {
    const level = height * (0.06 + (0.88 * i) / (count - 1));
    const points: Point[] = [];
    for (let x = from > 0 ? from : -beyond; x <= width + beyond; x += step) {
      const t = smooth(from, width, x);
      const u = x / scale;
      const wave =
        34 * Math.sin(u / 118 + i * 0.55) * Math.sin(u / 310 + i * 1.31 + 2) +
        22 * Math.sin(u / 47 + i * 2.7) * t +
        9 * Math.sin(u / 19 + i * 1.31 + 2) * t * t;
      points.push([x, level + t * scale * wave]);
    }
    lines.push({ d: draw(points), opacity: i % 2 ? 0.42 : 0.24 });
    // Now and then a piece of a line races ahead.
    if (i % 3 === 1) {
      const start = points.findIndex(([x]) => x > width * (0.6 + 0.3 * next()));
      const long = Math.round((width * (0.05 + 0.05 * next())) / step);
      lines.push({ d: draw(points.slice(start, start + long)), opacity: 0.95, bold: 2.4 });
    }
  }
  return { kind: 'drawn', width, height, lines };
}

/** Level lines that break at `at` and no longer meet behind it. */
export function broken(width: number, height: number, at: number): Drawn {
  const next = chance(11);
  const lines: Drawn['lines'] = [];
  const count = 9;
  for (let i = 0; i < count; i++) {
    const place = i - (count - 1) / 2;
    const y = height / 2 + place * 15;
    const main = place === 0;
    const opacity = main ? 0.95 : 0.42 - 0.05 * Math.abs(place);
    const bold = main ? 2.2 : undefined;
    const edge = at - 10 + 7 * Math.sin(i * 2.1);
    lines.push({
      d: draw([[0, y], [edge - 22, y], [edge - 9, y - 5 + next() * 10], [edge, y + (next() - 0.5) * 16]]),
      opacity,
      bold,
    });
    const start = at + 44 + 12 * Math.sin(i * 1.7 + 1);
    const behind: Point[] = [[start, y + 34 + (next() - 0.5) * 22]];
    for (let x = start + 12; x <= width; x += 8) {
      const shake = 9 * Math.sin(x / 17 + i) * Math.exp(-(x - start) / 110);
      behind.push([x, y + 34 + place * 5 * smooth(start, width, x) + shake]);
    }
    lines.push({ d: draw(behind), opacity: opacity * 0.6, bold });
  }
  for (let i = 0; i < 9; i++) {
    const turn = next() * 6.3;
    const long = 5 + next() * 11;
    const x = at + 4 + next() * 36;
    const y = height / 2 - 58 + next() * 140;
    lines.push({
      d: draw([[x, y], [x + long * Math.cos(turn), y + long * Math.sin(turn)]]),
      opacity: 0.8,
      bold: 1.6,
    });
  }
  return { kind: 'drawn', width, height, lines };
}

interface Eye {
  width: number;
  height: number;
  x: number;
  y: number;
  radius: number;
  count: number;
  gap: number;
  scale: number;
}

/** Lines that part around a ring: calm where they touch it, wild away from it. */
export function storm({ width, height, x, y, radius, count, gap, scale }: Eye): Drawn {
  const next = chance(5);
  const beyond = width > 1000 ? 700 : 180;
  const lines: Drawn['lines'] = [];
  const around = flowPoints({
    kind: 'flow',
    width,
    height,
    x,
    y,
    radius,
    above: count,
    below: count,
    gap,
    step: width > 1000 ? 14 : 8,
    fade: [0.5, 0.16],
  });
  around.forEach(({ points, opacity }, i) => {
    const wild = points
      .filter(([px]) => px > -beyond && px < width + beyond)
      .map(([px, py]): Point => {
        const t = smooth(0, 190 * scale, Math.hypot(px - x, py - y) - radius);
        const u = px / scale;
        // Outside the picture the points lie too far apart for the finest wave.
        const fine = px < 0 || px > width ? 0 : 5 * Math.sin(u / 13 + i * 1.1);
        const wave =
          26 * Math.sin(u / 88 + i * 0.9) * Math.sin(u / 230 + i * 0.37) +
          15 * Math.sin(u / 33 + i * 2.3) +
          fine;
        return [px, py + t * scale * wave];
      });
    lines.push({ d: draw(wild), opacity });
    for (const [side, at] of [0.1, 0.72].entries()) {
      if ((i + side) % 4) continue;
      const from = width * (at + 0.14 * next());
      const to = from + width * (0.025 + 0.025 * next());
      const piece = wild.filter(([px]) => px >= from && px <= to);
      if (piece.length > 1) lines.push({ d: draw(piece), opacity: 0.95, bold: 2.3 });
    }
  });
  return { kind: 'drawn', width, height, lines };
}
