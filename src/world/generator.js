// Pure data: which walls exist, what zone a chunk is in, what furniture sits where.
// Nothing here touches three.js, so it is cheap to query from AI, physics and audio.
import { CELL, CHUNK, EDGE, LIGHT_EVERY, LIGHT_SPACING, DOOR_W, DOOR_H, WALL_T } from '../config.js';
import { mulberry32, hashInt, hash01, valueNoise } from '../rng.js';
import { ZONES } from './zones.js';
import { propFootprint } from './propdefs.js';

export const floorDiv = (a, b) => Math.floor(a / b);
export const mod = (a, b) => ((a % b) + b) % b;
export const cellOf = (v) => Math.floor(v / CELL);
export const cellCenter = (c) => (c + 0.5) * CELL;
export const cellKey = (cx, cz) => `${cx},${cz}`;

const WRITINGS = [
  'IT COUNTS YOUR STEPS', 'HOLD STILL', 'DO NOT ANSWER', 'WHICH HAND DO YOU WRITE WITH',
  '14 INCHES', 'NOT THIS WAY', 'I WAS HERE BEFORE I WAS HERE', 'LIGHTS OFF',
  'ELLERY', 'SAME ROOM', 'KEEP YOUR NAME', 'MEASURE TWICE', 'THE EAST WALL',
  'ONLY AS GOOD AS THE NUMBERS',
];

export class Generator {
  constructor(seed) {
    this.seed = seed >>> 0;
    this.cache = new Map();
    this.reserved = new Set(); // cells that must stay free of props (story objects)
    this.clearings = []; // forced-open areas {cx, cz, r}
  }

  zoneKey(chx, chz) {
    const d = Math.hypot(chx, chz);
    if (d < 1.5) return 'lobby';
    const s = this.seed;
    // Region noise picks the zone; the first ring stays mostly familiar.
    const a = valueNoise(chx * 0.38, chz * 0.38, s + 11);
    const b = valueNoise(chx * 0.31 + 40, chz * 0.31 - 17, s + 29);
    const rare = hash01(floorDiv(chx, 2), floorDiv(chz, 2), s, 77);
    if (d > 4 && rare < 0.045) return 'red';
    if (a < 0.3) return b < 0.5 ? 'office' : 'pipes';
    if (a > 0.72) return b < 0.48 ? 'damp' : 'tiles';
    if (b < 0.26) return 'pillars';
    if (b > 0.76 && d > 2.2) return 'dark';
    return 'lobby';
  }

  zoneAtCell(cx, cz) {
    return ZONES[this.chunk(floorDiv(cx, CHUNK), floorDiv(cz, CHUNK)).zone];
  }

  zoneAt(x, z) {
    return this.zoneAtCell(cellOf(x), cellOf(z));
  }

  chunk(chx, chz) {
    const key = cellKey(chx, chz);
    let c = this.cache.get(key);
    if (!c) {
      c = this.generate(chx, chz);
      this.cache.set(key, c);
    }
    return c;
  }

  // west(cx,cz): the edge on the -x side of a cell. north: the -z side.
  west(cx, cz) {
    const c = this.chunk(floorDiv(cx, CHUNK), floorDiv(cz, CHUNK));
    return c.west[mod(cz, CHUNK) * CHUNK + mod(cx, CHUNK)];
  }

  north(cx, cz) {
    const c = this.chunk(floorDiv(cx, CHUNK), floorDiv(cz, CHUNK));
    return c.north[mod(cz, CHUNK) * CHUNK + mod(cx, CHUNK)];
  }

  // Edge crossed when stepping from a cell in direction (dx,dz).
  edgeBetween(cx, cz, dx, dz) {
    if (dx === 1) return this.west(cx + 1, cz);
    if (dx === -1) return this.west(cx, cz);
    if (dz === 1) return this.north(cx, cz + 1);
    return this.north(cx, cz);
  }

