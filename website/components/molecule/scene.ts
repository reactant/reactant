/**
 * A small WebGL renderer for the hero molecule: the Reactant logo is an
 * isometric cube, so the scene is a cube of glass atoms joined by glowing
 * bonds. It starts in the exact pose of the logo, sways to show its depth, and
 * sends "reactions" along the bonds the way state reaches dependent modules.
 *
 * The renderer has no dependencies. Everything is transparent and drawn back
 * to front, so it needs no depth buffer. In the dark theme glows use additive
 * blending (premultiplied color with zero alpha); in the light theme every
 * pass uses ordinary premultiplied "over" blending.
 */

type Vec3 = [number, number, number];
type Quat = [number, number, number, number];

export interface MoleculeOptions {
  /** Called after the first frame is drawn. */
  onReady?: () => void;
  /** Called when WebGL is lost, so the caller can show its fallback. */
  onFail?: () => void;
}

export interface MoleculeScene {
  dispose(): void;
}

const ATOM_RADIUS = 0.27;
const CORE_RADIUS = 0.1;
const BOND_RADIUS = 0.076;
const FILAMENT_RADIUS = 0.02;
/** Circumradius of the hexagon the cube projects to in the logo pose. */
const HEX_RADIUS = Math.sqrt(8 / 3);
/** Share of the canvas half-size the hexagon fills. */
const HEX_FILL = 0.47;
const FOV = (26 * Math.PI) / 180;
const PULSE_SECONDS = 0.62;
const MAX_PULSES = 48;

// ---------------------------------------------------------------------------
// Math

