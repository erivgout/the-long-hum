// Getting around the way a person would: planning only with walls that have been
// seen, assuming unexplored space is open, and re-planning on finding out otherwise.
import { CELL, CHUNK, EDGE, PLAYER } from '../src/config.js';
import { cellOf, cellCenter, cellKey, floorDiv } from '../src/world/generator.js';
import { collidersNear } from '../src/sim/colliders.js';

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const SIGHT_CELLS = 7;
const STEP = 0.3; // spacing of the fine walking grid
const CLEARANCE = PLAYER.radius + 0.03;
const INTERESTING = new Set(['locker', 'vending', 'phone']);

// A small binary heap keyed on `f`.
class Heap {
  constructor() { this.items = []; }
  get size() { return this.items.length; }
  push(node) {
    const a = this.items;
    a.push(node);
    for (let i = a.length - 1; i > 0;) {
      const p = (i - 1) >> 1;
      if (a[p].f <= a[i].f) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      for (let i = 0; ;) {
        let m = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c].f < a[m].f) m = c;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

// What this player has had a chance to see.
export class Memory {
  constructor() {
    this.seen = new Set(); // cells
    this.visits = new Map(); // cell -> times walked through
    this.things = new Map(); // id -> {id, kind, x, z, prop?}
    this.counters = {};
    this.blocked = new Map(); // edge key -> expiry, learned by bumping into things
    this.lastCell = null;
  }

  name(kind, key) {
    for (const t of this.things.values()) if (t.key === key) return t;
    this.counters[kind] = (this.counters[kind] ?? 0) + 1;
    const thing = { id: `${kind}-${this.counters[kind]}`, kind, key };
    this.things.set(thing.id, thing);
    return thing;
  }

  note(gen, collected, cx, cz) {
    const key = cellKey(cx, cz);
    if (this.seen.has(key)) return;
    this.seen.add(key);
    const chunk = gen.chunk(floorDiv(cx, CHUNK), floorDiv(cz, CHUNK));
    for (const p of chunk.props) {
      if (p.cx !== cx || p.cz !== cz || !INTERESTING.has(p.type)) continue;
      Object.assign(this.name(p.type, `${p.type}:${key}`), { x: p.x, z: p.z, cx, cz, prop: p });
    }
    for (const item of chunk.items) {
      if (item.cx === undefined && item.id.slice(2) !== key) continue;
      if (collected.has(item.id)) continue;
      const kind = item.type === 'battery' ? 'battery' : 'water';
      Object.assign(this.name(kind, item.id), { x: item.x, z: item.z, cx, cz, itemId: item.id });
    }
  }

  // Remember every nearby cell there is a clear line to.
  observe(gen, collected, x, z) {
    const px = cellOf(x);
    const pz = cellOf(z);
    this.note(gen, collected, px, pz);
    const here = cellKey(px, pz);
    if (here !== this.lastCell) {
      this.lastCell = here;
      this.visits.set(here, (this.visits.get(here) ?? 0) + 1);
    }
    for (let dz = -SIGHT_CELLS; dz <= SIGHT_CELLS; dz++) {
      for (let dx = -SIGHT_CELLS; dx <= SIGHT_CELLS; dx++) {
        const cx = px + dx;
        const cz = pz + dz;
        if (dx * dx + dz * dz > SIGHT_CELLS * SIGHT_CELLS || this.seen.has(cellKey(cx, cz))) continue;
        if (gen.lineOfSight(x, z, cellCenter(cx), cellCenter(cz), 1.6)) this.note(gen, collected, cx, cz);
      }
    }
  }

  knows(cx, cz) {
    return this.seen.has(cellKey(cx, cz));
  }

  edgeKnown(cx, cz, dx, dz) {
    return this.knows(cx, cz) || this.knows(cx + dx, cz + dz);
  }

  block(cx, cz, nx, nz, seconds) {
    const until = Date.now() + seconds * 1000;
    this.blocked.set(`${cx},${cz}>${nx},${nz}`, until);
    this.blocked.set(`${nx},${nz}>${cx},${cz}`, until);
  }

  isBlocked(cx, cz, nx, nz) {
    return (this.blocked.get(`${cx},${cz}>${nx},${nz}`) ?? 0) > Date.now();
  }
}

// Cell-level route over what is known. Returns cell centres, nearest-possible if unreachable.
export function route(gen, memory, from, to, limit = 5000) {
  const sx = cellOf(from.x);
  const sz = cellOf(from.z);
  const gx = cellOf(to.x);
  const gz = cellOf(to.z);
  const h = (x, z) => Math.abs(x - gx) + Math.abs(z - gz);
  const start = { x: sx, z: sz, g: 0, f: h(sx, sz), parent: null };
  const open = new Heap();
  open.push(start);
  const best = new Map([[cellKey(sx, sz), 0]]);
  let closest = start;
  for (let n = 0; n < limit && open.size; n++) {
    const cur = open.pop();
    if (h(cur.x, cur.z) < h(closest.x, closest.z)) closest = cur;
    if (cur.x === gx && cur.z === gz) { closest = cur; break; }
    for (const [dx, dz] of DIRS) {
      const nx = cur.x + dx;
      const nz = cur.z + dz;
      const known = memory.edgeKnown(cur.x, cur.z, dx, dz);
      if (known && gen.edgeBetween(cur.x, cur.z, dx, dz) === EDGE.WALL) continue;
      if (memory.isBlocked(cur.x, cur.z, nx, nz)) continue;
      const key = cellKey(nx, nz);
      // Guessing costs a little; so does going round in circles.
      const g = cur.g + (known ? 1 : 1.15) + Math.min(1.5, (memory.visits.get(key) ?? 0) * 0.12);
      if (best.has(key) && best.get(key) <= g) continue;
      best.set(key, g);
      open.push({ x: nx, z: nz, g, f: g + h(nx, nz), parent: cur });
    }
  }
  const path = [];
  for (let node = closest; node && node.parent; node = node.parent) path.push({ x: cellCenter(node.x), z: cellCenter(node.z), cx: node.x, cz: node.z });
  return path.reverse();
}

// Fine walk around furniture to anywhere satisfying `done`, guided by `aim`.
export function walkable(gen, extra, from, aim, done, { limit = 2600, reach = 14 } = {}) {
  const cache = new Map();
  const solidsAt = (x, z) => {
    const key = cellKey(cellOf(x), cellOf(z));
    let list = cache.get(key);
    if (!list) cache.set(key, list = collidersNear(gen, x, z, extra));
    return list;
  };
  const free = (x, z) => !solidsAt(x, z).some((b) => {
    const dx = x - Math.max(b.minX, Math.min(x, b.maxX));
    const dz = z - Math.max(b.minZ, Math.min(z, b.maxZ));
    return dx * dx + dz * dz < CLEARANCE * CLEARANCE;
  });
  const at = (i, j) => ({ x: from.x + i * STEP, z: from.z + j * STEP });
  const h = (p) => Math.hypot(p.x - aim.x, p.z - aim.z) / STEP;
  const open = new Heap();
  open.push({ i: 0, j: 0, g: 0, f: h(from), parent: null });
  const best = new Map([['0,0', 0]]);
  const max = Math.ceil(reach / STEP);
  for (let n = 0; n < limit && open.size; n++) {
    const cur = open.pop();
    const p = at(cur.i, cur.j);
    if (done(p)) {
      const path = [];
      for (let node = cur; node && node.parent; node = node.parent) path.push(at(node.i, node.j));
      return smooth(free, from, path.reverse());
    }
    for (let di = -1; di <= 1; di++) {
      for (let dj = -1; dj <= 1; dj++) {
        if (!di && !dj) continue;
        const i = cur.i + di;
        const j = cur.j + dj;
        if (Math.abs(i) > max || Math.abs(j) > max) continue;
        const q = at(i, j);
        if (!free(q.x, q.z)) continue;
        // No cutting corners.
        if (di && dj && (!free(q.x - di * STEP, q.z) || !free(q.x, q.z - dj * STEP))) continue;
        const g = cur.g + (di && dj ? 1.414 : 1);
        const key = `${i},${j}`;
        if (best.has(key) && best.get(key) <= g) continue;
        best.set(key, g);
        open.push({ i, j, g, f: g + h(q), parent: cur });
      }
    }
  }
  return null;
}

// Drop waypoints that can be walked past in a straight line.
function smooth(free, from, path) {
  const clear = (a, b) => {
    const len = Math.hypot(b.x - a.x, b.z - a.z);
    for (let d = 0.15; d < len; d += 0.15) {
      if (!free(a.x + ((b.x - a.x) * d) / len, a.z + ((b.z - a.z) * d) / len)) return false;
    }
    return true;
  };
  const out = [];
  let anchor = from;
  for (let i = 0; i < path.length; i++) {
    if (i === path.length - 1 || !clear(anchor, path[i + 1])) {
      out.push(path[i]);
      anchor = path[i];
    }
  }
  return out;
}

// Turns "get to there" into a stream of waypoints.
export class Navigator {
  constructor(gen, memory) {
    this.gen = gen;
    this.memory = memory;
    this.reset();
  }

  reset() {
    this.path = [];
    this.timer = 0;
    this.next = null;
    this.progress = null;
    this.failures = 0;
  }

  // goal: {x, z, radius, sight}. Returns the point to steer at, or null on arrival.
  steer(dt, pos, goal, extra) {
    const near = Math.hypot(goal.x - pos.x, goal.z - pos.z);
    const arrived = (p) => Math.hypot(goal.x - p.x, goal.z - p.z) <= goal.radius
      && (!goal.sight || this.gen.lineOfSight(p.x, p.z, goal.x, goal.z, 1.2));
    if (arrived(pos)) return null;

    this.timer -= dt;
    // Notice being stuck: no real movement for a while means something is in the way.
    if (!this.progress) this.progress = { x: pos.x, z: pos.z, t: 0 };
    this.progress.t += dt;
    if (this.progress.t > 1.6) {
      if (Math.hypot(pos.x - this.progress.x, pos.z - this.progress.z) < 0.35 && this.next) {
        const cx = cellOf(pos.x);
        const cz = cellOf(pos.z);
        const n = this.next;
        if (n.cx !== cx || n.cz !== cz) this.memory.block(cx, cz, n.cx, n.cz, 25);
        this.failures++;
        this.path = [];
        this.timer = 0;
      } else this.failures = Math.max(0, this.failures - 1);
      this.progress = { x: pos.x, z: pos.z, t: 0 };
    }

    while (this.path.length && Math.hypot(this.path[0].x - pos.x, this.path[0].z - pos.z) < 0.28) this.path.shift();
    if (this.timer <= 0 || !this.path.length) {
      this.timer = 0.8;
      this.path = this.plan(pos, goal, near, arrived, extra);
      while (this.path.length && Math.hypot(this.path[0].x - pos.x, this.path[0].z - pos.z) < 0.28) this.path.shift();
    }
    return this.path[0] ?? { x: goal.x, z: goal.z };
  }

  plan(pos, goal, near, arrived, extra) {
    const cells = route(this.gen, this.memory, pos, goal);
    if (near < 7) {
      const direct = walkable(this.gen, extra, pos, goal, arrived);
      if (direct?.length) {
        this.next = cells[0] ?? null;
        return direct;
      }
    }
    // Walk a couple of cells along the route, going round whatever is in them.
    for (let ahead = Math.min(2, cells.length - 1); ahead >= 0; ahead--) {
      const w = cells[ahead];
      if (!w) break;
      const path = walkable(this.gen, extra, pos, w, (p) => Math.hypot(p.x - w.x, p.z - w.z) < (ahead ? 0.9 : 0.6), { reach: 10 });
      if (path?.length) {
        this.next = cells[0];
        return path;
      }
    }
    if (cells[0]) {
      this.memory.block(cellOf(pos.x), cellOf(pos.z), cells[0].cx, cells[0].cz, 20);
      this.failures++;
    }
    return [];
  }
}