  generate(chx, chz) {
    const zoneName = this.zoneKey(chx, chz);
    const zone = ZONES[zoneName];
    const rnd = mulberry32(hashInt(chx, chz, this.seed, 1));
    const west = new Uint8Array(CHUNK * CHUNK);
    const north = new Uint8Array(CHUNK * CHUNK);
    const N = CHUNK;
    // Local line indices 1..N-1 are internal. Index 0 is the shared border we own.
    const setW = (x, z, v) => { if (x > 0 && x < N && z >= 0 && z < N) west[z * N + x] = v; };
    const setN = (x, z, v) => { if (z > 0 && z < N && x >= 0 && x < N) north[z * N + x] = v; };

    for (let i = 0; i < zone.segments; i++) {
      const vertical = rnd.chance(0.5);
      const line = rnd.int(1, N - 1);
      const start = rnd.int(0, N - 1);
      const len = rnd.int(1, zoneName === 'pipes' ? 6 : 4);
      for (let k = 0; k < len; k++) {
        const v = rnd.chance(0.09) ? EDGE.DOOR : EDGE.WALL;
        if (vertical) setW(line, start + k, v);
        else setN(start + k, line, v);
      }
    }

    for (let i = 0; i < zone.rooms; i++) {
      const w = rnd.int(2, 4);
      const h = rnd.int(2, 3);
      const x0 = rnd.int(0, N - w);
      const z0 = rnd.int(0, N - h);
      // Clear the inside so a room reads as a room.
      for (let z = z0; z < z0 + h; z++) for (let x = x0 + 1; x < x0 + w; x++) setW(x, z, 0);
      for (let z = z0 + 1; z < z0 + h; z++) for (let x = x0; x < x0 + w; x++) setN(x, z, 0);
      const ring = [];
      for (let z = z0; z < z0 + h; z++) ring.push(['w', x0, z], ['w', x0 + w, z]);
      for (let x = x0; x < x0 + w; x++) ring.push(['n', x, z0], ['n', x, z0 + h]);
      const doors = rnd.int(1, 3);
      const doorAt = new Set();
      for (let d = 0; d < doors; d++) doorAt.add(rnd.int(0, ring.length - 1));
      ring.forEach(([t, x, z], idx) => {
        const v = doorAt.has(idx) ? EDGE.DOOR : EDGE.WALL;
        if (t === 'w') setW(x, z, v); else setN(x, z, v);
      });
    }

    // Borders: random walls, but at least two guaranteed openings per side.
    for (const [arr, salt] of [[west, 2], [north, 3]]) {
      const br = mulberry32(hashInt(chx, chz, this.seed, salt));
      const open1 = br.int(0, 3);
      const open2 = br.int(4, 7);
      for (let i = 0; i < N; i++) {
        let v = br.chance(zone.border) ? EDGE.WALL : EDGE.OPEN;
        if (v === EDGE.WALL && br.chance(0.08)) v = EDGE.DOOR;
        if (i === open1 || i === open2) v = br.chance(0.2) ? EDGE.DOOR : EDGE.OPEN;
        if (salt === 2) arr[i * N] = v; else arr[i] = v;
      }
    }

    if (chx === 0 && chz === 0) {
      // Spawn room: open enough to look around, closed enough to feel lost.
      for (let z = 2; z <= 4; z++) for (let x = 3; x <= 4; x++) setW(x, z, 0);
      for (let z = 3; z <= 4; z++) for (let x = 2; x <= 4; x++) setN(x, z, 0);
    }

    for (const cl of this.clearings) {
      for (let z = 0; z < N; z++) {
        for (let x = 0; x < N; x++) {
          const gx = chx * N + x;
          const gz = chz * N + z;
          if (Math.abs(gz - cl.cz) <= cl.r && gx > cl.cx - cl.r && gx <= cl.cx + cl.r) west[z * N + x] = 0;
          if (Math.abs(gx - cl.cx) <= cl.r && gz > cl.cz - cl.r && gz <= cl.cz + cl.r) north[z * N + x] = 0;
        }
      }
    }

    this.connect(west, north, rnd);

    const chunk = { chx, chz, zone: zoneName, west, north, props: [], writings: [], items: [] };
    this.populate(chunk, zone);
    return chunk;
  }