const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const normalize = (a: Vec3): Vec3 => {
  const length = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / length, a[1] / length, a[2] / length];
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
const smoothstep = (a: number, b: number, value: number) => {
  const t = clamp((value - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const IDENTITY: Quat = [0, 0, 0, 1];

function axisAngle(axis: Vec3, angle: number): Quat {
  const [x, y, z] = normalize(axis);
  const s = Math.sin(angle / 2);
  return [x * s, y * s, z * s, Math.cos(angle / 2)];
}

/** Rotation by `b`, then by `a`. */
function multiply(a: Quat, b: Quat): Quat {
  const [ax, ay, az, aw] = a;
  const [bx, by, bz, bw] = b;
  return [
    aw * bx + ax * bw + ay * bz - az * by,
    aw * by - ax * bz + ay * bw + az * bx,
    aw * bz + ax * by - ay * bx + az * bw,
    aw * bw - ax * bx - ay * by - az * bz,
  ];
}

function rotate(q: Quat, v: Vec3): Vec3 {
  const axis: Vec3 = [q[0], q[1], q[2]];
  const t = cross(axis, v).map((value) => value * 2) as Vec3;
  const u = cross(axis, t);
  return [
    v[0] + q[3] * t[0] + u[0],
    v[1] + q[3] * t[1] + u[1],
    v[2] + q[3] * t[2] + u[2],
  ];
}

function fromUnitVectors(from: Vec3, to: Vec3): Quat {
  const r = dot(from, to) + 1;
  if (r < 1e-6) return [1, 0, 0, 0];
  const [x, y, z] = cross(from, to);
  const length = Math.hypot(x, y, z, r);
  return [x / length, y / length, z / length, r / length];
}

/** Normalized linear interpolation along the shorter arc. */
function nlerp(a: Quat, b: Quat, t: number): Quat {
  const sign = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0;
  const q = a.map((value, i) => lerp(value, sign ? -b[i] : b[i], t)) as Quat;
  const length = Math.hypot(...q) || 1;
  return q.map((value) => value / length) as Quat;
}

function rotationMatrix(q: Quat, out: Float32Array) {
  const [x, y, z, w] = q;
  out[0] = 1 - 2 * (y * y + z * z);
  out[1] = 2 * (x * y + z * w);
  out[2] = 2 * (x * z - y * w);
  out[3] = 2 * (x * y - z * w);
  out[4] = 1 - 2 * (x * x + z * z);
  out[5] = 2 * (y * z + x * w);
  out[6] = 2 * (x * z + y * w);
  out[7] = 2 * (y * z - x * w);
  out[8] = 1 - 2 * (x * x + y * y);
  return out;
}

function modelMatrix(
  rotation: Float32Array,
  position: Vec3,
  scale: Vec3,
  out: Float32Array
) {
  for (let column = 0; column < 3; column++) {
    for (let row = 0; row < 3; row++) {
      out[column * 4 + row] = rotation[column * 3 + row] * scale[column];
    }
    out[column * 4 + 3] = 0;
  }
  out[12] = position[0];
  out[13] = position[1];
  out[14] = position[2];
  out[15] = 1;
  return out;
}

function perspective(aspect: number, out: Float32Array) {
  const f = 1 / Math.tan(FOV / 2);
  const near = 0.1;
  const far = 100;
  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) / (near - far);
  out[11] = -1;
  out[14] = (2 * far * near) / (near - far);
  return out;
}

// ---------------------------------------------------------------------------
// Molecule

/** Cube corners: bit 0 is x, bit 1 is y, bit 2 is z. */
const ATOMS: Vec3[] = Array.from({ length: 8 }, (_, i) => [
  i & 1 ? 1 : -1,
  i & 2 ? 1 : -1,
  i & 4 ? 1 : -1,
]);

/** Corners that differ in one coordinate share a bond. */
const BONDS = ATOMS.flatMap((_, a) =>
  [1, 2, 4]
    .map((bit) => ({ a, b: a | bit, axis: Math.log2(bit) }))
    .filter(({ a: from, b }) => b !== from)
);

const NEIGHBORS = ATOMS.map((_, i) => [i ^ 1, i ^ 2, i ^ 4]);

const bondIndex = (a: number, b: number) =>
  BONDS.findIndex(
    (bond) => (bond.a === a && bond.b === b) || (bond.a === b && bond.b === a)
  );

/** Turns a cylinder built along +Y to lie along x, y, or z. */
const BOND_AXES: Quat[] = [
  axisAngle([0, 0, 1], -Math.PI / 2),
  IDENTITY,
  axisAngle([1, 0, 0], Math.PI / 2),
];

/**
 * The logo pose: the cube's diagonal (1, 1, 1) faces the viewer, so corner 7
 * sits in the middle of the hexagon. The roll turns the spoke toward corner 6
 * to point right, like the spokes in the logo.
 */
const LOGO_POSE = (() => {
  const align = fromUnitVectors(normalize([1, 1, 1]), [0, 0, 1]);
  const spoke = rotate(align, [-1, 0, 0]);
  const roll = axisAngle([0, 0, 1], -Math.atan2(spoke[1], spoke[0]));
  return multiply(roll, align);
})();

// ---------------------------------------------------------------------------
// Geometry

interface Mesh {
  position: WebGLBuffer;
  normal: WebGLBuffer;
  index: WebGLBuffer;
  count: number;
}

function sphereGeometry(rings: number, segments: number) {
  const positions: number[] = [];
  const indices: number[] = [];
  for (let ring = 0; ring <= rings; ring++) {
    const theta = (ring / rings) * Math.PI;
    for (let segment = 0; segment <= segments; segment++) {
      const phi = (segment / segments) * Math.PI * 2;
      positions.push(
        Math.sin(theta) * Math.cos(phi),
        Math.cos(theta),
        Math.sin(theta) * Math.sin(phi)
      );
    }
  }
  // Counter-clockwise when seen from outside, so back-face culling works.
  for (let ring = 0; ring < rings; ring++) {
    for (let segment = 0; segment < segments; segment++) {
      const a = ring * (segments + 1) + segment;
      const b = a + segments + 1;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  return { positions, normals: positions, indices };
}

/** An open tube of radius 1 from y = -0.5 to y = 0.5. */
function tubeGeometry(segments: number) {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  for (let segment = 0; segment <= segments; segment++) {
    const phi = (segment / segments) * Math.PI * 2;
    const x = Math.cos(phi);
    const z = Math.sin(phi);
    positions.push(x, -0.5, z, x, 0.5, z);
    normals.push(x, 0, z, x, 0, z);
  }
  for (let segment = 0; segment < segments; segment++) {
    const a = segment * 2;
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  return { positions, normals, indices };
}

// ---------------------------------------------------------------------------
// Shaders

const MESH_VERTEX = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uModel;
uniform mat3 uRotation;
uniform mat4 uProjection;
uniform float uDistance;
varying vec3 vNormal;
varying vec3 vView;
varying float vAxis;
void main() {
  vec4 position = uModel * vec4(aPosition, 1.0);
  position.z -= uDistance;
  vView = position.xyz;
  vNormal = uRotation * aNormal;
  vAxis = aPosition.y + 0.5;
  gl_Position = uProjection * position;
}`;

const GLASS_FRAGMENT = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vView;
uniform vec3 uTint;
uniform vec3 uEdge;
uniform float uOpacity;
uniform float uFlash;
uniform float uSide;
uniform float uDark;

vec3 studio(vec3 r) {
  float key = max(dot(r, normalize(vec3(-0.55, 0.7, 0.45))), 0.0);
  float fill = max(dot(r, normalize(vec3(0.85, 0.05, 0.55))), 0.0);
  float kick = max(dot(r, normalize(vec3(-0.25, -0.85, 0.45))), 0.0);
  return vec3(1.0) * (pow(key, 48.0) * 2.6 + pow(key, 6.0) * 0.16)
    + vec3(0.30, 0.70, 1.0) * pow(fill, 8.0) * 0.9
    + vec3(0.60, 0.50, 1.0) * pow(kick, 5.0) * 0.75;
}

void main() {
  vec3 n = normalize(vNormal) * uSide;
  vec3 v = normalize(-vView);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = pow(1.0 - facing, 3.0);
  vec3 r = reflect(-v, n);
  vec3 light = studio(r);
  vec3 iridescence = mix(
    vec3(0.42, 0.86, 1.0),
    vec3(0.68, 0.54, 1.0),
    clamp(0.5 + 0.5 * (r.y - n.x * 0.6), 0.0, 1.0)
  );
  float front = step(0.0, uSide);
  float alpha;
  vec3 color;
  if (uDark > 0.5) {
    alpha = (0.1 + 0.55 * fresnel) * mix(0.5, 1.0, front);
    color = uTint * alpha
      + iridescence * fresnel * 0.9
      + light * mix(0.3, 1.0, front)
      + uEdge * uFlash * 0.4;
  } else {
    alpha = (0.14 + 0.72 * fresnel) * mix(0.5, 1.0, front);
    color = mix(uTint, uEdge, fresnel) * alpha
      + light * 0.5 * front
      + uEdge * uFlash * 0.2 * alpha;
  }
  gl_FragColor = vec4(color, alpha) * uOpacity;
}`;

const GLOW_FRAGMENT = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vView;
varying float vAxis;
uniform vec3 uColor;
uniform float uIntensity;
uniform float uDark;
uniform vec4 uPulses;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(-vView);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  vec4 d = vec4(vAxis) - uPulses;
  vec4 pulse = exp(-d * d * 220.0);
  float boost = pulse.x + pulse.y + pulse.z + pulse.w;
  float glow = (0.35 + 1.25 * pow(facing, 1.2)) * (uIntensity + boost * 2.2);
  if (uDark > 0.5) {
    vec3 color = uColor * glow + vec3(1.0) * pow(facing, 8.0) * 0.5 * uIntensity;
    gl_FragColor = vec4(color, 0.0);
  } else {
    float alpha = clamp(glow * 0.5, 0.0, 0.92);
    gl_FragColor = vec4(uColor * alpha, alpha);
  }
}`;

const SPRITE_VERTEX = `
attribute vec2 aCorner;
uniform vec3 uCenter;
uniform float uSize;
uniform mat4 uProjection;
varying vec2 vUv;
void main() {
  vUv = aCorner;
  gl_Position = uProjection * vec4(uCenter + vec3(aCorner * uSize, 0.0), 1.0);
}`;

const SPRITE_FRAGMENT = `
precision mediump float;
varying vec2 vUv;
uniform vec3 uColor;
uniform float uIntensity;
uniform float uFalloff;
uniform float uDark;
void main() {
  float d2 = dot(vUv, vUv);
  float a = exp(-d2 * uFalloff) * (1.0 - smoothstep(0.75, 1.0, d2)) * uIntensity;
  gl_FragColor = uDark > 0.5 ? vec4(uColor * a, 0.0) : vec4(uColor * a, a);
}`;

const DUST_VERTEX = `
attribute vec3 aPosition;
attribute float aSeed;
uniform mat4 uProjection;
uniform mat3 uRotation;
uniform float uTime;
uniform float uDistance;
uniform float uPointScale;
varying float vAlpha;
void main() {
  float angle = uTime * (0.04 + aSeed * 0.07);
  float c = cos(angle);
  float s = sin(angle);
  vec3 p = vec3(c * aPosition.x - s * aPosition.z, aPosition.y, s * aPosition.x + c * aPosition.z);
  p = uRotation * p;
  p.z -= uDistance;
  gl_Position = uProjection * vec4(p, 1.0);
  gl_PointSize = (1.2 + aSeed * 2.4) * uPointScale / -p.z;
  float twinkle = 0.5 + 0.5 * sin(uTime * (0.7 + aSeed * 1.9) + aSeed * 40.0);
  float edge = 1.0 - smoothstep(0.7, 0.98, length(gl_Position.xy / gl_Position.w));
  float depth = clamp((p.z + uDistance + 3.5) / 7.0, 0.0, 1.0);
  vAlpha = (0.25 + 0.75 * twinkle) * edge * (0.35 + 0.65 * depth);
}`;

const DUST_FRAGMENT = `
precision mediump float;
varying float vAlpha;
uniform vec3 uColor;
uniform float uDark;
uniform float uOpacity;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r2 = dot(d, d) * 4.0;
  float a = exp(-r2 * 3.0) * (1.0 - smoothstep(0.6, 1.0, r2)) * vAlpha * uOpacity;
  gl_FragColor = uDark > 0.5 ? vec4(uColor * a, 0.0) : vec4(uColor * a, a) * 0.7;
}`;

type Uniforms = Record<string, WebGLUniformLocation | null>;

interface Program {
  program: WebGLProgram;
  uniforms: Uniforms;
  attributes: Record<string, number>;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertex: string,
  fragment: string,
  uniforms: string[],
  attributes: string[]
): Program {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Could not create a shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader error');
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'Program error');
  }
  return {
    program,
    uniforms: Object.fromEntries(
      uniforms.map((name) => [name, gl.getUniformLocation(program, name)])
    ),
    attributes: Object.fromEntries(
      attributes.map((name) => [name, gl.getAttribLocation(program, name)])
    ),
  };
}

// ---------------------------------------------------------------------------
// Scene

interface Pulse {
  bond: number;
  from: number;
  to: number;
  start: number;
  reaction: Set<number>;
}

const THEMES = {
  dark: {
    tint: [0.16, 0.42, 0.78] as Vec3,
    edge: [0.45, 0.78, 1.0] as Vec3,
    core: [0.25, 0.66, 0.96] as Vec3,
    halo: [0.2, 0.55, 1.0] as Vec3,
    pulse: [0.72, 0.9, 1.0] as Vec3,
    dust: [0.55, 0.78, 1.0] as Vec3,
    haloIntensity: 0.26,
    haloFlash: 0.45,
  },
  light: {
    tint: [0.62, 0.8, 0.98] as Vec3,
    edge: [0.05, 0.38, 0.78] as Vec3,
    core: [0.15, 0.56, 0.93] as Vec3,
    halo: [0.36, 0.66, 0.98] as Vec3,
    pulse: [0.1, 0.45, 0.92] as Vec3,
    dust: [0.2, 0.5, 0.9] as Vec3,
    haloIntensity: 0.22,
    haloFlash: 0.26,
  },
};

export function createMoleculeScene(
  canvas: HTMLCanvasElement,
  target: HTMLElement,
  { onReady, onFail }: MoleculeOptions = {}
): MoleculeScene | null {
  const attributes: WebGLContextAttributes = {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    depth: false,
    powerPreference: 'high-performance',
  };
  const gl =
    (canvas.getContext('webgl2', attributes) as WebGLRenderingContext | null) ??
    canvas.getContext('webgl', attributes);
  if (!gl || gl.isContextLost()) return null;

  let glass: Program;
  let glow: Program;
  let sprite: Program;
  let dust: Program;
  try {
    const meshUniforms = ['uModel', 'uRotation', 'uProjection', 'uDistance'];
    glass = createProgram(
      gl,
      MESH_VERTEX,
      GLASS_FRAGMENT,
      [
        ...meshUniforms,
        'uTint',
        'uEdge',
        'uOpacity',
        'uFlash',
        'uSide',
        'uDark',
      ],
      ['aPosition', 'aNormal']
    );
    glow = createProgram(
      gl,
      MESH_VERTEX,
      GLOW_FRAGMENT,
      [...meshUniforms, 'uColor', 'uIntensity', 'uDark', 'uPulses'],
      ['aPosition', 'aNormal']
    );
    sprite = createProgram(
      gl,
      SPRITE_VERTEX,
      SPRITE_FRAGMENT,
      [
        'uCenter',
        'uSize',
        'uProjection',
        'uColor',
        'uIntensity',
        'uFalloff',
        'uDark',
      ],
      ['aCorner']
    );
    dust = createProgram(
      gl,
      DUST_VERTEX,
      DUST_FRAGMENT,
      [
        'uProjection',
        'uRotation',
        'uTime',
        'uDistance',
        'uPointScale',
        'uColor',
        'uDark',
        'uOpacity',
      ],
      ['aPosition', 'aSeed']
    );
  } catch (error) {
    console.error('Could not start the hero scene', error);
    return null;
  }

  const buffers: WebGLBuffer[] = [];
  const buffer = (data: BufferSource, kind: GLenum = gl.ARRAY_BUFFER) => {
    const handle = gl.createBuffer();
    gl.bindBuffer(kind, handle);
    gl.bufferData(kind, data, gl.STATIC_DRAW);
    buffers.push(handle);
    return handle;
  };
  const mesh = (geometry: ReturnType<typeof sphereGeometry>): Mesh => ({
    position: buffer(new Float32Array(geometry.positions)),
    normal: buffer(new Float32Array(geometry.normals)),
    index: buffer(new Uint16Array(geometry.indices), gl.ELEMENT_ARRAY_BUFFER),
    count: geometry.indices.length,
  });
  const sphere = mesh(sphereGeometry(28, 40));
  const tube = mesh(tubeGeometry(28));
  const quad = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));

  const DUST_COUNT = 110;
  const dustData = new Float32Array(DUST_COUNT * 4);
  for (let i = 0; i < DUST_COUNT; i++) {
    // A thick shell around the molecule, flattened slightly like a disk.
    const radius = 1.9 + Math.random() * 1.3;
    const theta = Math.acos(2 * Math.random() - 1);
    const phi = Math.random() * Math.PI * 2;
    dustData.set(
      [
        radius * Math.sin(theta) * Math.cos(phi),
        radius * Math.cos(theta) * 0.7,
        radius * Math.sin(theta) * Math.sin(phi),
        Math.random(),
      ],
      i * 4
    );
  }
  const dustBuffer = buffer(dustData);

  // Scratch matrices reused every frame.
  const projection = new Float32Array(16);
  const model = new Float32Array(16);
  const rotation = new Float32Array(9);
  const identity = rotationMatrix(IDENTITY, new Float32Array(9));
  const sceneRotation = new Float32Array(9);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dark = document.documentElement.classList.contains('dark');
  let distance = 15;
  let pointScale = 1;
  let disposed = false;
  let visible = true;
  let frame = 0;
  let ready = false;
  let clock = 0;
  let last = performance.now();

  // Motion state.
  let sway = 0;
  const tilt = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let user: Quat = IDENTITY;
  const spin = { x: 0, y: 0 };
  let drag: {
    id: number;
    x: number;
    y: number;
    startX: number;
    startY: number;
    time: number;
    moved: boolean;
    /** Touch and reduced motion only detect taps. */
    rotates: boolean;
  } | null = null;
  let lastInteraction = -Infinity;
  let nextReaction = 1.4;
  const flash = new Float32Array(8);
  let pulses: Pulse[] = [];
  let pose: Quat = LOGO_POSE;
  const projected = ATOMS.map(() => ({ x: 0, y: 0, z: 0, r: 0 }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.clientWidth * dpr;
    let height = canvas.clientHeight * dpr;
    const budget = 3_200_000;
    if (width * height > budget) {
      const scale = Math.sqrt(budget / (width * height));
      width *= scale;
      height *= scale;
    }
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    gl!.viewport(0, 0, canvas.width, canvas.height);
    const aspect = canvas.width / canvas.height;
    perspective(aspect, projection);
    // Fit the hexagon to the shorter side of the canvas.
    const f = 1 / Math.tan(FOV / 2);
    distance = (HEX_RADIUS * f * Math.min(1, 1 / aspect)) / HEX_FILL;
    pointScale = canvas.height * 0.0065 * distance;
    if (!loopRunning()) render();
  }

  function fire(atom: number, reaction: Set<number>, from: number) {
    if (reaction.has(atom)) {
      flash[atom] = Math.max(flash[atom], 0.35);
      return;
    }
    reaction.add(atom);
    flash[atom] = 1;
    for (const next of NEIGHBORS[atom]) {
      if (next === from || reaction.has(next)) continue;
      if (pulses.length >= MAX_PULSES) break;
      pulses.push({
        bond: bondIndex(atom, next),
        from: atom,
        to: next,
        start: clock,
        reaction,
      });
    }
  }

  function step(dt: number) {
    clock += dt;
    const still = reducedMotion.matches;

    // The molecule settles out of the logo pose before it starts to sway.
    sway = still ? 0 : Math.min(1, sway + dt / 3.2);
    const ease = smoothstep(0, 1, sway);
    const follow = 1 - Math.exp(-dt * 3);
    tilt.x += ((still ? 0 : tilt.targetX) - tilt.x) * follow;
    tilt.y += ((still ? 0 : tilt.targetY) - tilt.y) * follow;

    const yaw =
      ease * (0.44 * Math.sin(clock * 0.23) + 0.12 * Math.sin(clock * 0.57)) +
      tilt.x * 0.34;
    const pitch = ease * (0.27 * Math.sin(clock * 0.19 + 1.2)) - tilt.y * 0.26;
    const roll = ease * 0.12 * Math.sin(clock * 0.11 + 0.4);

    if (drag?.rotates) {
      lastInteraction = clock;
    } else {
      // Inertia after a drag, then a slow return to the logo-centered sway.
      const speed = Math.hypot(spin.x, spin.y);
      if (speed > 1e-4) {
        user = multiply(axisAngle([spin.y, spin.x, 0], speed * dt), user);
        spin.x *= Math.exp(-dt * 2.6);
        spin.y *= Math.exp(-dt * 2.6);
      }
      user = nlerp(user, IDENTITY, 1 - Math.exp(-dt * 0.9));
    }

    pose = multiply(
      user,
      multiply(
        multiply(axisAngle([0, 1, 0], yaw), axisAngle([1, 0, 0], pitch)),
        multiply(axisAngle([0, 0, 1], roll), LOGO_POSE)
      )
    );

    for (let i = 0; i < 8; i++) flash[i] *= Math.exp(-dt * 2.4);

    const finished: Pulse[] = [];
    pulses = pulses.filter((pulse) => {
      if (clock - pulse.start < PULSE_SECONDS) return true;
      finished.push(pulse);
      return false;
    });
    for (const pulse of finished) fire(pulse.to, pulse.reaction, pulse.from);

    if (!still && clock > nextReaction) {
      // The first reaction starts at the center of the logo.
      const quiet = clock - lastInteraction > 4;
      if (quiet) {
        const atom = nextReaction < 2 ? 7 : Math.floor(Math.random() * 8);
        fire(atom, new Set(), -1);
      }
      nextReaction = clock + 3.4 + Math.random() * 2.2;
    }
  }

  const useProgram = ({ program }: Program) => gl!.useProgram(program);

  function bindMesh(target: Program, geometry: Mesh) {
    const position = target.attributes.aPosition;
    const normal = target.attributes.aNormal;
    gl!.bindBuffer(gl!.ARRAY_BUFFER, geometry.position);
    gl!.enableVertexAttribArray(position);
    gl!.vertexAttribPointer(position, 3, gl!.FLOAT, false, 0, 0);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, geometry.normal);
    gl!.enableVertexAttribArray(normal);
    gl!.vertexAttribPointer(normal, 3, gl!.FLOAT, false, 0, 0);
    gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER, geometry.index);
  }

  function blend(additive: boolean) {
    if (additive && dark) {
      gl!.blendFuncSeparate(gl!.ONE, gl!.ONE, gl!.ZERO, gl!.ONE);
    } else {
      gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
    }
  }

  function render() {
    if (!gl || disposed || canvas.width < 2) return;
    const theme = dark ? THEMES.dark : THEMES.light;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);

    rotationMatrix(pose, sceneRotation);
    const atoms = ATOMS.map((atom) => rotate(pose, atom));
    // Depth cue: the far side fades, so the logo pose shows only the three
    // front spokes, as the logo does.
    const depthFade = (z: number) => lerp(0.16, 1, smoothstep(-1.6, 0.6, z));

    // Remember where the atoms land on screen for hit testing.
    const f = 1 / Math.tan(FOV / 2);
    const aspect = canvas.width / canvas.height;
    atoms.forEach(([x, y, z], i) => {
      const w = distance - z;
      projected[i].x = ((x * f) / aspect / w) * 0.5 + 0.5;
      projected[i].y = 0.5 - ((y * f) / w) * 0.5;
      projected[i].z = z;
      projected[i].r = ((ATOM_RADIUS * f) / w) * 0.5;
    });

    // Dust drifts with the molecule.
    useProgram(dust);
    blend(true);
    gl.uniformMatrix4fv(dust.uniforms.uProjection, false, projection);
    gl.uniformMatrix3fv(dust.uniforms.uRotation, false, sceneRotation);
    gl.uniform1f(dust.uniforms.uTime, clock);
    gl.uniform1f(dust.uniforms.uDistance, distance);
    gl.uniform1f(dust.uniforms.uPointScale, pointScale);
    gl.uniform3fv(dust.uniforms.uColor, theme.dust);
    gl.uniform1f(dust.uniforms.uDark, dark ? 1 : 0);
    gl.uniform1f(dust.uniforms.uOpacity, 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, dustBuffer);
    gl.enableVertexAttribArray(dust.attributes.aPosition);
    gl.vertexAttribPointer(
      dust.attributes.aPosition,
      3,
      gl.FLOAT,
      false,
      16,
      0
    );
    gl.enableVertexAttribArray(dust.attributes.aSeed);
    gl.vertexAttribPointer(dust.attributes.aSeed, 1, gl.FLOAT, false, 16, 12);
    gl.drawArrays(gl.POINTS, 0, DUST_COUNT);
    gl.disableVertexAttribArray(dust.attributes.aSeed);

    // Halos sit behind the glass.
    useProgram(sprite);
    blend(true);
    gl.uniformMatrix4fv(sprite.uniforms.uProjection, false, projection);
    gl.uniform1f(sprite.uniforms.uDark, dark ? 1 : 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.enableVertexAttribArray(sprite.attributes.aCorner);
    gl.vertexAttribPointer(sprite.attributes.aCorner, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(sprite.uniforms.uColor, theme.halo);
    gl.uniform1f(sprite.uniforms.uFalloff, 5);
    atoms.forEach(([x, y, z], i) => {
      gl.uniform3f(sprite.uniforms.uCenter, x, y, z - distance);
      gl.uniform1f(sprite.uniforms.uSize, ATOM_RADIUS * (3.4 + flash[i] * 1.6));
      gl.uniform1f(
        sprite.uniforms.uIntensity,
        (theme.haloIntensity + flash[i] * theme.haloFlash) * depthFade(z)
      );
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });

    // Glass, sorted back to front.
    const bondPulses = BONDS.map(() => [-9, -9, -9, -9]);
    for (const pulse of pulses) {
      const slots = bondPulses[pulse.bond];
      const slot = slots.indexOf(-9);
      if (slot < 0) continue;
      const t = smoothstep(0, 1, (clock - pulse.start) / PULSE_SECONDS);
      slots[slot] = BONDS[pulse.bond].a === pulse.from ? t : 1 - t;
    }
    const items = [
      ...atoms.map((position, index) => ({
        kind: 'atom' as const,
        index,
        z: position[2],
      })),
      ...BONDS.map((bond, index) => ({
        kind: 'bond' as const,
        index,
        z: (atoms[bond.a][2] + atoms[bond.b][2]) / 2,
      })),
    ].sort((a, b) => a.z - b.z);

    for (const item of items) {
      const fade = depthFade(item.z);
      if (item.kind === 'atom') {
        const center = atoms[item.index];
        drawGlass(
          sphere,
          identity,
          center,
          ATOM_RADIUS,
          fade,
          flash[item.index]
        );
        drawGlow(
          sphere,
          identity,
          center,
          [CORE_RADIUS, CORE_RADIUS, CORE_RADIUS],
          theme.core,
          (0.75 + flash[item.index] * 1.8) * fade,
          null
        );
        drawGlass(
          sphere,
          identity,
          center,
          ATOM_RADIUS,
          fade,
          flash[item.index],
          true
        );
      } else {
        const bond = BONDS[item.index];
        const a = atoms[bond.a];
        const b = atoms[bond.b];
        const middle: Vec3 = [
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2,
          (a[2] + b[2]) / 2,
        ];
        rotationMatrix(multiply(pose, BOND_AXES[bond.axis]), rotation);
        const length = 2 - ATOM_RADIUS * 1.7;
        const heat = Math.max(flash[bond.a], flash[bond.b]) * 0.5;
        drawTube(middle, length, fade, heat, false);
        drawGlow(
          tube,
          rotation,
          middle,
          [FILAMENT_RADIUS, length, FILAMENT_RADIUS],
          theme.core,
          (0.32 + heat) * fade,
          bondPulses[item.index]
        );
        drawTube(middle, length, fade, heat, true);
      }
    }

    // Pulses travel on top as small comets.
    useProgram(sprite);
    blend(true);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.vertexAttribPointer(sprite.attributes.aCorner, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(sprite.uniforms.uColor, theme.pulse);
    gl.uniform1f(sprite.uniforms.uFalloff, 7);
    for (const pulse of pulses) {
      const from = atoms[pulse.from];
      const to = atoms[pulse.to];
      const progress = (clock - pulse.start) / PULSE_SECONDS;
      for (let tail = 0; tail < 3; tail++) {
        const t = smoothstep(0, 1, progress - tail * 0.07);
        if (t <= 0) continue;
        const point: Vec3 = [
          lerp(from[0], to[0], t),
          lerp(from[1], to[1], t),
          lerp(from[2], to[2], t),
        ];
        gl.uniform3f(
          sprite.uniforms.uCenter,
          point[0],
          point[1],
          point[2] - distance
        );
        gl.uniform1f(sprite.uniforms.uSize, 0.22 - tail * 0.05);
        gl.uniform1f(
          sprite.uniforms.uIntensity,
          (1.1 - tail * 0.35) * depthFade(point[2])
        );
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
    gl.disableVertexAttribArray(sprite.attributes.aCorner);

    if (!ready) {
      ready = true;
      onReady?.();
    }

    function drawGlass(
      geometry: Mesh,
      orientation: Float32Array,
      position: Vec3,
      radius: number,
      opacity: number,
      heat: number,
      front = false
    ) {
      drawShell(
        geometry,
        orientation,
        position,
        [radius, radius, radius],
        opacity,
        heat,
        front
      );
    }

    function drawTube(
      position: Vec3,
      length: number,
      opacity: number,
      heat: number,
      front: boolean
    ) {
      drawShell(
        tube,
        rotation,
        position,
        [BOND_RADIUS, length, BOND_RADIUS],
        opacity * 0.9,
        heat,
        front
      );
    }

    function drawShell(
      geometry: Mesh,
      orientation: Float32Array,
      position: Vec3,
      scale: Vec3,
      opacity: number,
      heat: number,
      front: boolean
    ) {
      useProgram(glass);
      blend(false);
      gl!.cullFace(front ? gl!.BACK : gl!.FRONT);
      bindMesh(glass, geometry);
      gl!.uniformMatrix4fv(
        glass.uniforms.uModel,
        false,
        modelMatrix(orientation, position, scale, model)
      );
      gl!.uniformMatrix3fv(glass.uniforms.uRotation, false, orientation);
      gl!.uniformMatrix4fv(glass.uniforms.uProjection, false, projection);
      gl!.uniform1f(glass.uniforms.uDistance, distance);
      gl!.uniform3fv(glass.uniforms.uTint, theme.tint);
      gl!.uniform3fv(glass.uniforms.uEdge, theme.edge);
      gl!.uniform1f(glass.uniforms.uOpacity, opacity);
      gl!.uniform1f(glass.uniforms.uFlash, heat);
      gl!.uniform1f(glass.uniforms.uSide, front ? 1 : -1);
      gl!.uniform1f(glass.uniforms.uDark, dark ? 1 : 0);
      gl!.drawElements(gl!.TRIANGLES, geometry.count, gl!.UNSIGNED_SHORT, 0);
    }

    function drawGlow(
      geometry: Mesh,
      orientation: Float32Array,
      position: Vec3,
      scale: Vec3,
      color: Vec3,
      intensity: number,
      pulseSlots: number[] | null
    ) {
      useProgram(glow);
      blend(true);
      gl!.cullFace(gl!.BACK);
      bindMesh(glow, geometry);
      gl!.uniformMatrix4fv(
        glow.uniforms.uModel,
        false,
        modelMatrix(orientation, position, scale, model)
      );
      gl!.uniformMatrix3fv(glow.uniforms.uRotation, false, orientation);
      gl!.uniformMatrix4fv(glow.uniforms.uProjection, false, projection);
      gl!.uniform1f(glow.uniforms.uDistance, distance);
      gl!.uniform3fv(glow.uniforms.uColor, color);
      gl!.uniform1f(glow.uniforms.uIntensity, intensity);
      gl!.uniform1f(glow.uniforms.uDark, dark ? 1 : 0);
      gl!.uniform4fv(glow.uniforms.uPulses, pulseSlots ?? [-9, -9, -9, -9]);
      gl!.drawElements(gl!.TRIANGLES, geometry.count, gl!.UNSIGNED_SHORT, 0);
    }
  }

  // -------------------------------------------------------------------------
  // Loop and events

  const loopRunning = () => frame !== 0;

  function tick(now: number) {
    frame = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    step(dt);
    render();
    schedule();
  }

  /** With reduced motion, only a tapped reaction animates, until it fades. */
  const animating = () =>
    !reducedMotion.matches ||
    pulses.length > 0 ||
    flash.some((value) => value > 0.02);

  function schedule() {
    if (disposed || frame || !visible || document.hidden) return;
    if (!animating()) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  function pointerPosition(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - box.left) / box.width,
      y: (event.clientY - box.top) / box.height,
    };
  }

  function atomAt(event: PointerEvent) {
    const { x, y } = pointerPosition(event);
    const box = canvas.getBoundingClientRect();
    const aspect = box.width / box.height;
    let hit = -1;
    let nearest = Infinity;
    projected.forEach((atom, i) => {
      const dx = (x - atom.x) * aspect;
      const dy = y - atom.y;
      const reach = atom.r * 1.7;
      const d = Math.hypot(dx, dy);
      // Prefer the atom closest to the viewer when two overlap.
      const score = d - atom.z * 0.001;
      if (d < reach && score < nearest) {
        nearest = score;
        hit = i;
      }
    });
    return hit;
  }

  function onPointerMove(event: PointerEvent) {
    if (drag && event.pointerId === drag.id) {
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      const elapsed = Math.max(1, event.timeStamp - drag.time) / 1000;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.time = event.timeStamp;
      if (
        Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 4
      ) {
        drag.moved = true;
      }
      if (!drag.rotates) return;
      const angle = Math.hypot(dx, dy) * 0.009;
      if (angle > 0) {
        user = multiply(axisAngle([dy, dx, 0], angle), user);
        spin.x = clamp((dx * 0.009) / elapsed, -6, 6);
        spin.y = clamp((dy * 0.009) / elapsed, -6, 6);
      }
      schedule();
      return;
    }
    if (event.pointerType !== 'mouse' || !visible) return;
    const box = target.getBoundingClientRect();
    tilt.targetX = clamp(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      -1.2,
      1.2
    );
    tilt.targetY = clamp(
      ((event.clientY - box.top) / box.height) * 2 - 1,
      -1.2,
      1.2
    );
    if (event.target instanceof Node && target.contains(event.target)) {
      target.style.cursor = cursorFor(event);
    }
  }

  function cursorFor(event: PointerEvent) {
    if (atomAt(event) >= 0) return 'pointer';
    return reducedMotion.matches ? '' : 'grab';
  }

  function onPointerDown(event: PointerEvent) {
    if (event.button !== 0) return;
    // Touch keeps scrolling the page; only mice and pens rotate the molecule.
    const rotates = event.pointerType !== 'touch' && !reducedMotion.matches;
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      time: event.timeStamp,
      moved: false,
      rotates,
    };
    if (rotates) {
      spin.x = 0;
      spin.y = 0;
      target.setPointerCapture(event.pointerId);
      target.style.cursor = 'grabbing';
      event.preventDefault();
    }
  }

  function onPointerUp(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.id) return;
    const { moved } = drag;
    drag = null;
    if (target.hasPointerCapture(event.pointerId)) {
      target.releasePointerCapture(event.pointerId);
    }
    if (!moved) {
      const atom = atomAt(event);
      if (atom >= 0) {
        lastInteraction = clock;
        fire(atom, new Set(), -1);
      }
    }
    if (event.pointerType === 'mouse') target.style.cursor = cursorFor(event);
    schedule();
  }

  function onPointerCancel(event: PointerEvent) {
    if (drag?.id === event.pointerId) drag = null;
  }

  function onPointerLeave() {
    tilt.targetX = 0;
    tilt.targetY = 0;
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else stop();
  });
  intersection.observe(target);

  const themeObserver = new MutationObserver(() => {
    const next = document.documentElement.classList.contains('dark');
    if (next === dark) return;
    dark = next;
    if (!loopRunning()) render();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });

  const onVisibility = () => (document.hidden ? stop() : schedule());
  const onMotionChange = () => {
    if (!reducedMotion.matches) schedule();
  };
  const onContextLost = (event: Event) => {
    event.preventDefault();
    stop();
    disposed = true;
    onFail?.();
  };

  document.addEventListener('visibilitychange', onVisibility);
  reducedMotion.addEventListener('change', onMotionChange);
  canvas.addEventListener('webglcontextlost', onContextLost);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  target.addEventListener('pointerdown', onPointerDown);
  target.addEventListener('pointerup', onPointerUp);
  target.addEventListener('pointercancel', onPointerCancel);
  target.addEventListener('pointerleave', onPointerLeave);

  resize();
  render();
  schedule();

  return {
    dispose() {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotion.removeEventListener('change', onMotionChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('pointermove', onPointerMove);
      target.removeEventListener('pointerdown', onPointerDown);
      target.removeEventListener('pointerup', onPointerUp);
      target.removeEventListener('pointercancel', onPointerCancel);
      target.removeEventListener('pointerleave', onPointerLeave);
      target.style.cursor = '';
      // Free the resources but keep the context, which a remount reuses.
      for (const { program } of [glass, glow, sprite, dust]) {
        gl.deleteProgram(program);
      }
      for (const handle of buffers) gl.deleteBuffer(handle);
    },
  };
}
