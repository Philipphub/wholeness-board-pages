// Moves the line fields with the scroll. Fields marked with data-field start out as the build drew
// them, finished; here they follow the page: the torn field from whole to torn, the still one from
// the last of the noise to rest, the storm from calm to its height. The lights on the lines
// (data-lights) run by themselves, in CSS, while someone can see them. Nothing moves for people who
// ask their device for less motion.
import { clamp, draw, flowPoints, tornLine, tornY, unrest, type Flow, type Torn } from '../lines';
import { gustLine, gusts, type Eye } from '../lines-loud';

interface Moving {
  field: HTMLElement;
  /** How far the scroll has carried the scene, 0 to 1, and how far the drawing has followed. */
  goal: () => number;
  now: number;
  show: (progress: number) => void;
}

/** A drifting light has no hard ends. It is made of dashes with the same middle: how long each is,
 *  as a share of the light, and how bright. The glow around it is wider and fainter. */
const LIGHT = [[1, 0.07], [0.84, 0.13], [0.68, 0.19], [0.51, 0.25], [0.34, 0.3], [0.17, 0.3]];
const GLOW = [[0.8, 0.035], [0.45, 0.05]];

const smooth = (t: number) => t * t * (3 - 2 * t);

/** 0 when the scene's top comes into view at `enter`, 1 when its middle reaches `rest`. */
function scrolled(scene: HTMLElement, enter: number, rest: number) {
  const { top, height } = scene.getBoundingClientRect();
  const from = innerHeight * enter;
  const to = innerHeight * rest - height / 2;
  return smooth(clamp((from - top) / Math.max(1, from - to)));
}

function tearing(scene: HTMLElement, field: HTMLElement, f: Torn): Moving {
  const lines = [...field.querySelectorAll<SVGPathElement>('path')].map((path) => {
    const [bundle, line] = path.dataset.line!.split(' ').map(Number);
    return { path, bundle, line };
  });
  const stones = [...scene.querySelectorAll<HTMLElement>('[data-on]')].map((stone) => {
    const [bundle, x] = stone.dataset.on!.split(' ').map(Number);
    return { stone, bundle, x };
  });
  return {
    field,
    goal: () => scrolled(scene, 0.8, 0.52),
    now: -1,
    show(tear) {
      const drawn = new Map<string, string>();
      for (const { path, bundle, line } of lines) {
        const key = `${bundle} ${line}`;
        if (!drawn.has(key)) drawn.set(key, tornLine(f, bundle, line, tear));
        path.setAttribute('d', drawn.get(key)!);
      }
      // Each stone rides on the core of its bundle.
      const scale = Math.min(field.clientWidth, field.querySelector('svg')!.clientWidth) / f.width;
      for (const { stone, bundle, x } of stones) {
        const lift = (tornY(f, bundle, 0, x, tear) - tornY(f, bundle, 0, x, 1)) * scale;
        stone.style.translate = `0 ${lift.toFixed(1)}px`;
      }
      scene.style.setProperty('--tear', tear.toFixed(3));
    },
  };
}

function settling(scene: HTMLElement, field: HTMLElement, f: Flow): Moving {
  const paths = [...field.querySelectorAll('path')];
  const rows = flowPoints(f).map(({ points }) => points);
  // The lines closest to the sphere hold still, so none of them runs into it.
  const free = rows.map((row) =>
    row.map(([x, y]) => clamp(Math.hypot(x - f.x, y - f.y) / f.radius - 1.25)),
  );
  return {
    field,
    goal: () => scrolled(scene, 1, 0.55),
    now: -1,
    show(rest) {
      rows.forEach((row, i) => {
        const noise = 1 - rest;
        paths[i].setAttribute(
          'd',
          draw(row.map(([x, y], k) => [x, y + unrest(f, i, x) * free[i][k] * noise])),
        );
      });
    },
  };
}

function raging(scene: HTMLElement, field: HTMLElement, f: Eye): Moving {
  const paths = [...field.querySelectorAll('path')];
  const lines = gusts(f);
  return {
    field,
    // Most of the ring is in view before the storm gets loud.
    goal: () => scrolled(scene, 0.62, 0.42),
    now: -1,
    show(rage) {
      lines.forEach((line, i) => {
        paths[i].setAttribute('d', gustLine(line, f.scale, rage));
        // The pieces that race ahead are not there before the storm is.
        if (line.bold) paths[i].setAttribute('opacity', (line.opacity * rage).toFixed(3));
      });
    },
  };
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const moving: Moving[] = [];

  for (const field of document.querySelectorAll<HTMLElement>('[data-field]')) {
    const f: Torn | Flow | Eye = JSON.parse(field.dataset.field!);
    const scene = field.closest<HTMLElement>('[data-scene]')!;
    moving.push(
      f.kind === 'torn'
        ? tearing(scene, field, f)
        : f.kind === 'storm'
          ? raging(scene, field, f)
          : settling(scene, field, f),
    );
  }

  for (const light of document.querySelectorAll<SVGPathElement>('.drift path')) {
    const line = light.closest('.field')!.querySelectorAll('svg:first-child path')[Number(light.dataset.on)];
    light.setAttribute('d', line.getAttribute('d')!);
    const layers = [...GLOW, ...LIGHT].map(([share, strong], i) => {
      const layer = light.cloneNode() as SVGPathElement;
      layer.classList.toggle('glow', i < GLOW.length);
      layer.style.setProperty('--share', String(share));
      layer.style.setProperty('--strong', String(strong));
      return layer;
    });
    light.replaceWith(...layers);
  }

  // The lights run only while someone can see them.
  const lit = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      target.toggleAttribute('data-live', isIntersecting);
    }
  });
  for (const field of document.querySelectorAll('[data-lights]')) lit.observe(field);

  let waiting = false;
  const frame = () => {
    waiting = false;
    for (const m of moving) {
      // The drawing for the other screen size is hidden.
      if (!m.field.offsetWidth) continue;
      const goal = m.goal();
      if (Math.abs(goal - m.now) < 0.0005) continue;
      // Follow softly, so a mouse wheel's steps don't show. The first time, be there at once.
      m.now = m.now < 0 || Math.abs(goal - m.now) < 0.002 ? goal : m.now + (goal - m.now) * 0.16;
      m.show(m.now);
      if (m.now !== goal) next();
    }
  };
  const next = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(frame);
  };

  addEventListener('scroll', next, { passive: true });
  addEventListener('resize', () => {
    for (const m of moving) m.now = -1;
    next();
  });
  next();
}
