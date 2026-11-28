// Every surface is painted at load time, so the game ships with no image files.
import * as THREE from 'three';
import { mulberry32, hash01 } from '../rng.js';

const SIZE = 512;

// Tileable value noise: lattice coordinates wrap at `period`.
function tnoise(u, v, period, seed) {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const w = (n) => ((n % period) + period) % period;
  const a = hash01(w(ix), w(iy), seed);
  const b = hash01(w(ix + 1), w(iy), seed);
  const c = hash01(w(ix), w(iy + 1), seed);
  const d = hash01(w(ix + 1), w(iy + 1), seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(u, v, period, seed, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += tnoise(u, v, period << i, seed + i * 31) * amp;
    norm += amp;
    amp *= 0.5;
  }
  return sum / norm;
}

function toTexture(canvas, { repeat = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

function paint(fn, size = SIZE) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const out = [0, 0, 0];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      fn(x / size, y / size, out, x, y);
      const i = (y * size + x) * 4;
      img.data[i] = out[0];
      img.data[i + 1] = out[1];
      img.data[i + 2] = out[2];
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return toTexture(canvas);
}

const set = (out, rgb, k) => { out[0] = rgb[0] * k; out[1] = rgb[1] * k; out[2] = rgb[2] * k; };
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function wallpaper(base, stripe, stainAmount, seed) {
  return paint((u, v, out, x, y) => {
    const grain = hash01(x, y, seed) - 0.5;
    const paper = fbm(u, v, 24, seed + 1, 3) - 0.5;
    const col = (u * 12) % 1;
    // Pinstripes and a faded chevron motif between them.
    let m = 0;
    if (col < 0.07 || (col > 0.13 && col < 0.16)) m = 1;
    const cu = Math.abs(((u * 12) % 1) - 0.58);
    const cv = (v * 18 + cu * 1.6) % 1;
    if (cu < 0.24 && cv < 0.13) m = Math.max(m, 0.65);
    const k = 1 + paper * 0.16 + grain * 0.07;
    out[0] = (base[0] + (stripe[0] - base[0]) * m) * k;
    out[1] = (base[1] + (stripe[1] - base[1]) * m) * k;
    out[2] = (base[2] + (stripe[2] - base[2]) * m) * k;
    const blot = clamp01((fbm(u, v, 4, seed + 7, 5) - 0.56) * 7) * stainAmount;
    const drip = clamp01((fbm(u, v * 0.0 + fbm(u, v, 3, seed + 9) * 0.2, 32, seed + 8, 2) - 0.6) * 5) * clamp01(fbm(u, v, 5, seed + 10) * 2 - 0.8) * stainAmount;
    const s = clamp01(blot * 0.55 + drip * 0.45);
    out[0] *= 1 - s * 0.38;
    out[1] *= 1 - s * 0.47;
    out[2] *= 1 - s * 0.6;
  });
}

function carpet(base, wet, seed) {
  return paint((u, v, out, x, y) => {
    const fibre = hash01(x >> 1, y >> 1, seed) - 0.5;
    const speck = hash01(x, y, seed + 3);
    const clump = fbm(u, v, 48, seed + 1, 3) - 0.5;
    const wear = fbm(u, v, 5, seed + 2, 4) - 0.5;
    let k = 1 + fibre * 0.34 + clump * 0.4 + wear * 0.22;
    if (speck > 0.975) k *= 1.3;
    if (speck < 0.03) k *= 0.66;
    set(out, base, k);
    if (wet) {
      const w = clamp01((fbm(u, v, 4, seed + 5, 5) - 0.5) * 8);
      out[0] *= 1 - w * 0.5;
      out[1] *= 1 - w * 0.46;
      out[2] *= 1 - w * 0.52;
    }
  });
}

// Drop ceiling: 2x2 acoustic panels per texture tile.
function ceilingTiles(base, stain, seed) {
  return paint((u, v, out, x, y) => {
    const gx = (u * 2) % 1;
    const gy = (v * 2) % 1;
    const edge = Math.min(gx, 1 - gx, gy, 1 - gy);
    let k = 1 + (fbm(u, v, 64, seed, 2) - 0.5) * 0.18 + (hash01(x, y, seed) - 0.5) * 0.07;
    if (hash01(x >> 1, y >> 1, seed + 4) > 0.955) k *= 0.76;
    if (edge < 0.012) k = 0.6;
    else if (edge < 0.022) k *= 1.12;
    set(out, base, k);
    const s = clamp01((fbm(u, v, 3, seed + 6, 5) - 0.55) * 7) * stain;
    out[0] *= 1 - s * 0.3;
    out[1] *= 1 - s * 0.45;
    out[2] *= 1 - s * 0.62;
  });
}

function squareTiles(base, grout, count, seed) {
  return paint((u, v, out, x, y) => {
    const tx = u * count;
    const ty = v * count;
    const gx = tx % 1;
    const gy = ty % 1;
    const edge = Math.min(gx, 1 - gx, gy, 1 - gy);
    const tone = 1 + (hash01(Math.floor(tx), Math.floor(ty), seed) - 0.5) * 0.12;
    if (edge < 0.025) set(out, grout, 1 + (hash01(x, y, seed) - 0.5) * 0.15);
    else set(out, base, tone * (1 + (fbm(u, v, 12, seed + 2) - 0.5) * 0.1) * (edge < 0.06 ? 0.93 : 1));
    const grime = clamp01((fbm(u, v, 5, seed + 8, 4) - 0.6) * 6);
    set(out, out, 1 - grime * 0.18);
  });
}

function concrete(base, seed, blockLines) {
  return paint((u, v, out, x, y) => {
    let k = 1 + (fbm(u, v, 8, seed, 5) - 0.5) * 0.5 + (hash01(x, y, seed) - 0.5) * 0.12;
    if (hash01(x >> 1, y >> 1, seed + 1) > 0.985) k *= 0.65;
    if (blockLines) {
      const row = Math.floor(v * 6);
      const gy = (v * 6) % 1;
      const gx = (u * 3 + (row % 2) * 0.5) % 1;
      if (gy < 0.03 || gx < 0.015) k *= 0.68;
    }
    set(out, base, k);
    const s = clamp01((fbm(u, v, 3, seed + 9, 4) - 0.57) * 6);
    set(out, out, 1 - s * 0.28);
  });
}

function drywall(seed) {
  return paint((u, v, out, x, y) => {
    let k = 1 + (fbm(u, v, 96, seed, 2) - 0.5) * 0.11 + (fbm(u, v, 4, seed + 2, 4) - 0.5) * 0.12 + (hash01(x, y, seed) - 0.5) * 0.05;
    const seam = Math.abs(u - 0.5);
    if (seam < 0.002) k *= 0.88;
    set(out, [172, 170, 156], k);
  });
}

// Neutral grain used on props; vertex colours tint it.
function grime(seed) {
  return paint((u, v, out, x, y) => {
    const scratch = tnoise(u, v * 0.1 + u * 0.03, 80, seed + 3);
    const k = 218 * (1 + (fbm(u, v, 10, seed, 4) - 0.5) * 0.36 + (hash01(x, y, seed) - 0.5) * 0.08 + (scratch - 0.5) * 0.1);
    out[0] = out[1] = out[2] = k;
  }, 256);
}

export function createTextures() {
  return {
    wallpaper: wallpaper([190, 170, 88], [148, 125, 52], 0.22, 101),
    wallpaperStain: wallpaper([158, 142, 76], [122, 106, 48], 0.9, 202),
    redpaper: wallpaper([124, 44, 36], [86, 26, 22], 0.4, 303),
    carpet: carpet([138, 116, 60], false, 11),
    carpetBlue: carpet([66, 76, 92], false, 12),
    carpetWet: carpet([106, 94, 44], true, 13),
    carpetRed: carpet([88, 30, 26], false, 14),
    ceiling: ceilingTiles([188, 178, 142], 0.05, 21),
    ceilingStain: ceilingTiles([156, 146, 112], 0.6, 22),
    tile: squareTiles([186, 208, 200], [100, 116, 110], 8, 31),
    tileFloor: squareTiles([132, 170, 168], [70, 92, 92], 6, 32),
    tileCeil: squareTiles([188, 202, 196], [128, 140, 136], 4, 33),
    concrete: concrete([128, 120, 106], 41, true),
    concreteFloor: concrete([88, 82, 72], 42, false),
    concreteCeil: concrete([86, 78, 66], 43, false),
    drywall: drywall(51),
    grime: grime(61),
  };
}

// Hand-scrawled graffiti and chalk marks, drawn on transparent canvases.
export function writingTexture(text, { color = '#2b1d10', seed = 1 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const rnd = mulberry32(seed);
  let px = 96;
  const font = () => `${px}px "Ink Free", "Segoe Print", "Comic Sans MS", cursive`;
  ctx.font = font();
  while (ctx.measureText(text).width > 960 && px > 30) { px -= 4; ctx.font = font(); }
  ctx.textBaseline = 'middle';
  let x = (1024 - ctx.measureText(text).width) / 2;
  for (const ch of text) {
    ctx.save();
    const w = ctx.measureText(ch).width;
    ctx.translate(x + w / 2, 128 + rnd.range(-9, 9));
    ctx.rotate(rnd.range(-0.09, 0.09));
    ctx.fillStyle = color;
    for (let k = 0; k < 3; k++) {
      ctx.globalAlpha = 0.45;
      ctx.fillText(ch, -w / 2 + rnd.range(-2, 2), rnd.range(-2, 2));
    }
    ctx.restore();
    x += w;
  }
  return toTexture(canvas, { repeat: false });
}

export function chalkTexture(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const rnd = mulberry32(kind.length * 77 + 5);
  ctx.strokeStyle = '#f4f1e4';
  ctx.lineCap = 'round';
  const stroke = (x1, y1, x2, y2) => {
    for (let k = 0; k < 7; k++) {
      ctx.globalAlpha = 0.32;
      ctx.lineWidth = rnd.range(2, 6);
      ctx.beginPath();
      ctx.moveTo(x1 + rnd.range(-4, 4), y1 + rnd.range(-4, 4));
      ctx.quadraticCurveTo((x1 + x2) / 2 + rnd.range(-7, 7), (y1 + y2) / 2 + rnd.range(-7, 7), x2 + rnd.range(-4, 4), y2 + rnd.range(-4, 4));
      ctx.stroke();
    }
  };
  if (kind === 'left' || kind === 'right') {
    const f = kind === 'left' ? -1 : 1;
    stroke(128 - 80 * f, 128, 128 + 80 * f, 128);
    stroke(128 + 80 * f, 128, 128 + 34 * f, 86);
    stroke(128 + 80 * f, 128, 128 + 34 * f, 170);
  } else if (kind === 'up') {
    stroke(128, 208, 128, 48);
    stroke(128, 48, 86, 94);
    stroke(128, 48, 170, 94);
  } else if (kind === 'tally') {
    for (let i = 0; i < 4; i++) stroke(62 + i * 42, 66, 58 + i * 42, 190);
    stroke(36, 170, 220, 88);
  } else if (kind === 'measure') {
    stroke(48, 40, 48, 220);
    for (let i = 0; i < 10; i++) stroke(48, 40 + i * 20, i % 3 === 0 ? 108 : 82, 40 + i * 20);
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = '#f4f1e4';
    ctx.font = '38px "Ink Free", "Segoe Print", cursive';
    ctx.fillText('you?', 122, 52);
  } else {
    stroke(62, 62, 194, 194);
    stroke(194, 62, 62, 194);
  }
  return toTexture(canvas, { repeat: false });
}

export function signTexture(text, bg, fg, w = 256, h = 128, font = 'bold 72px Arial') {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = fg;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = text.split('\n');
  lines.forEach((l, i) => ctx.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * (h / (lines.length + 0.6))));
  return toTexture(canvas, { repeat: false });
}

export function paperTexture(seed) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  const rnd = mulberry32(seed);
  ctx.fillStyle = '#e9e1c4';
  ctx.fillRect(0, 0, 128, 176);
  ctx.strokeStyle = '#3a3226';
  ctx.lineWidth = 1.5;
  for (let y = 22; y < 160; y += 10) {
    ctx.beginPath();
    let x = 12;
    ctx.moveTo(x, y);
    const end = rnd.range(70, 116);
    while (x < end) { x += rnd.range(2, 5); ctx.lineTo(x, y + rnd.range(-2.5, 2)); }
    ctx.stroke();
  }
  return toTexture(canvas, { repeat: false });
}
