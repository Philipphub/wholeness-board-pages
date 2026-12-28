// The line field that runs through the site, drawn as in the app's opening film. The lines are the
// world around you. On the surface society speeds up and tears them apart (`torn`); underneath
// they are Silence: they lie still behind the stones and flow around the whole (`flow`).
//
// The pages draw them at build time, so they are there without JavaScript. The same functions run
// in the browser where the lines move with the scroll (scripts/field.ts).

type Point = [x: number, y: number];

export const draw = (points: Point[]) =>
  'M' + points.map(([x, y]) => `${Math.round(x)} ${Math.round(y * 10) / 10}`).join('L');

export const clamp = (n: number, low = 0, high = 1) => Math.min(high, Math.max(low, n));

/** How far lines run past the picture's edges, for screens wider than the picture. */
const BEYOND = 700;

/** A line brighter than its neighbour, every second one, as in the film. */
const SHADE = [0.4, 0.26];

export interface Line {
  d: string;
  opacity: number;
}

// Torn apart ------------------------------------------------------------------------------------

/** Three bundles: one even field at the left, torn away from each other to the right. */
export interface Torn {
  kind: 'torn';
  width: number;
  height: number;
  /** The height of each bundle's bright core at the left edge and at the right. */
  from: [number, number, number];
  to: [number, number, number];
  /** Lines above and below each core, and the room between them at either edge. */
  beside: number;
  gap: [number, number];
  /** Where the tearing starts, and how softly. */
  start: number;
  soft: number;
  step: number;
  /** Short lights that race along the lines: bundle, line, where from and to. */
  lights: [bundle: number, line: number, from: number, to: number][];
}

/** The height of line `line` of bundle `bundle` at `x`. `tear` 0 is one even field, 1 is torn. */
export function tornY(f: Torn, bundle: number, line: number, x: number, tear: number) {
  const bend = (at: number) => f.soft * Math.log1p(Math.exp((at - f.start) / f.soft));
  const t = (bend(x) / bend(f.width)) * tear;
  return (
    f.from[bundle] +
    (f.to[bundle] - f.from[bundle]) * t +
    line * (f.gap[0] + (f.gap[1] - f.gap[0]) * t)
  );
}

export function tornLine(f: Torn, bundle: number, line: number, tear: number) {
  const points: Point[] = [];
  for (let x = -BEYOND; x <= f.width + BEYOND; x += x < 0 || x >= f.width ? 100 : f.step) {
    points.push([x, tornY(f, bundle, line, x, tear)]);
  }
  return draw(points);
}

/** Every line of the field, by bundle and by place in it. */
export function tornLines(f: Torn) {
  const lines = [];
  for (let bundle = 0; bundle < 3; bundle++) {
    for (let line = -f.beside; line <= f.beside; line++) {
      lines.push({ bundle, line, core: line === 0, opacity: line % 2 ? SHADE[0] : SHADE[1] });
    }
  }
  return lines;
}

// Still, and around the whole -------------------------------------------------------------------

/** Even, level lines that part around a sphere. */
export interface Flow {
  kind: 'flow';
  width: number;
  height: number;
  /** The sphere's centre, and the radius the lines keep clear of it. */
  x: number;
  y: number;
  radius: number;
  /** How many lines above and below, and the room between them. */
  above: number;
  below: number;
  gap: number;
  /** The outermost line rises no higher over the sphere than this. */
  within?: number;
  step: number;
  /** The brightness of the innermost lines and of the outermost. Left out: shaded as in the film. */
  fade?: [number, number];
  /** Lights that drift along the lines, by turns over the sphere and beneath it. */
  drift?: Drift;
}

/** The lines lie still; the light moves. Each swell of light runs on the lines closest to the sphere,
 *  one over it, the next beneath it, so they never pass it together. */
