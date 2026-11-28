// Questions about the maze that both the browser and the multiplayer server need to ask.
// Nothing in src/sim or src/entity/brain.js may touch three.js or the DOM.
import { CELL, CHUNK, WALL_T, EDGE } from '../config.js';
import { cellOf, cellCenter, cellKey, floorDiv } from '../world/generator.js';
import { propFootprint } from '../world/propdefs.js';
import { hash01 } from '../rng.js';

const T = WALL_T / 2;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export const headingOf = (yaw) => ({ x: -Math.sin(yaw), z: -Math.cos(yaw) });

export function wallFacing(cx, cz, side) {
  // Centre point on a cell's wall face, plus the normal pointing back into the cell.
  const x = (cx + 0.5) * CELL;
  const z = (cz + 0.5) * CELL;
  if (side === 0) return { x: cx * CELL + T, z, nx: 1, nz: 0 };
  if (side === 1) return { x, z: cz * CELL + T, nx: 0, nz: 1 };
  if (side === 2) return { x: (cx + 1) * CELL - T, z, nx: -1, nz: 0 };
  return { x, z: (cz + 1) * CELL - T, nx: 0, nz: -1 };
}

export function wallFacesNear(gen, x, z, minD, maxD) {
  const cx = cellOf(x);
  const cz = cellOf(z);
  const r = Math.ceil(maxD / CELL);
  const out = [];
  for (let gz = cz - r; gz <= cz + r; gz++) {
    for (let gx = cx - r; gx <= cx + r; gx++) {
      const d = Math.hypot((gx + 0.5) * CELL - x, (gz + 0.5) * CELL - z);
      if (d < minD || d > maxD) continue;
      const sides = [gen.west(gx, gz), gen.north(gx, gz), gen.west(gx + 1, gz), gen.north(gx, gz + 1)];
      sides.forEach((type, side) => {
        if (type === EDGE.WALL) out.push({ cx: gx, cz: gz, side, ...wallFacing(gx, gz, side), roll: hash01(gx, gz, side) });
      });
    }
  }
  return out;
}

// A cell with no furniture in it, safe to drop a person or an object into.
export function isClearCell(gen, cx, cz) {
  if (gen.reserved.has(cellKey(cx, cz))) return true;
  return !gen.chunk(floorDiv(cx, CHUNK), floorDiv(cz, CHUNK)).props
    .some((p) => p.cx === cx && p.cz === cz && propFootprint(p.type).solid);
}

// A cell centre in a ring around `who` ({x, z, yaw}). `visible` asks for clear sight lines.
export function findSpot(gen, who, { min, max, visible = null, minAngle = 0, maxAngle = Math.PI, tries = 260, clear = false }) {
  const f = headingOf(who.yaw);
  for (let i = 0; i < tries; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = min + Math.random() * (max - min);
    const cx = cellOf(who.x + Math.cos(a) * d);
    const cz = cellOf(who.z + Math.sin(a) * d);
    const x = cellCenter(cx);
    const z = cellCenter(cz);
    const dx = x - who.x;
    const dz = z - who.z;
    const dist = Math.hypot(dx, dz);
    if (dist < min * 0.85 || dist > max * 1.15) continue;
    const angle = Math.acos(Math.max(-1, Math.min(1, (dx * f.x + dz * f.z) / (dist || 1))));
    if (angle < minAngle || angle > maxAngle) continue;
    if (clear && !isClearCell(gen, cx, cz)) continue;
    if (visible !== null && gen.lineOfSight(who.x, who.z, x, z, 1.9) !== visible) continue;
    return { x, z, cx, cz };
  }
  return null;
}

// Is the point in front of `who` with nothing in the way?
export function inView(gen, who, x, z) {
  const dx = x - who.x;
  const dz = z - who.z;
  const d = Math.hypot(dx, dz) || 1;
  const f = headingOf(who.yaw);
  if ((dx * f.x + dz * f.z) / d < 0.35) return false;
  return gen.lineOfSight(who.x, who.z, x, z);
}

// A* across the maze grid. Returns a list of cell-centre waypoints.
export function findPath(gen, ax, az, bx, bz, limit = 900) {
  const sx = cellOf(ax);
  const sz = cellOf(az);
  const gx = cellOf(bx);
  const gz = cellOf(bz);
  const h = (x, z) => Math.abs(x - gx) + Math.abs(z - gz);
  const start = { x: sx, z: sz, g: 0, f: h(sx, sz), parent: null };
  const open = [start];
  const best = new Map([[cellKey(sx, sz), 0]]);
  let closest = start;
  for (let n = 0; n < limit && open.length; n++) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
    const cur = open.splice(bi, 1)[0];
    if (h(cur.x, cur.z) < h(closest.x, closest.z)) closest = cur;
    if (cur.x === gx && cur.z === gz) { closest = cur; break; }
    for (const [dx, dz] of DIRS) {
      if (gen.edgeBetween(cur.x, cur.z, dx, dz) === EDGE.WALL) continue;
      const nx = cur.x + dx;
      const nz = cur.z + dz;
      const g = cur.g + 1;
      const key = cellKey(nx, nz);
      if (best.has(key) && best.get(key) <= g) continue;
      best.set(key, g);
      open.push({ x: nx, z: nz, g, f: g + h(nx, nz), parent: cur });
    }
  }
  const path = [];
  for (let node = closest; node && node.parent; node = node.parent) path.push({ x: cellCenter(node.x), z: cellCenter(node.z) });
  return path.reverse();
}
