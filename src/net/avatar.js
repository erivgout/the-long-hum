// A teammate from the Calder & Voss night crew: coveralls, hi-vis vest, hard hat,
// field pack, recorder and torch. Each colour is also a different face.
// Built facing +z, so the character's right-hand side is -x.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COLORS } from './protocol.js';

// Linear colours.
const COVERALL = [0.042, 0.062, 0.095];
const COVERALL_DARK = [0.024, 0.035, 0.056];
const LEATHER = [0.06, 0.03, 0.012];
const GLOVE = [0.17, 0.085, 0.026];
const BOOT = [0.05, 0.027, 0.012];
const BLACK = [0.012, 0.012, 0.013];
const METAL = [0.32, 0.31, 0.28];
const CANVAS = [0.09, 0.085, 0.035];
const CANVAS_DARK = [0.05, 0.047, 0.02];
const PAPER = [0.62, 0.56, 0.4];
const TAPE_YELLOW = [0.72, 0.43, 0.015];
const REFLECT = [0.78, 0.8, 0.72];

// One look per player colour, so everyone sees the same person.
const LOOKS = [
  { skin: [0.4, 0.21, 0.125], hair: [0.045, 0.022, 0.01], style: 'short', stubble: true },
  { skin: [0.56, 0.34, 0.235], hair: [0.012, 0.01, 0.01], style: 'short', glasses: true },
  { skin: [0.13, 0.06, 0.032], hair: [0.01, 0.007, 0.006], style: 'short', beard: true },
  { skin: [0.5, 0.28, 0.175], hair: [0.16, 0.05, 0.012], style: 'ponytail' },
  { skin: [0.23, 0.11, 0.055], hair: [0.014, 0.009, 0.008], style: 'bun', glasses: true },
  { skin: [0.58, 0.36, 0.26], hair: [0.25, 0.23, 0.2], style: 'short', mustache: true },
];

const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const shade = (c, k) => c.map((v) => v * k);

// --- Shapes ------------------------------------------------------------------

// A profile is a list of rings, bottom to top: [y, halfWidth, halfDepth, zCentre].
// `square` below 1 flattens the cross-section from a circle towards a box.
function ringAt(rings, y) {
  let i = 1;
  while (i < rings.length - 1 && rings[i][0] < y) i++;
  const a = rings[i - 1];
  const b = rings[i];
  const k = THREE.MathUtils.clamp((y - a[0]) / (b[0] - a[0] || 1), 0, 1);
  return [y, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, (a[3] ?? 0) + ((b[3] ?? 0) - (a[3] ?? 0)) * k];
}

function surfacePoint(ring, angle, inflate, square) {
  const bend = (v) => Math.sign(v) * Math.abs(v) ** square;
  return [bend(Math.sin(angle)) * (ring[1] + inflate), ring[0], (ring[3] ?? 0) + bend(Math.cos(angle)) * (ring[2] + inflate)];
}

function indexed(positions, index) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// A closed, capped solid through every ring of a profile.
function loft(rings, { square = 1, segments = 18 } = {}) {
  const pos = [];
  const index = [];
  for (const ring of rings) for (let j = 0; j < segments; j++) pos.push(...surfacePoint(ring, (j / segments) * Math.PI * 2, 0, square));
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * segments + j;
      const b = i * segments + ((j + 1) % segments);
      index.push(a, b, a + segments, b, b + segments, a + segments);
    }
  }
  // Caps get their own vertices so their edges stay crisp.
  for (const top of [false, true]) {
    const ring = rings[top ? rings.length - 1 : 0];
    const centre = pos.length / 3;
    pos.push(0, ring[0], ring[3] ?? 0);
    for (let j = 0; j < segments; j++) pos.push(...surfacePoint(ring, (j / segments) * Math.PI * 2, 0, square));
    for (let j = 0; j < segments; j++) {
      const a = centre + 1 + j;
      const b = centre + 1 + ((j + 1) % segments);
      if (top) index.push(centre, a, b);
      else index.push(centre, b, a);
    }
  }
  return indexed(pos, index);
}