  // Union-find over the chunk: knock through walls until every cell can be reached.
  // Together with the border openings this keeps the whole infinite floor connected.
  connect(west, north, rnd) {
    const N = CHUNK;
    const parent = Array.from({ length: N * N }, (_, i) => i);
    const find = (i) => {
      while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; }
      return i;
    };
    const union = (a, b) => { parent[find(a)] = find(b); };
    const walls = [];
    for (let z = 0; z < N; z++) {
      for (let x = 0; x < N; x++) {
        const i = z * N + x;
        if (x > 0) { if (west[i] === EDGE.WALL) walls.push([west, i, i - 1]); else union(i, i - 1); }
        if (z > 0) { if (north[i] === EDGE.WALL) walls.push([north, i, i - N]); else union(i, i - N); }
      }
    }
    for (let i = walls.length - 1; i > 0; i--) {
      const j = rnd.int(0, i);
      [walls[i], walls[j]] = [walls[j], walls[i]];
    }
    for (const [arr, i, other] of walls) {
      if (find(i) !== find(other)) {
        arr[i] = rnd.chance(0.35) ? EDGE.DOOR : EDGE.OPEN;
        union(i, other);
      }
    }
  }

  populate(chunk, zone) {
    const { chx, chz, west, north } = chunk;
    const N = CHUNK;
    const rnd = mulberry32(hashInt(chx, chz, this.seed, 4));
    const spawnArea = chx === 0 && chz === 0;
    for (let z = 0; z < N; z++) {
      for (let x = 0; x < N; x++) {
        const cx = chx * N + x;
        const cz = chz * N + z;
        if (spawnArea && x >= 1 && x <= 5 && z >= 1 && z <= 5) continue;
        // Walls on this cell's sides that live in this chunk (far sides only if internal).
        const sides = [];
        if (west[z * N + x] === EDGE.WALL) sides.push(0);
        if (north[z * N + x] === EDGE.WALL) sides.push(1);
        if (x < N - 1 && west[z * N + x + 1] === EDGE.WALL) sides.push(2);
        if (z < N - 1 && north[(z + 1) * N + x] === EDGE.WALL) sides.push(3);

        let placed = false;
        for (const [type, chance] of Object.entries(zone.props)) {
          if (!rnd.chance(chance)) continue;
          const prop = this.placeProp(type, cx, cz, sides, rnd);
          if (prop) { chunk.props.push(prop); placed = true; break; }
        }

        if (sides.length && rnd.chance(0.0045)) {
          chunk.writings.push({ cx, cz, side: rnd.pick(sides), text: rnd.pick(WRITINGS), tilt: rnd.range(-0.06, 0.06), h: rnd.range(1.2, 1.85) });
        }

        if (!placed && !spawnArea) {
          const r = rnd();
          if (r < 0.0065) chunk.items.push({ id: `b:${cx},${cz}`, type: 'battery', x: cellCenter(cx) + rnd.range(-0.8, 0.8), z: cellCenter(cz) + rnd.range(-0.8, 0.8), rot: rnd() * 6.28 });
          else if (r < 0.0105) chunk.items.push({ id: `a:${cx},${cz}`, type: 'water', x: cellCenter(cx) + rnd.range(-0.8, 0.8), z: cellCenter(cz) + rnd.range(-0.8, 0.8), rot: rnd() * 6.28 });
        }
      }
    }
  }

  placeProp(type, cx, cz, sides, rnd) {
    const def = propFootprint(type);
    const x = cellCenter(cx);
    const z = cellCenter(cz);
    if (def.wall) {
      if (!sides.length) return null;
      const side = rnd.pick(sides);
      const inset = CELL / 2 - WALL_T / 2 - def.d / 2 - 0.02;
      const slide = rnd.range(-0.5, 0.5);
      // rot turns the prop so its front (+z local) faces into the room.
      if (side === 0) return { type, cx, cz, x: x - inset, z: z + slide, rot: 1, seed: rnd.int(0, 1e6) };
      if (side === 1) return { type, cx, cz, x: x + slide, z: z - inset, rot: 0, seed: rnd.int(0, 1e6) };
      if (side === 2) return { type, cx, cz, x: x + inset, z: z + slide, rot: 3, seed: rnd.int(0, 1e6) };
      return { type, cx, cz, x: x + slide, z: z + inset, rot: 2, seed: rnd.int(0, 1e6) };
    }
    return { type, cx, cz, x: x + rnd.range(-0.35, 0.35), z: z + rnd.range(-0.35, 0.35), rot: rnd.int(0, 3), seed: rnd.int(0, 1e6) };
  }

  // Forget cached chunks (used after adding a clearing).
  invalidate(chx, chz) {
    this.cache.delete(cellKey(chx, chz));
  }

  // Knock out every wall around a cell and forget the affected chunks.
  addClearing(cx, cz, r) {
    this.clearings.push({ cx, cz, r });
    for (let z = floorDiv(cz - r - 1, CHUNK); z <= floorDiv(cz + r + 1, CHUNK); z++) {
      for (let x = floorDiv(cx - r - 1, CHUNK); x <= floorDiv(cx + r + 1, CHUNK); x++) this.invalidate(x, z);
    }
  }

  hasPillar(vx, vz) {
    const zone = this.zoneAtCell(vx, vz);
    if (!zone.pillars) return false;
    if (mod(vx, 2) !== 1 || mod(vz, 2) !== 1) return false;
    if (mod(vx, CHUNK) === 0 || mod(vz, CHUNK) === 0) return false;
    return hash01(vx, vz, this.seed, 9) < zone.pillars;
  }

  lightInfo(lx, lz) {
    const cx = lx * LIGHT_EVERY;
    const cz = lz * LIGHT_EVERY;
    const zone = this.zoneAtCell(cx, cz);
    const r = hash01(lx, lz, this.seed, 5);
    const r2 = hash01(lx, lz, this.seed, 6);
    const spawn = lx >= 1 && lx <= 2 && lz >= 1 && lz <= 2;
    let state = 'steady';
    if (!spawn) {
      if (r < zone.dead) state = 'dead';
      else if (r < zone.dead + zone.flicker * (1 - zone.dead)) state = 'flicker';
    }
    return {
      x: lx * LIGHT_SPACING + CELL / 2,
      z: lz * LIGHT_SPACING + CELL / 2,
      color: zone.light,
      power: zone.power * (0.86 + r2 * 0.28),
      state,
      phase: r2 * 1000,
    };
  }

  // True when a straight segment at height y crosses no wall.
  lineOfSight(ax, az, bx, bz, y = 1.6) {
    let cx = cellOf(ax);
    let cz = cellOf(az);
    const ex = cellOf(bx);
    const ez = cellOf(bz);
    const dx = bx - ax;
    const dz = bz - az;
    const sx = dx > 0 ? 1 : -1;
    const sz = dz > 0 ? 1 : -1;
    const tdx = dx === 0 ? Infinity : Math.abs(CELL / dx);
    const tdz = dz === 0 ? Infinity : Math.abs(CELL / dz);
    let tx = dx === 0 ? Infinity : ((cx + (sx > 0 ? 1 : 0)) * CELL - ax) / dx;
    let tz = dz === 0 ? Infinity : ((cz + (sz > 0 ? 1 : 0)) * CELL - az) / dz;
    for (let i = 0; i < 80 && (cx !== ex || cz !== ez); i++) {
      let type;
      let along;
      if (tx < tz) {
        if (tx > 1) break;
        type = this.west(sx > 0 ? cx + 1 : cx, cz);
        along = (az + dz * tx) / CELL - cz;
        cx += sx;
        tx += tdx;
      } else {
        if (tz > 1) break;
        type = this.north(cx, sz > 0 ? cz + 1 : cz);
        along = (ax + dx * tz) / CELL - cx;
        cz += sz;
        tz += tdz;
      }
      if (type === EDGE.WALL) return false;
      if (type === EDGE.DOOR && (Math.abs(along - 0.5) * CELL > DOOR_W / 2 || y > DOOR_H)) return false;
    }
    return true;
  }
}
