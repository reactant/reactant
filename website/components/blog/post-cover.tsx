import './post-cover.css';

/*
 * A cover drawn from the logo: flat-top hexagons with three spokes tile the
 * plane as isometric cubes. A cluster of them, picked from the post's URL,
 * is filled in, so every post gets its own arrangement of modules.
 */

type Point = readonly [number, number];

const width = 640;
const height = 360;
const radius = 40;
const rowStep = Math.sqrt(3) * radius;
// Puts the centre of column 6, row 2 in the middle of the cover.
const originX = width / 2 - 6 * 1.5 * radius;
const originY = height / 2 - 2 * rowStep;

const round = (value: number) => Math.round(value * 10) / 10;

/** Odd columns sit half a row lower. */
function centre(col: number, row: number): Point {
  return [
    originX + col * 1.5 * radius,
    originY + row * rowStep + (col & 1 ? rowStep / 2 : 0),
  ];
}

/** Corner k of a hexagon, counter-clockwise from the right. */
function corner([x, y]: Point, k: number): Point {
  const angle = (Math.PI / 3) * k;
  return [x + radius * Math.cos(angle), y - radius * Math.sin(angle)];
}

/*
 * The spokes and edges line up into three families of dashed lines, at 0,
 * 120 and 240 degrees: a dash of 2R starts at every centre, then a gap of R.
 * Each line starts and ends on a centre, so the dashes stay in phase.
 */
function latticePath() {
  const span = 8 * 3 * radius;
  const reach = Math.hypot(width, height) / 2;
  const lines = new Map<string, string>();
  for (const k of [0, 2, 4]) {
    const [dx, dy] = corner([0, 0], k).map((v) => v / radius);
    const middle = (width / 2) * dy - (height / 2) * dx;
    for (let col = -4; col <= 15; col++) {
      for (let row = -4; row <= 8; row++) {
        const [x, y] = centre(col, row);
        const offset = x * dy - y * dx;
        const key = `${k}:${round(offset)}`;
        if (lines.has(key) || Math.abs(offset - middle) > reach) continue;
        lines.set(
          key,
          `M${round(x - dx * span)} ${round(y - dy * span)}L${round(x + dx * span)} ${round(y + dy * span)}`
        );
      }
    }
  }
  return [...lines.values()].join('');
}

const lattice = latticePath();

function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) {
    value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  }
  return value >>> 0;
}

/** mulberry32 */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function neighbours(col: number, row: number): Point[] {
  const shift = col & 1;
  return [
    [col, row - 1],
    [col, row + 1],
    [col - 1, row - 1 + shift],
    [col - 1, row + shift],
    [col + 1, row - 1 + shift],
    [col + 1, row + shift],
  ];
}

// Cells near the middle, so wide crops keep the whole cluster.
const candidates = new Set<string>();
for (let col = 0; col <= 12; col++) {
  for (let row = -1; row <= 5; row++) {
    const [x, y] = centre(col, row);
    if (Math.abs(x - width / 2) <= 200 && Math.abs(y - height / 2) <= 70) {
      candidates.add(`${col},${row}`);
    }
  }
}

function cluster(seed: number) {
  const next = random(seed);
  const pool = [...candidates];
  const size = 4 + Math.floor(next() * 3);
  const picked = [pool[Math.floor(next() * pool.length)]];
  for (let tries = 0; picked.length < size && tries < 200; tries++) {
    const [col, row] = picked[Math.floor(next() * picked.length)]
      .split(',')
      .map(Number);
    const options = neighbours(col, row).map(([c, r]) => `${c},${r}`);
    const cell = options[Math.floor(next() * options.length)];
    if (candidates.has(cell) && !picked.includes(cell)) picked.push(cell);
  }
  return picked.map((cell) => {
    const [col, row] = cell.split(',').map(Number);
    return centre(col, row);
  });
}

// Lit from the upper right, like the cube in the call to action.
const faces = [
  { corners: [0, 1, 2], opacity: 0.72 },
  { corners: [2, 3, 4], opacity: 0.44 },
  { corners: [4, 5, 0], opacity: 0.24 },
];

const points = (list: Point[]) =>
  list.map(([x, y]) => `${round(x)},${round(y)}`).join(' ');

export function PostCover({
  seed,
  className,
}: {
  seed: string;
  className?: string;
}) {
  const key = hash(seed);
  const id = `cover-${key.toString(36)}`;
  const cubes = cluster(key);
  const xs = cubes.map(([x]) => x);
  const left = Math.min(...xs) - radius;
  const right = Math.max(...xs) + radius;
  const middle: Point = [
    (left + right) / 2,
    cubes.reduce((sum, [, y]) => sum + y, 0) / cubes.length,
  ];
  const atoms = new Map<string, Point>();
  for (const cube of cubes) {
    for (const point of [
      cube,
      ...[0, 1, 2, 3, 4, 5].map((k) => corner(cube, k)),
    ]) {
      atoms.set(`${round(point[0])},${round(point[1])}`, point);
    }
  }

  return (
    <div className={`post-cover ${className ?? ''}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id={`${id}-face`}
            gradientUnits="userSpaceOnUse"
            x1={round(left)}
            y1="0"
            x2={round(right)}
            y2="0"
          >
            <stop offset="0" stopColor="#3fa9f5" />
            <stop offset="1" stopColor="#8b7cf8" />
          </linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#3fa9f5" stopOpacity="0.42" />
            <stop offset="1" stopColor="#8b7cf8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-atom`} cx="0.35" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.3" stopColor="#8ad8ff" />
            <stop offset="0.6" stopColor="#3fa9f5" />
            <stop offset="1" stopColor="#6a5cf0" />
          </radialGradient>
        </defs>
        <path
          className="post-cover-lattice"
          d={lattice}
          strokeDasharray={`${2 * radius} ${radius}`}
        />
        <circle
          cx={round(middle[0])}
          cy={round(middle[1])}
          r={190}
          fill={`url(#${id}-glow)`}
        />
        <g className="post-cover-cluster">
          {cubes.map((cube) =>
            faces.map(({ corners, opacity }) => (
              <polygon
                className="post-cover-face"
                key={`${cube.join()}-${corners[1]}`}
                points={points([cube, ...corners.map((k) => corner(cube, k))])}
                fill={`url(#${id}-face)`}
                fillOpacity={opacity}
              />
            ))
          )}
          {[...atoms].map(([key, [x, y]]) => (
            <g key={key}>
              <circle
                className="post-cover-halo"
                cx={round(x)}
                cy={round(y)}
                r="10"
              />
              <circle
                cx={round(x)}
                cy={round(y)}
                r="4.6"
                fill={`url(#${id}-atom)`}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