// A thin skin laid over part of a profile: vests, reflective tape, zips.
function patch(rings, { y0, y1, from, to, inflate, square = 1, across = 24, up = 10 }) {
  const pos = [];
  const index = [];
  for (let i = 0; i <= up; i++) {
    const y = y0 + ((y1 - y0) * i) / up;
    const ring = ringAt(rings, y);
    const a0 = typeof from === 'function' ? from(y) : from;
    const a1 = typeof to === 'function' ? to(y) : to;
    for (let j = 0; j <= across; j++) pos.push(...surfacePoint(ring, a0 + ((a1 - a0) * j) / across, inflate, square));
  }
  const row = across + 1;
  for (let i = 0; i < up; i++) {
    for (let j = 0; j < across; j++) {
      const a = i * row + j;
      index.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
    }
  }
  return indexed(pos, index);
}

const ball = (rx, ry, rz, x = 0, y = 0, z = 0) => {
  const w = Math.max(rx, ry, rz) < 0.025 ? 9 : 14;
  return new THREE.SphereGeometry(1, w, Math.round(w * 0.7)).scale(rx, ry, rz).translate(x, y, z);
};
const block = (w, h, d, x, y, z, round = 0.012) => new RoundedBoxGeometry(w, h, d, Math.max(w, h, d) > 0.1 ? 2 : 1, Math.min(round, Math.min(w, h, d) * 0.49)).translate(x, y, z);
const rod = (r0, r1, length, x, y, z, seg = 10) => new THREE.CylinderGeometry(r0, r1, length, seg).translate(x, y, z);
// A horizontal band: a torus squashed to fit round a limb or torso.
const hoop = (rx, rz, thickness, x, y, z, arc = Math.PI * 2) => new THREE.TorusGeometry(1, thickness / rx, 5, 20, arc)
  .rotateX(Math.PI / 2).scale(rx, rx, rz).translate(x, y, z);
const cord = (points, radius, seg = 24) => new THREE.TubeGeometry(
  new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), seg, radius, 5, false,
);

