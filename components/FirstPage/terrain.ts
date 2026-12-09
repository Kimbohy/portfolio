// Coordinates span the width of the hero, with depth running from horizon to foreground.
function peak(offset: number, width: number) {
  return Math.exp(-((offset / width) ** 2));
}

function elevation(x: number, d: number, distant: boolean) {
  if (distant) {
    const ridge =
      0.26 * peak(x - 0.23 + d * 0.1, 0.16) +
      0.13 * peak(x - 0.34, 0.09) +
      0.28 * peak(x - 0.76 - d * 0.12, 0.16);
    const folds =
      0.84 +
      0.14 * Math.sin(27 * x + 4 * d) +
      0.09 * Math.sin(55 * x - 3 * d) +
      0.035 * Math.sin(119 * x + d);
    return 0.51 + 0.22 * d - ridge * folds;
  }

  const left = peak(
    x - 0.12 + 0.25 * d - 0.045 * Math.sin(6 * d),
    0.18 + 0.19 * d,
  );
  const right = peak(
    x - 0.87 - 0.22 * d + 0.08 * Math.sin(5 * d),
    0.18 + 0.16 * d,
  );
  const folds =
    0.085 * Math.sin(x * 17 + d * 8) +
    0.048 * Math.sin(x * 32 - d * 5) +
    0.021 * Math.cos(x * 65 + d * 9);
  const banks =
    left * (0.29 + 0.15 * Math.sin(d * 6 + 0.35) + folds) +
    right * (0.31 + 0.13 * Math.sin(d * 8 - 0.6) - folds);
  const floor =
    0.018 * Math.sin(x * 19 + d * 9) + 0.012 * Math.sin(x * 9 - d * 8);
  return 0.57 + 0.99 * d ** 1.65 - banks + floor * (0.2 + d);
}

export function anomalyPosition() {
  const x = (Math.random() < 0.5 ? 0.04 : 0.72) + Math.random() * 0.23;
  return { x, y: elevation(x, 0.3 + Math.random() * 0.44, false) };
}

interface TerrainOptions {
  width: number;
  height: number;
  scale: number;
  compact: boolean;
  distant: boolean;
  colors: readonly string[];
}

interface Particle {
  x: number;
  y: number;
  size: number;
  waveSin: number;
  waveCos: number;
  rippleArrival: number;
}

export const RIPPLE_DURATION = 1.8; // seconds of visible animation
const RIPPLE_SETTLE = 0.42;

