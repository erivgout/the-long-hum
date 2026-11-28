// Furniture, built from primitives. Local space: origin on the floor, front faces +z.
import * as THREE from 'three';
import { mulberry32 } from '../rng.js';
import { signTexture } from '../render/textures.js';

const WOOD = [0.2, 0.11, 0.045];
const METAL = [0.2, 0.22, 0.2];
const DARK = [0.018, 0.018, 0.02];
const BEIGE = [0.48, 0.43, 0.3];
const CARD = [0.36, 0.23, 0.11];

const CYL = new THREE.CylinderGeometry(1, 1, 1, 12);
const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const E = new THREE.Euler();

export function cylinder(b, mat, x, y, z, r, h, color, rx = 0, rz = 0) {
  Q.setFromEuler(E.set(rx, 0, rz));
  M.compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(r, h, r));
  b.mesh(mat, CYL, M, color);
}

function chair(b, y = 0, dx = 0, dz = 0) {
  for (const sx of [-0.2, 0.2]) {
    for (const sz of [-0.2, 0.2]) {
      b.box('paint', dx + sx - 0.025, y, dz + sz - 0.025, dx + sx + 0.025, y + 0.45, dz + sz + 0.025, WOOD);
    }
  }
  b.box('paint', dx - 0.25, y + 0.45, dz - 0.25, dx + 0.25, y + 0.5, dz + 0.25, WOOD);
  for (const sx of [-0.2, 0.2]) b.box('paint', dx + sx - 0.025, y + 0.5, dz - 0.245, dx + sx + 0.025, y + 0.98, dz - 0.195, WOOD);
  b.box('paint', dx - 0.23, y + 0.78, dz - 0.25, dx + 0.23, y + 0.95, dz - 0.19, WOOD);
}