// Gives a shape its colour (fixed, or worked out per vertex) and a uniform layout
// so that everything on one joint can be merged into a single draw call.
function paint(geo, color, keepUv = false) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose();
  if (!keepUv) g.deleteAttribute('uv');
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) col.set(typeof color === 'function' ? color(p.getX(i), p.getY(i), p.getZ(i)) : color, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

function swatch(css) {
  const c = document.createElement('canvas');
  c.width = c.height = 4;
  const ctx = c.getContext('2d');
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 4, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function packLabel(number) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d8cfae';
  ctx.fillRect(4, 4, 248, 120);
  ctx.strokeStyle = '#2a2418';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 232, 104);
  ctx.fillStyle = '#2a2418';
  ctx.textAlign = 'center';
  ctx.font = 'bold 27px "Courier New", monospace';
  ctx.fillText('CALDER & VOSS', 128, 46);
  ctx.font = '17px "Courier New", monospace';
  ctx.fillText('SURVEYING', 128, 66);
  ctx.font = 'bold 40px "Courier New", monospace';
  ctx.fillText(`CREW 0${number}`, 128, 106);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// --- Body --------------------------------------------------------------------

const PELVIS = [[-0.1, 0.12, 0.085], [-0.05, 0.158, 0.103], [0.03, 0.163, 0.108], [0.1, 0.153, 0.1]];
const TORSO = [[0, 0.158, 0.102], [0.11, 0.152, 0.099], [0.24, 0.172, 0.114], [0.37, 0.2, 0.122], [0.46, 0.213, 0.11], [0.52, 0.192, 0.09], [0.555, 0.12, 0.07], [0.575, 0.06, 0.055]];
const THIGH = [[-0.455, 0.058, 0.062], [-0.4, 0.062, 0.067], [-0.25, 0.075, 0.081], [-0.08, 0.087, 0.094], [0.01, 0.078, 0.086], [0.05, 0.04, 0.045]];
const SHIN = [[-0.345, 0.052, 0.057], [-0.3, 0.057, 0.063], [-0.2, 0.056, 0.064, -0.006], [-0.09, 0.064, 0.072, -0.008], [0, 0.063, 0.068], [0.04, 0.04, 0.045]];
const UPPER_ARM = [[-0.33, 0.044, 0.047], [-0.18, 0.052, 0.055], [-0.06, 0.063, 0.065], [0.01, 0.066, 0.066], [0.045, 0.048, 0.05], [0.062, 0.018, 0.02]];
const FOREARM = [[-0.255, 0.034, 0.037], [-0.22, 0.037, 0.04], [-0.11, 0.05, 0.052], [-0.02, 0.047, 0.049], [0.035, 0.032, 0.034]];
const SKULL = [[0.066, 0.026, 0.028, 0.048], [0.078, 0.05, 0.056, 0.033], [0.096, 0.07, 0.078, 0.018], [0.122, 0.081, 0.092, 0.008], [0.158, 0.088, 0.101, 0.001], [0.192, 0.091, 0.103, -0.003], [0.228, 0.087, 0.101, -0.007], [0.258, 0.067, 0.081, -0.009], [0.276, 0.03, 0.038, -0.009]];
const HARD_HAT = [[0.222, 0.108, 0.125, -0.004], [0.252, 0.106, 0.121, -0.006], [0.285, 0.092, 0.105, -0.008], [0.312, 0.064, 0.075, -0.008], [0.328, 0.022, 0.026, -0.008]];
const HAT_BRIM = [[0.215, 0.128, 0.152, 0.006], [0.222, 0.126, 0.149, 0.006], [0.232, 0.109, 0.127, -0.002]];

const THIGH_LENGTH = 0.43;
const SHIN_LENGTH = 0.38;
const HIP_DROP = 0.03;
const ANKLE_HEIGHT = 0.067;

export function buildAvatar(materials, colorIndex) {
  const index = COLORS[colorIndex] ? colorIndex : 0;
  const { vest, chalk } = COLORS[index];
  const look = LOOKS[index];
  const { skin, hair } = look;
  const root = new THREE.Group();
  const shapes = new Map(); // joint -> material name -> geometries

  const joint = (parent, x, y, z) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };
  const add = (to, geo, color, material = 'actor') => {
    let byMaterial = shapes.get(to);
    if (!byMaterial) shapes.set(to, byMaterial = new Map());
    if (!byMaterial.has(material)) byMaterial.set(material, []);
    byMaterial.get(material).push(paint(geo, color));
  };
  const hard = (to, geo, color) => add(to, geo, color, 'actorGloss');
  const tape = (to, geo, color = REFLECT) => add(to, geo, color, 'actorRetro');
  // Parts that blink or switch off stay as their own mesh.
  const loose = (to, geo, color, material, keepUv = false) => {
    const m = new THREE.Mesh(paint(geo, color, keepUv), typeof material === 'string' ? materials.get(material) : material);
    to.add(m);
    return m;
  };
  const lamp = (key, css, bright) => materials.glow(key, () => swatch(css), bright);

  // --- Hips and belt ---
  const hips = joint(root, 0, 0.9, 0);
  add(hips, loft(PELVIS, { square: 0.78 }), COVERALL);
  const belt = { square: 0.78, from: 0, to: Math.PI * 2, across: 40, up: 2 };
  add(hips, patch(PELVIS, { ...belt, y0: 0.045, y1: 0.088, inflate: 0.009 }), LEATHER);
  hard(hips, block(0.06, 0.042, 0.016, 0, 0.066, 0.118), METAL);
  hard(hips, block(0.03, 0.02, 0.018, 0, 0.066, 0.119), BLACK);
  // Chalk pouch in this player's chalk colour, with two sticks poking out.
  add(hips, block(0.075, 0.095, 0.05, -0.115, 0.012, 0.123, 0.02), mix(CANVAS, chalk, 0.4));
  add(hips, block(0.082, 0.03, 0.056, -0.115, 0.052, 0.123), CANVAS_DARK);
  for (const [x, lift] of [[-0.128, 0], [-0.103, 0.012]]) add(hips, rod(0.008, 0.008, 0.05, x, 0.083 + lift, 0.123, 8), mix(chalk, [0.9, 0.9, 0.85], 0.35));
  // Reel tape on the other side.
  hard(hips, new THREE.CylinderGeometry(0.048, 0.048, 0.034, 18).rotateZ(Math.PI / 2).translate(0.183, 0.02, 0.02), TAPE_YELLOW);
  hard(hips, new THREE.CylinderGeometry(0.016, 0.016, 0.044, 10).rotateZ(Math.PI / 2).translate(0.183, 0.02, 0.02), BLACK);
  add(hips, block(0.07, 0.1, 0.055, 0.1, 0.01, -0.12), LEATHER);
  add(hips, block(0.07, 0.1, 0.055, -0.07, 0.01, -0.12), CANVAS_DARK);

  // --- Legs and boots ---
  const legs = [-1, 1].map((side) => {
    const hip = joint(hips, side * 0.092, -HIP_DROP, 0);
    add(hip, loft(THIGH, { square: 0.9 }), COVERALL);
    add(hip, block(0.036, 0.13, 0.105, side * 0.07, -0.24, 0.004, 0.014), COVERALL);
    add(hip, block(0.042, 0.035, 0.112, side * 0.072, -0.18, 0.004), COVERALL_DARK);
    hard(hip, ball(0.007, 0.007, 0.007, side * 0.094, -0.19, 0.004), METAL);

    const knee = joint(hip, 0, -THIGH_LENGTH, 0);
    add(knee, loft(SHIN, { square: 0.9 }), COVERALL);
    hard(knee, ball(0.056, 0.072, 0.034, 0, -0.025, 0.056), BLACK);
    add(knee, hoop(0.065, 0.072, 0.007, 0, 0.008, -0.002), BLACK);
    add(knee, hoop(0.062, 0.069, 0.007, 0, -0.062, -0.004), BLACK);
    tape(knee, patch(SHIN, { y0: -0.275, y1: -0.238, from: 0, to: Math.PI * 2, inflate: 0.004, square: 0.9, up: 2 }));
    add(knee, hoop(0.054, 0.06, 0.012, 0, -0.335, 0), COVERALL_DARK);

    const ankle = joint(knee, 0, -SHIN_LENGTH, 0);
    add(ankle, loft([[-0.025, 0.053, 0.064, 0.004], [0.03, 0.05, 0.058], [0.075, 0.054, 0.061]], { square: 0.85 }), BOOT);
    add(ankle, hoop(0.054, 0.061, 0.009, 0, 0.074, 0), LEATHER);
    add(ankle, block(0.112, 0.064, 0.2, 0, -0.021, 0.041, 0.03), BOOT);
    add(ankle, ball(0.056, 0.034, 0.056, 0, -0.028, 0.113), shade(BOOT, 0.7));
    hard(ankle, block(0.123, 0.026, 0.232, 0, -0.054, 0.047, 0.012), BLACK);
    for (let i = 0; i < 3; i++) add(ankle, block(0.062, 0.007, 0.01, 0, 0.016 - i * 0.003, 0.062 + i * 0.023, 0.003), PAPER);
    return { side, hip, knee, ankle };
  });

  // --- Torso ---
  const chest = joint(hips, 0, 0.07, 0);
  add(chest, loft(TORSO, { square: 0.76, segments: 28 }), COVERALL);
  const torso = { square: 0.76, inflate: 0.004 };
  add(chest, patch(TORSO, { ...torso, y0: 0.01, y1: 0.55, from: -0.05, to: 0.05, across: 2, up: 18 }), COVERALL_DARK);
  hard(chest, block(0.012, 0.03, 0.008, 0, 0.5, 0.103, 0.003), METAL);
  add(chest, hoop(0.064, 0.062, 0.017, 0, 0.568, 0.002), COVERALL_DARK);
  for (const side of [-1, 1]) add(chest, block(0.052, 0.022, 0.02, side * 0.04, 0.55, 0.064, 0.008), COVERALL_DARK);

  // Vest: open down the front, widening into a V at the collar.
  const gap = (y) => 0.1 + Math.max(0, y - 0.33) * 3.4;
  const around = { from: gap, to: (y) => Math.PI * 2 - gap(y) };
  add(chest, patch(TORSO, { square: 0.76, y0: 0.085, y1: 0.54, inflate: 0.012, across: 36, up: 18, ...around }), vest);
  for (const y of [0.15, 0.235]) tape(chest, patch(TORSO, { square: 0.76, y0: y, y1: y + 0.038, inflate: 0.0155, across: 36, up: 2, ...around }));
  for (const centre of [0.66, Math.PI - 0.52, Math.PI + 0.52, Math.PI * 2 - 0.66]) {
    tape(chest, patch(TORSO, { square: 0.76, y0: 0.273, y1: 0.538, from: centre - 0.09, to: centre + 0.09, inflate: 0.0155, across: 4, up: 14 }));
  }
  for (const side of [-1, 1]) {
    add(chest, block(0.088, 0.07, 0.018, side * 0.094, 0.104, 0.115), shade(vest, 0.62));
    add(chest, block(0.094, 0.018, 0.023, side * 0.094, 0.14, 0.115, 0.006), shade(vest, 0.45));
  }

  // ID badge on the right, recorder on the left.
  add(chest, block(0.052, 0.066, 0.008, -0.09, 0.325, 0.136, 0.004), [0.7, 0.68, 0.6]);
  add(chest, block(0.022, 0.026, 0.01, -0.1, 0.336, 0.137, 0.003), shade(skin, 0.8));
  for (const y of [0.31, 0.302]) add(chest, block(0.034, 0.004, 0.01, -0.09, y, 0.137, 0.001), BLACK);
  hard(chest, block(0.068, 0.104, 0.038, 0.092, 0.33, 0.152, 0.012), BLACK);
  for (let i = 0; i < 4; i++) hard(chest, block(0.046, 0.005, 0.006, 0.092, 0.292 + i * 0.012, 0.172, 0.002), METAL);
  hard(chest, block(0.044, 0.026, 0.006, 0.092, 0.358, 0.172, 0.002), [0.05, 0.14, 0.06]);
  hard(chest, rod(0.006, 0.008, 0.07, 0.112, 0.415, 0.15, 8), BLACK);
  hard(chest, cord([[0.07, 0.375, 0.16], [0.04, 0.35, 0.168], [0.055, 0.26, 0.152], [0.12, 0.2, 0.13], [0.17, 0.14, 0.075]], 0.005), BLACK);
  const recorderLed = loose(chest, ball(0.006, 0.006, 0.004, 0.073, 0.375, 0.173), [1, 1, 1], lamp('recorder-led', '#5dff74', 2.2));

  // Field pack.
  add(chest, block(0.29, 0.34, 0.125, 0, 0.29, -0.19, 0.045), CANVAS);
  add(chest, block(0.3, 0.115, 0.142, 0, 0.43, -0.19, 0.045), CANVAS_DARK);
  add(chest, block(0.25, 0.085, 0.06, 0, 0.17, -0.236, 0.028), CANVAS_DARK);
  for (const side of [-1, 1]) {
    add(chest, block(0.06, 0.15, 0.095, side * 0.157, 0.225, -0.186, 0.026), CANVAS_DARK);
    add(chest, block(0.022, 0.13, 0.012, side * 0.082, 0.4, -0.264, 0.004), LEATHER);
    hard(chest, block(0.032, 0.024, 0.014, side * 0.082, 0.358, -0.267, 0.004), METAL);
    // Shoulder straps run from the top of the pack, over, and back under the arm.
    add(chest, cord([[side * 0.1, 0.47, -0.17], [side * 0.116, 0.567, -0.07], [side * 0.122, 0.574, 0.01], [side * 0.126, 0.5, 0.102], [side * 0.132, 0.39, 0.132], [side * 0.145, 0.25, 0.127], [side * 0.175, 0.16, 0.06], [side * 0.15, 0.16, -0.12]], 0.016, 40), CANVAS_DARK);
  }
  add(chest, hoop(0.15, 0.121, 0.008, 0, 0.395, 0.004, Math.PI), CANVAS_DARK);
  hard(chest, block(0.036, 0.026, 0.018, 0, 0.395, 0.136, 0.005), BLACK);
  // Rolled plans lashed on top, plus a steel water bottle.
  add(chest, new THREE.CylinderGeometry(0.042, 0.042, 0.34, 18).rotateZ(Math.PI / 2).translate(0, 0.525, -0.19), PAPER);
  for (const side of [-1, 1]) {
    add(chest, new THREE.TorusGeometry(0.044, 0.007, 6, 20).rotateY(Math.PI / 2).translate(side * 0.09, 0.525, -0.19), LEATHER);
    add(chest, new THREE.TorusGeometry(0.022, 0.004, 5, 16).rotateY(Math.PI / 2).translate(side * 0.171, 0.525, -0.19), shade(PAPER, 0.5));
  }
  hard(chest, rod(0.032, 0.032, 0.15, 0.2, 0.255, -0.186), METAL);
  hard(chest, rod(0.016, 0.018, 0.03, 0.2, 0.345, -0.186), BLACK);
  loose(chest, new THREE.PlaneGeometry(0.2, 0.1).rotateY(Math.PI).translate(0, 0.284, -0.2545), [1, 1, 1], materials.actorDecal(`crew${index}`, () => packLabel(index + 1)), true);
  // A whip antenna with a beacon in the player's colour, to find each other in the dark.
  hard(chest, cord([[-0.12, 0.46, -0.23], [-0.145, 0.62, -0.245], [-0.155, 0.8, -0.25]], 0.004, 12), BLACK);
  const beacon = loose(chest, ball(0.013, 0.013, 0.013, -0.155, 0.81, -0.25), [1, 1, 1], lamp(`beacon${index}`, COLORS[index].css, 2.4));

  // --- Neck and head ---
  const neck = joint(chest, 0, 0.55, 0);
  add(neck, loft([[-0.01, 0.054, 0.056], [0.06, 0.047, 0.05, 0.004], [0.12, 0.05, 0.052, 0.006]]), skin);
  const head = joint(neck, 0, 0.012, 0);
  const jawShadow = mix(skin, hair, 0.34);
  add(head, loft(SKULL, { square: 0.92, segments: 30 }), look.stubble || look.beard
    ? (x, y, z) => (y < 0.135 && z > 0.02 ? jawShadow : skin)
    : skin);

  const lids = [];
  for (const side of [-1, 1]) {
    add(head, ball(0.0175, 0.0092, 0.008, side * 0.033, 0.176, 0.0955), [0.68, 0.65, 0.58]);
    hard(head, ball(0.0066, 0.0068, 0.004, side * 0.032, 0.1755, 0.102), look.skin[0] > 0.3 ? [0.045, 0.03, 0.015] : [0.016, 0.008, 0.003]);
    hard(head, ball(0.0031, 0.0033, 0.003, side * 0.032, 0.1755, 0.105), BLACK);
    add(head, ball(0.0192, 0.0036, 0.008, side * 0.033, 0.1868, 0.0975), shade(skin, 0.82));
    add(head, block(0.04, 0.0075, 0.012, side * 0.034, 0.199, 0.099, 0.0035), hair);
    lids.push(loose(head, ball(0.0188, 0.0105, 0.0095, side * 0.033, 0.1765, 0.098), shade(skin, 0.88), 'actor'));
    add(head, ball(0.012, 0.028, 0.019, side * 0.091, 0.158, -0.008), skin);
    add(head, ball(0.005, 0.016, 0.01, side * 0.1, 0.158, -0.006), shade(skin, 0.62));
  }
  add(head, loft([[0.132, 0.012, 0.007, 0.103], [0.14, 0.019, 0.017, 0.102], [0.155, 0.012, 0.015, 0.1], [0.19, 0.0075, 0.006, 0.097]], { segments: 12 }), mix(skin, [0.35, 0.08, 0.05], 0.12));
  add(head, ball(0.023, 0.0042, 0.006, 0, 0.1135, 0.0975), mix(skin, [0.2, 0.025, 0.02], 0.55));
  add(head, ball(0.019, 0.0048, 0.006, 0, 0.1055, 0.095), mix(skin, [0.3, 0.05, 0.035], 0.4));

  // Hair shows round the sides and back, under the hat.
  add(head, new THREE.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(0.097, 0.1, 0.113).rotateX(-0.62).translate(0, 0.18, -0.01), hair);
  for (const side of [-1, 1]) add(head, block(0.012, 0.062, 0.022, side * 0.087, 0.176, 0.03, 0.005), hair);
  if (look.style === 'ponytail') {
    add(head, ball(0.034, 0.034, 0.03, 0, 0.17, -0.12), hair);
    add(head, new THREE.TorusGeometry(0.024, 0.008, 6, 16).translate(0, 0.17, -0.133), vest);
    add(head, loft([[-0.02, 0.006, 0.006, -0.17], [0.04, 0.03, 0.024, -0.17], [0.11, 0.034, 0.028, -0.16], [0.168, 0.02, 0.018, -0.14]], { segments: 12 }), hair);
  }
  if (look.style === 'bun') add(head, ball(0.055, 0.052, 0.048, 0, 0.15, -0.118), hair);
  if (look.beard) {
    add(head, loft([[0.052, 0.022, 0.022, 0.058], [0.07, 0.056, 0.05, 0.046], [0.092, 0.071, 0.06, 0.037], [0.106, 0.067, 0.05, 0.034]], { segments: 18 }), hair);
    for (const side of [-1, 1]) add(head, block(0.014, 0.075, 0.034, side * 0.079, 0.128, 0.026, 0.006), hair);
  }
  if (look.beard || look.mustache) {
    for (const side of [-1, 1]) add(head, ball(0.021, 0.0075, 0.01, side * 0.017, 0.1225, 0.101), hair);
  }
  if (look.glasses) {
    for (const side of [-1, 1]) {
      hard(head, new THREE.TorusGeometry(1, 0.11, 6, 22).scale(0.025, 0.02, 0.025).translate(side * 0.034, 0.175, 0.113), BLACK);
      hard(head, cord([[side * 0.059, 0.179, 0.112], [side * 0.092, 0.18, 0.07], [side * 0.101, 0.178, -0.002], [side * 0.096, 0.158, -0.026]], 0.0028, 16), BLACK);
    }
    hard(head, block(0.022, 0.0045, 0.005, 0, 0.18, 0.113, 0.002), BLACK);
  }

  // Hard hat with a ridge, a front lamp housing and a chin strap.
  const shell = mix(vest, [0.9, 0.9, 0.82], 0.08);
  hard(head, loft(HAT_BRIM, { segments: 32 }), shade(shell, 0.85));
  hard(head, loft(HARD_HAT, { segments: 32 }), shell);
  hard(head, new THREE.TorusGeometry(1, 0.1, 8, 24, Math.PI).rotateY(Math.PI / 2).scale(0.11, 0.108, 0.122).translate(0, 0.228, -0.006), shell);
  tape(head, patch(HARD_HAT, { y0: 0.234, y1: 0.248, from: Math.PI * 0.35, to: Math.PI * 1.65, inflate: 0.003, up: 2, across: 32 }));
  hard(head, block(0.052, 0.034, 0.024, 0, 0.253, 0.119, 0.008), BLACK);
  hard(head, ball(0.015, 0.012, 0.007, 0, 0.253, 0.132), [0.55, 0.56, 0.5]);
  add(head, cord([[-0.096, 0.222, 0.012], [-0.09, 0.14, 0.03], [-0.058, 0.082, 0.062], [0, 0.058, 0.074], [0.058, 0.082, 0.062], [0.09, 0.14, 0.03], [0.096, 0.222, 0.012]], 0.0036, 24), BLACK);

  // --- Arms and gloved hands ---
  const arms = [-1, 1].map((side) => {
    const shoulder = joint(chest, side * 0.248, 0.47, 0);
    add(shoulder, loft(UPPER_ARM), COVERALL);
    add(shoulder, block(0.016, 0.07, 0.062, side * 0.058, -0.1, 0, 0.007), vest);
    const elbow = joint(shoulder, 0, -0.31, 0);
    add(elbow, ball(0.047, 0.047, 0.049), COVERALL_DARK);
    add(elbow, loft(FOREARM), COVERALL);
    tape(elbow, patch(FOREARM, { y0: -0.2, y1: -0.166, from: 0, to: Math.PI * 2, inflate: 0.004, up: 2 }));
    add(elbow, hoop(0.037, 0.04, 0.009, 0, -0.25, 0), COVERALL_DARK);
    add(elbow, hoop(0.033, 0.036, 0.011, 0, -0.268, 0), GLOVE);
    return { side, shoulder, elbow };
  });
  const [right, left] = arms; // facing +z puts the right hand at -x

  // Left hand hangs relaxed, wearing a watch.
  add(left.elbow, block(0.042, 0.082, 0.07, 0, -0.305, 0.002, 0.018), GLOVE);
  for (let i = 0; i < 4; i++) {
    const z = -0.025 + i * 0.018;
    add(left.elbow, cord([[0, -0.335, z], [-0.003, -0.372, z + 0.002], [-0.018, -0.396 + Math.abs(i - 1.5) * 0.007, z + 0.003]], 0.0092, 8), GLOVE);
  }
  add(left.elbow, cord([[-0.008, -0.292, 0.032], [-0.018, -0.322, 0.052], [-0.025, -0.352, 0.05]], 0.0115, 8), GLOVE);
  hard(left.elbow, hoop(0.039, 0.042, 0.006, 0, -0.232, 0), BLACK);
  hard(left.elbow, new THREE.CylinderGeometry(0.021, 0.021, 0.012, 16).rotateZ(Math.PI / 2).translate(0.042, -0.232, 0), METAL);

  // Right hand: palm on the outside, fingers wrapped round the torch.
  add(right.elbow, block(0.036, 0.095, 0.066, -0.032, -0.322, 0, 0.016), GLOVE);
  for (let i = 0; i < 4; i++) {
    add(right.elbow, new THREE.TorusGeometry(0.0295, 0.0098, 6, 18, Math.PI * 1.35).rotateX(Math.PI / 2).rotateY(Math.PI * 0.85).translate(0, -0.292 - i * 0.021, 0), GLOVE);
  }
  add(right.elbow, cord([[-0.025, -0.29, 0.034], [-0.002, -0.318, 0.042], [0.015, -0.345, 0.031]], 0.0115, 8), GLOVE);
  hard(right.elbow, rod(0.022, 0.022, 0.17, 0, -0.345, 0, 16), BLACK);
  for (let i = 0; i < 5; i++) hard(right.elbow, hoop(0.023, 0.023, 0.0028, 0, -0.388 - i * 0.008, 0), [0.05, 0.05, 0.055]);
  hard(right.elbow, rod(0.024, 0.038, 0.052, 0, -0.452, 0, 18), BLACK);
  hard(right.elbow, hoop(0.037, 0.037, 0.005, 0, -0.478, 0), METAL);
  hard(right.elbow, rod(0.019, 0.016, 0.022, 0, -0.256, 0, 12), METAL);
  const lens = loose(right.elbow, new THREE.CircleGeometry(0.033, 20).rotateX(Math.PI / 2).translate(0, -0.4795, 0), [1, 1, 1], lamp('lens', '#fff4d6', 3.2), true);

  // One mesh per joint per material.
  for (const [to, byMaterial] of shapes) {
    for (const [material, parts] of byMaterial) {
      to.add(new THREE.Mesh(mergeGeometries(parts), materials.get(material)));
      for (const g of parts) g.dispose();
    }
  }

  // --- Animation ---
  let crouchK = 0;
  let moveK = 0;
  let runK = 0;
  const blinkEvery = 3.4 + index * 0.37;

  const pose = ({ phase = 0, moving = false, running = false, crouch = false, pitch = 0, torch = false, time = 0, dt = 1 }) => {
    const ease = 1 - Math.exp(-dt * 11);
    crouchK += ((crouch ? 1 : 0) - crouchK) * ease;
    moveK += ((moving ? 1 : 0) - moveK) * ease;
    runK += ((moving && running ? 1 : 0) - runK) * ease;
    const t = time + index * 1.9;
    const breath = Math.sin(t * 1.65);

    const stride = (0.5 + runK * 0.32) * moveK * (1 - crouchK * 0.35);
    let reach = 0;
    for (const leg of legs) {
      const p = phase + (leg.side > 0 ? Math.PI : 0);
      const swing = -Math.sin(p) * stride - crouchK * 1.32 - runK * 0.08;
      const bend = Math.max(0, Math.cos(p)) * stride * (1.5 + runK * 0.5) + crouchK * 2.25 + 0.025;
      leg.hip.rotation.x = swing;
      leg.knee.rotation.x = bend;
      leg.ankle.rotation.x = -(swing + bend) + Math.max(0, Math.cos(p)) * stride * 0.45;
      reach = Math.max(reach, THIGH_LENGTH * Math.cos(swing) + SHIN_LENGTH * Math.cos(swing + bend));
    }
    // Whichever leg reaches lowest sets the hip height, which keeps feet on the floor.
    hips.position.y = ANKLE_HEIGHT + HIP_DROP + reach;
    hips.rotation.y = Math.sin(phase) * 0.07 * moveK;

    chest.rotation.x = crouchK * 0.58 + runK * 0.2 + moveK * 0.04;
    chest.rotation.y = -Math.sin(phase) * 0.11 * moveK;
    chest.position.y = 0.07 + breath * 0.0035;

    neck.rotation.x = -pitch * 0.5 - crouchK * 0.3 - runK * 0.12;
    neck.rotation.z = Math.sin(t * 0.43) * 0.025 * (1 - moveK);
    head.rotation.x = -pitch * 0.25 - crouchK * 0.1;

    const armSwing = Math.sin(phase) * (0.42 + runK * 0.45) * moveK;
    left.shoulder.rotation.set(armSwing - crouchK * 0.55, 0, 0.075 + breath * 0.008);
    left.elbow.rotation.x = -0.16 - runK * 1.0 - crouchK * 0.5 - Math.max(0, -armSwing) * 0.4;
    if (torch) {
      right.shoulder.rotation.set(-0.36 - pitch * 0.7 - chest.rotation.x * 0.8 + armSwing * 0.08, 0, -0.07);
      right.elbow.rotation.x = -1.2 - pitch * 0.3;
    } else {
      right.shoulder.rotation.set(-armSwing - crouchK * 0.55, 0, -0.075 - breath * 0.008);
      right.elbow.rotation.x = -0.16 - runK * 1.0 - crouchK * 0.5 - Math.max(0, armSwing) * 0.4;
    }

    lens.visible = torch;
    const blink = t % blinkEvery < 0.13;
    for (const lid of lids) lid.visible = blink;
    beacon.visible = t % 1.6 < 1.15;
    recorderLed.visible = t % 0.9 < 0.45;
  };

  const dispose = () => {
    root.traverse((o) => o.geometry?.dispose());
    root.removeFromParent();
  };

  pose({});
  return { root, pose, dispose };
}