// Build the terrain and each dot's wave timing only when the canvas resizes.
export function createTerrainRenderer(
  canvas: HTMLCanvasElement,
  options: TerrainOptions,
) {
  const { width, height, scale, compact, distant, colors } = options;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * (distant ? 0.76 : 1) * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const opacityLevels = 32;
  const batches = Array.from(
    { length: colors.length * opacityLevels },
    (): Particle[] => [],
  );
  ctx.scale(scale, scale);

  // Both layers share a ripple origin on the valley floor. Foreshorten the ring in Y.
  const originX = 0.51;
  const originY = 0.55;
  const rippleHeight = height * 1.7;
  const secondsPerPixel =
    (RIPPLE_DURATION - RIPPLE_SETTLE) /
    Math.hypot(width * originX, rippleHeight * originY);
  const crestHeight = distant ? 2 : 4;

  let seed = distant ? 173 : 509;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const columns = Math.min(
    compact ? 100 : 200,
    Math.ceil(width / (compact ? 4.2 : 4.8)),
  );
  const maxRows = compact ? 42 : 68;
  const rows = Math.max(
    1,
    Math.ceil(Math.min(height / 6, maxRows) * (distant ? 0.5 : 1)),
  );
  const skyline = new Float32Array(columns + 1).fill(Infinity);
  for (let row = rows; row >= 0; row--) {
    const depth = row / rows;
    const stagger = 0.35 * Math.sin(row * 0.7);
    for (let col = 0; col <= columns; col++) {
      // Small offsets keep the contour lines legible without a rigid rectangular grid.
      const u = (col + stagger + (random() - 0.5) * 0.55) / columns;
      const x =
        u + depth * (0.16 * (u - 0.5) + 0.033 * Math.sin(9 * u + depth * 5));
      if (x < 0 || x > 1) continue;
      const sample = Math.round(x * columns);
      const z = Math.max(0, depth + ((random() - 0.5) * 0.22) / rows);
      const y = elevation(x, z, distant);
      if (y > skyline[sample] + 0.002) continue;
      skyline[sample] = Math.min(y, skyline[sample]);
      if (y < 0 || y > 1 || random() < 0.06 + 0.16 * depth) continue;

      const slope = (elevation(x + 0.002, z, distant) - y) / 0.002;
      const light = Math.max(
        0,
        Math.min(1, 0.42 + slope * 0.24 + (random() - 0.5) * 0.42),
      );
      const ink = Math.min(
        colors.length - 1,
        Math.floor(light * colors.length),
      );
      // Distant dust dissolves into the ground plane at the vanishing point.
      const haze = Math.min(1, Math.abs(x - 0.51) * 2.8 + depth * 0.9);
      const alpha =
        (distant ? 0.43 : 0.66) *
        (0.45 + light * 0.55) *
        (0.35 + haze * 0.65) *
        (0.7 + random() * 0.3);
      const radius =
        (distant ? 0.48 : 0.57 + depth * 0.4) * (0.7 + random() * 0.65);
      const size = radius * 1.8;
      const phase =
        10 * x + 6 * z + Math.sin(x * 9 - z * 4) + (random() - 0.5) * 0.65;
      const amplitude =
        (distant ? 1.4 + 1.4 * z : 2.8 + 5 * z) * (0.8 + random() * 0.4);
      batches[ink * opacityLevels + Math.floor(alpha * opacityLevels)].push({
        x: x * width - size / 2,
        y: y * height - size / 2,
        size,
        waveSin: amplitude * Math.sin(phase),
        waveCos: amplitude * Math.cos(phase),
        rippleArrival:
          secondsPerPixel *
          Math.hypot((x - originX) * width, (y - originY) * rippleHeight),
      });
    }
  }

  // Changing a canvas fill style can involve reparsing its CSS color. Group the
  // nonempty shades once so each color is set just once per layer and frame.
  const inks = colors
    .map((color, index) => ({
      color,
      shades: batches
        .slice(index * opacityLevels, (index + 1) * opacityLevels)
        .map((dots, level) => ({ dots, alpha: (level + 0.5) / opacityLevels }))
        .filter(({ dots }) => dots.length > 0),
    }))
    .filter(({ shades }) => shades.length > 0);

  return function draw(seconds: number) {
    const revealing = seconds < RIPPLE_DURATION;
    const angle = seconds * (distant ? 0.5 : 0.75);
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    ctx.clearRect(0, 0, width, canvas.height / scale);
    for (const ink of inks) {
      ctx.fillStyle = ink.color;
      for (const { dots, alpha } of ink.shades) {
        ctx.globalAlpha = alpha;
        for (let j = 0; j < dots.length; j++) {
          const dot = dots[j];
          let x = dot.x;
          let y = dot.y;
          let size = dot.size;
          if (revealing) {
            const t = (seconds - dot.rippleArrival) / RIPPLE_SETTLE;
            if (t <= 0) continue;
            if (t < 1) {
              // Grow around the dot's center and lift it briefly as the crest passes.
              size *= t * t * (3 - 2 * t);
              const inset = (dot.size - size) / 2;
              x += inset;
              y += inset - crestHeight * 4 * t * (1 - t);
            }
          }
          // Expand sin(time + phase) so the frame only needs two trig calls per layer.
          const rise = dot.waveSin * cos + dot.waveCos * sin;
          const sway = dot.waveCos * cos - dot.waveSin * sin;
          ctx.fillRect(x + 0.23 * sway, y + rise, size, size);
        }
      }
    }
  };
}