const BUILDERS = {
  chair: (b) => chair(b),
  chairstack: (b, m, rnd) => {
    for (let i = 0; i < 4; i++) chair(b, i * 0.33, rnd.range(-0.05, 0.05), rnd.range(-0.05, 0.05));
  },
  box: (b, m, rnd) => {
    const tint = (k) => CARD.map((v) => v * k);
    b.box('paint', -0.36, 0, -0.3, 0.06, 0.45, 0.2, tint(rnd.range(0.8, 1.1)));
    b.box('paint', 0.08, 0, -0.18, 0.37, 0.32, 0.3, tint(rnd.range(0.8, 1.1)));
    if (rnd.chance(0.7)) b.box('paint', -0.3, 0.45, -0.24, 0, 0.78, 0.12, tint(rnd.range(0.8, 1.15)));
    b.box('paint', -0.19, 0.451, -0.301, -0.11, 0.456, 0.201, [0.5, 0.4, 0.22]);
  },
  locker: (b) => {
    const body = [0.16, 0.2, 0.19];
    b.box('metal', -0.45, 0, -0.31, 0.45, 2.05, 0.29, body);
    for (const x of [-0.225, 0.225]) {
      b.box('metal', x - 0.205, 0.07, 0.29, x + 0.205, 1.98, 0.31, [0.2, 0.25, 0.23]);
      for (let i = 0; i < 6; i++) {
        b.box('flat', x - 0.13, 1.62 + i * 0.045, 0.31, x + 0.13, 1.638 + i * 0.045, 0.312, DARK);
        if (i < 3) b.box('flat', x - 0.13, 0.28 + i * 0.045, 0.31, x + 0.13, 0.298 + i * 0.045, 0.312, DARK);
      }
      b.box('metal', x + 0.1, 1.02, 0.31, x + 0.14, 1.18, 0.34, [0.5, 0.5, 0.46]);
    }
  },
  vending: (b, m) => {
    m.glow('vending', () => signTexture('ALMOND\nWATER', '#bfe9e4', '#123c44', 256, 384, 'bold 54px Arial'), 0.75);
    b.box('metal', -0.5, 0, -0.37, 0.5, 1.95, 0.35, [0.07, 0.11, 0.14]);
    b.quad('glow:vending', [[-0.42, 0.72, 0.352], [0.2, 0.72, 0.352], [0.2, 1.82, 0.352], [-0.42, 1.82, 0.352]], [0, 0, 1]);
    b.box('flat', -0.38, 0.28, 0.35, 0.16, 0.5, 0.36, DARK);
    b.box('metal', 0.28, 0.9, 0.35, 0.42, 1.4, 0.37, [0.3, 0.3, 0.28]);
    b.box('flat', 0.32, 1.28, 0.37, 0.38, 1.3, 0.372, DARK);
  },
  cabinet: (b, m, rnd) => {
    b.box('metal', -0.27, 0, -0.32, 0.27, 1.35, 0.3, [0.24, 0.23, 0.18]);
    const open = rnd.chance(0.25) ? rnd.int(0, 2) : -1;
    for (let i = 0; i < 3; i++) {
      const y = 0.05 + i * 0.43;
      const z = i === open ? 0.52 : 0.315;
      b.box('metal', -0.25, y, 0.29, 0.25, y + 0.4, z, [0.28, 0.27, 0.21]);
      b.box('metal', -0.08, y + 0.27, z, 0.08, y + 0.31, z + 0.025, [0.55, 0.55, 0.5]);
      b.box('paint', -0.06, y + 0.14, z, 0.06, y + 0.2, z + 0.004, [0.7, 0.68, 0.55]);
    }
  },
  desk: (b, m, rnd) => {
    b.box('paint', -0.75, 0.72, -0.37, 0.75, 0.77, 0.37, BEIGE);
    b.box('paint', -0.73, 0, -0.35, -0.68, 0.72, 0.33, METAL);
    b.box('paint', 0.28, 0, -0.35, 0.73, 0.72, 0.33, METAL);
    for (let i = 0; i < 3; i++) b.box('metal', 0.43, 0.14 + i * 0.22, 0.33, 0.58, 0.17 + i * 0.22, 0.345, [0.5, 0.5, 0.46]);
    if (rnd.chance(0.65)) {
      b.box('paint', -0.45, 0.77, -0.3, 0.03, 1.19, -0.02, BEIGE);
      if (rnd.chance(0.12)) b.quad('screen', [[-0.41, 0.83, -0.017], [-0.01, 0.83, -0.017], [-0.01, 1.14, -0.017], [-0.41, 1.14, -0.017]], [0, 0, 1]);
      else b.box('metal', -0.41, 0.83, -0.02, -0.01, 1.14, -0.015, [0.012, 0.018, 0.016]);
      b.box('paint', -0.43, 0.77, 0.06, 0.02, 0.795, 0.23, [0.34, 0.31, 0.22]);
    }
    for (let i = rnd.int(0, 4); i > 0; i--) {
      const x = rnd.range(0.05, 0.45);
      const z = rnd.range(-0.25, 0.05);
      const y = 0.771 + i * 0.001;
      b.box('flat', x, y, z, x + 0.21, y + 0.001, z + 0.28, [0.7, 0.68, 0.56]);
    }
    if (rnd.chance(0.4)) cylinder(b, 'paint', rnd.range(0.55, 0.65), 0.82, 0.15, 0.045, 0.1, [0.3, 0.06, 0.04]);
  },
  wetsign: (b, m) => {
    m.glow('wet', () => signTexture('CAUTION\nWET FLOOR', '#d9b400', '#17120a', 256, 400, 'bold 40px Arial'), 0.16);
    b.quad('glow:wet', [[-0.16, 0, 0.19], [0.16, 0, 0.19], [0.14, 0.65, 0.01], [-0.14, 0.65, 0.01]], [0, 0.26, 0.96]);
    b.quad('glow:wet', [[0.16, 0, -0.19], [-0.16, 0, -0.19], [-0.14, 0.65, -0.01], [0.14, 0.65, -0.01]], [0, 0.26, -0.96]);
  },
  lonedoor: (b) => {
    const frame = [0.34, 0.28, 0.16];
    b.box('paint', -0.57, 0, -0.1, -0.48, 2.2, 0.1, frame);
    b.box('paint', 0.48, 0, -0.1, 0.57, 2.2, 0.1, frame);
    b.box('paint', -0.57, 2.11, -0.1, 0.57, 2.2, 0.1, frame);
    b.box('paint', -0.48, 0.01, -0.03, 0.48, 2.11, 0.03, WOOD);
    for (const y of [0.25, 1.25]) b.box('paint', -0.34, y, -0.038, 0.34, y + 0.7, 0.038, [0.17, 0.09, 0.036]);
    cylinder(b, 'metal', 0.36, 1.05, 0.065, 0.035, 0.07, [0.6, 0.45, 0.15], Math.PI / 2);
  },
  tv: (b) => {
    b.box('paint', -0.36, 0, -0.25, 0.36, 0.55, 0.25, WOOD.map((v) => v * 0.7));
    b.box('paint', -0.33, 0.56, -0.26, 0.33, 1.13, 0.22, DARK.map((v) => v * 3));
    b.quad('screen', [[-0.27, 0.63, 0.222], [0.15, 0.63, 0.222], [0.15, 1.06, 0.222], [-0.27, 1.06, 0.222]], [0, 0, 1]);
    for (const y of [0.72, 0.86]) cylinder(b, 'metal', 0.24, y, 0.23, 0.035, 0.03, [0.5, 0.5, 0.48], Math.PI / 2);
  },
  phone: (b) => {
    b.box('paint', -0.3, 0.68, -0.25, 0.3, 0.72, 0.25, WOOD);
    for (const x of [-0.26, 0.22]) b.box('paint', x, 0, -0.21, x + 0.04, 0.68, -0.17, WOOD);
    for (const x of [-0.26, 0.22]) b.box('paint', x, 0, 0.17, x + 0.04, 0.68, 0.21, WOOD);
    const red = [0.34, 0.022, 0.016];
    b.box('metal', -0.14, 0.72, -0.1, 0.14, 0.79, 0.12, red);
    cylinder(b, 'metal', 0, 0.8, 0.03, 0.065, 0.02, [0.62, 0.6, 0.5]);
    b.box('metal', -0.17, 0.83, -0.085, 0.17, 0.865, -0.035, red);
    for (const x of [-0.15, 0.15]) b.box('metal', x - 0.04, 0.79, -0.1, x + 0.04, 0.84, -0.02, red);
  },
  plant: (b, m, rnd) => {
    cylinder(b, 'paint', 0, 0.19, 0, 0.19, 0.38, [0.28, 0.11, 0.05]);
    for (let i = 0; i < 9; i++) {
      const rx = rnd.range(-0.4, 0.4);
      const rz = rnd.range(-0.4, 0.4);
      const h = rnd.range(0.4, 0.95);
      cylinder(b, 'paint', -Math.sin(rz) * h * 0.4, 0.38 + h / 2, Math.sin(rx) * h * 0.4, 0.008, h, [0.09, 0.065, 0.025], rx, rz);
    }
  },
  bucket: (b, m, rnd) => {
    cylinder(b, 'paint', 0, 0.16, 0, 0.17, 0.32, [0.55, 0.4, 0.04]);
    cylinder(b, 'flat', 0, 0.322, 0, 0.155, 0.004, [0.03, 0.025, 0.012]);
    if (rnd.chance(0.5)) cylinder(b, 'paint', 0.14, 0.62, 0, 0.017, 1.25, WOOD, 0, -0.24);
  },
  mattress: (b) => {
    b.box('paint', -0.47, 0, -0.95, 0.47, 0.17, 0.95, [0.42, 0.39, 0.3]);
    for (let i = -3; i <= 3; i++) b.box('flat', i * 0.12 - 0.012, 0.171, -0.95, i * 0.12 + 0.012, 0.173, 0.95, [0.12, 0.14, 0.18]);
    b.box('paint', -0.3, 0.17, -0.86, 0.3, 0.27, -0.5, [0.5, 0.47, 0.35]);
  },
  puddle: (b, m, rnd) => {
    const variant = rnd.int(0, 2);
    m.decal(`puddle${variant}`, () => puddleTexture(variant), 1.4);
    b.quad(`decal:puddle${variant}`, [[-0.8, 0.006, 0.7], [0.8, 0.006, 0.7], [0.8, 0.006, -0.7], [-0.8, 0.006, -0.7]], [0, 1, 0]);
  },
  barrel: (b, m, rnd) => {
    const c = rnd.pick([[0.04, 0.1, 0.16], [0.2, 0.07, 0.02], [0.1, 0.11, 0.08]]);
    cylinder(b, 'metal', 0, 0.47, 0, 0.3, 0.94, c);
    for (const y of [0.06, 0.32, 0.64, 0.9]) cylinder(b, 'metal', 0, y, 0, 0.312, 0.028, c.map((v) => v * 1.5));
  },
};

function puddleTexture(seed) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const rnd = mulberry32(seed * 999 + 3);
  for (let i = 0; i < 14; i++) {
    const x = rnd.range(70, 186);
    const y = rnd.range(70, 186);
    const r = rnd.range(25, 62);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(24,20,6,0.62)');
    g.addColorStop(0.75, 'rgba(24,20,6,0.45)');
    g.addColorStop(1, 'rgba(24,20,6,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// The builder's frame must already be set to the prop's position and rotation.
export function buildProp(builder, materials, type, seed) {
  BUILDERS[type](builder, materials, mulberry32(seed));
}
