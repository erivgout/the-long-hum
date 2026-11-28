// What a body bumps into. Shared by the browser and the headless (MCP) player,
// so both move through exactly the same world.
import { CELL, CHUNK, WALL_T, DOOR_W, EDGE } from '../config.js';
import { floorDiv, cellOf, cellKey } from '../world/generator.js';
import { propFootprint } from '../world/propdefs.js';

const T = WALL_T / 2;

export function propBox(p) {
  const def = propFootprint(p.type);
  const w = (p.rot & 1 ? def.d : def.w) / 2;
  const d = (p.rot & 1 ? def.w : def.d) / 2;
  return { minX: p.x - w, maxX: p.x + w, minZ: p.z - d, maxZ: p.z + d };
}

// Props standing within `range` cells of a point.
export function propsNear(gen, x, z, range = 1) {
  const cx = cellOf(x);
  const cz = cellOf(z);
  const out = [];
  for (let chz = floorDiv(cz - range, CHUNK); chz <= floorDiv(cz + range, CHUNK); chz++) {
    for (let chx = floorDiv(cx - range, CHUNK); chx <= floorDiv(cx + range, CHUNK); chx++) {
      for (const p of gen.chunk(chx, chz).props) {
        if (Math.abs(p.cx - cx) <= range && Math.abs(p.cz - cz) <= range && !gen.reserved.has(cellKey(p.cx, p.cz))) out.push(p);
      }
    }
  }
  return out;
}

export function collidersNear(gen, x, z, extra = []) {
  const out = [];
  const cx = cellOf(x);
  const cz = cellOf(z);
  const add = (minX, minZ, maxX, maxZ) => out.push({ minX, minZ, maxX, maxZ });
  const mid = CELL / 2;
  for (let gz = cz - 1; gz <= cz + 2; gz++) {
    for (let gx = cx - 1; gx <= cx + 2; gx++) {
      const ax = gx * CELL;
      const az = gz * CELL;
      const w = gen.west(gx, gz);
      const n = gen.north(gx, gz);
      if (w === EDGE.WALL) add(ax - T, az - T, ax + T, az + CELL + T);
      else if (w === EDGE.DOOR) {
        add(ax - T, az - T, ax + T, az + mid - DOOR_W / 2);
        add(ax - T, az + mid + DOOR_W / 2, ax + T, az + CELL + T);
      }
      if (n === EDGE.WALL) add(ax - T, az - T, ax + CELL + T, az + T);
      else if (n === EDGE.DOOR) {
        add(ax - T, az - T, ax + mid - DOOR_W / 2, az + T);
        add(ax + mid + DOOR_W / 2, az - T, ax + CELL + T, az + T);
      }
      if (gen.hasPillar(gx, gz)) add(ax - 0.32, az - 0.32, ax + 0.32, az + 0.32);
    }
  }
  for (const p of propsNear(gen, x, z, 1)) {
    if (propFootprint(p.type).solid) out.push(propBox(p));
  }
  out.push(...extra);
  return out;
}

const box = (x, z, halfX, halfZ) => ({ minX: x - halfX, maxX: x + halfX, minZ: z - halfZ, maxZ: z + halfZ });

// Story objects that appear during play.
export const pageCollider = ({ x, z }) => box(x, z, 0.34, 0.28);
export const phoneCollider = ({ x, z }) => box(x, z, 0.3, 0.25);
export const doorCollider = ({ x, z }, rot) => (rot & 1 ? box(x, z, 0.14, 0.68) : box(x, z, 0.68, 0.14));