export interface Drift {
  /** Where they begin, if not a little before the picture: words stand there. */
  from?: number;
  /** How many swells are on their way at once, an even number, and how many lines each one lights. */
  swells: number;
  deep: number;
}

/** The height over the sphere's centre, at `x` from it, of a line that lies at `level` far away. */
function around(level: number, x: number, radius: number) {
  let low = Math.max(level, Math.sqrt(Math.max(0, radius * radius - x * x)));
  let high = level + radius + 1;
  for (let i = 0; i < 40; i++) {
    const y = (low + high) / 2;
    if (y * (1 - (radius * radius) / (x * x + y * y)) < level) low = y;
    else high = y;
  }
  return high;
}

export function flowPoints(f: Flow): { points: Point[]; opacity: number }[] {
  const xs: number[] = [];
  for (let x = -BEYOND; x < f.width + BEYOND; ) {
    xs.push(x);
    const near = Math.abs(x - f.x) < f.radius * 1.7;
    x += near ? f.step / 2 : x < -f.step || x >= f.width ? f.step * 4 : f.step;
  }
  xs.push(f.width + BEYOND);

  const side = (sign: 1 | -1, count: number) => {
    const levels = Array.from({ length: count }, (_, i) => f.gap * (i + 0.5));
    const rows = levels.map((level) => xs.map((x) => around(level, x - f.x, f.radius)));
    if (f.within) {
      // Press the field together over the sphere, so it stays inside its picture.
      const last = levels[count - 1];
      const rise = (f.within - last) / (around(last, 0, f.radius) - last);
      xs.forEach((_, k) => {
        const inner = rows[0][k];
        const outer = rows[count - 1][k];
        const pressed = (last + (outer - last) * rise - inner) / (outer - inner);
        rows.forEach((row) => (row[k] = inner + (row[k] - inner) * pressed));
      });
    }
    return rows.map((row, i) => ({
      points: row.map((y, k): Point => [xs[k], f.y + sign * y]),
      opacity: f.fade
        ? f.fade[0] + (f.fade[1] - f.fade[0]) * (i / (count - 1))
        : SHADE[i % 2] * Math.min(1, (count - i) / 4),
    }));
  };

  return [...side(-1, f.above).reverse(), ...side(1, f.below)];
}

/** How long a line is up to `x`. */
function along(points: Point[], x: number) {
  let long = 0;
  for (let i = 1; i < points.length && points[i - 1][0] < x; i++) {
    const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]];
    long += Math.hypot(x1 - x0, y1 - y0) * Math.min(1, (x - x0) / (x1 - x0));
  }
  return long;
}

/** Every light: its line, where on it the light begins and ends, how far along it is at the start,
 *  and how bright it is. The closer to the sphere, the brighter, and a little further ahead. */
export function drifts(f: Flow) {
  const { from, swells, deep } = f.drift ?? { swells: 0, deep: 0 };
  const rows = flowPoints(f);
  const beyond = f.width > 1000 ? 400 : 60;
  return Array.from({ length: swells * deep }, (_, i) => {
    const swell = Math.floor(i / deep);
    const out = i % deep;
    const beneath = swell % 2 === 1;
    const line = beneath ? f.above + out : f.above - 1 - out;
    const { points } = rows[line];
    return {
      line,
      start: along(points, from ?? -beyond),
      end: along(points, f.width + beyond),
      lead: (swell + (beneath ? 0.42 : 0.5)) / swells - out * 0.02,
      bright: 1 - (0.7 * out) / deep,
    };
  });
}

export function flowLines(f: Flow): Line[] {
  return flowPoints(f).map(({ points, opacity }) => ({ d: draw(points), opacity }));
}

/** The last of the noise in line `i` at `x`, before the field comes to rest. */
export function unrest(f: Flow, i: number, x: number) {
  const scale = f.width / 1440;
  return 15 * scale * Math.sin(x / (150 * scale) + i * 0.42) * Math.sin(x / (410 * scale) + 1 + i * 0.2);
}
