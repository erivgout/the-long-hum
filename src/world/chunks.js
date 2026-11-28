// Streams the infinite floor in and out around the player and answers collision queries.
import { CELL, CHUNK, CHUNK_M, HEIGHT, WALL_T, DOOR_W, DOOR_H, EDGE, LIGHT_EVERY, VIEW_CHUNKS } from '../config.js';
import { floorDiv, mod, cellOf, cellKey } from './generator.js';
import { ZONES } from './zones.js';
import { propFootprint } from './propdefs.js';
import { buildProp, cylinder } from './props.js';
import { GeoBuilder, disposeGroup } from '../render/geobuilder.js';
import { writingTexture, signTexture } from '../render/textures.js';
import { wallFacing, wallFacesNear } from '../sim/spatial.js';
import { mulberry32, hashInt } from '../rng.js';

const T = WALL_T / 2;
const WHITE = [1, 1, 1];

const TRIM = {
  wallpaper: [0.2, 0.15, 0.05],
  wallpaperStain: [0.09, 0.07, 0.03],
  redpaper: [0.04, 0.012, 0.008],
  drywall: [0.05, 0.055, 0.06],
  tile: [0.12, 0.2, 0.2],
  concrete: [0.08, 0.07, 0.05],
};

// A flat sticker of size w x h on a wall face.
export function wallQuad(builder, mat, face, y, w, h, tilt = 0, lift = 0.016, color = WHITE) {
  const tx = face.nz;
  const tz = -face.nx;
  const ox = face.x + face.nx * lift;
  const oz = face.z + face.nz * lift;
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  const corner = (u, v) => {
    const ru = u * c - v * s;
    const rv = u * s + v * c;
    return [ox + tx * ru, y + rv, oz + tz * ru];
  };
  builder.quad(mat, [corner(-w / 2, -h / 2), corner(w / 2, -h / 2), corner(w / 2, h / 2), corner(-w / 2, h / 2)], [face.nx, 0, face.nz], color);
}

export class ChunkManager {
  constructor(scene, gen, materials, lightField) {
    this.scene = scene;
    this.gen = gen;
    this.materials = materials;
    this.lightField = lightField;
    this.loaded = new Map();
    this.collected = new Set();
    this.extraColliders = []; // story objects: {minX,minZ,maxX,maxZ}
  }

  update(px, pz, budget = 1) {
    const pcx = Math.floor(px / CHUNK_M);
    const pcz = Math.floor(pz / CHUNK_M);
    // Shadow rays reach one chunk past what is drawn, so write wall data a ring wider.
    const wallRing = VIEW_CHUNKS + 1;
    if (this.lastCenter !== cellKey(pcx, pcz)) {
      this.lastCenter = cellKey(pcx, pcz);
      for (let dz = -wallRing; dz <= wallRing; dz++) {
        for (let dx = -wallRing; dx <= wallRing; dx++) this.lightField.writeChunk(this.gen.chunk(pcx + dx, pcz + dz));
      }
      for (const [key, entry] of this.loaded) {
        if (Math.max(Math.abs(entry.chx - pcx), Math.abs(entry.chz - pcz)) > VIEW_CHUNKS) {
          disposeGroup(entry.group);
          this.loaded.delete(key);
        }
      }
      if (this.gen.cache.size > 600) {
        for (const [key, c] of this.gen.cache) {
          if (Math.max(Math.abs(c.chx - pcx), Math.abs(c.chz - pcz)) > 8) this.gen.cache.delete(key);
        }
      }
    }
    const missing = [];
    for (let dz = -VIEW_CHUNKS; dz <= VIEW_CHUNKS; dz++) {
      for (let dx = -VIEW_CHUNKS; dx <= VIEW_CHUNKS; dx++) {
        if (!this.loaded.has(cellKey(pcx + dx, pcz + dz))) missing.push([pcx + dx, pcz + dz, dx * dx + dz * dz]);
      }
    }
    missing.sort((a, b) => a[2] - b[2]);
    for (let i = 0; i < Math.min(budget, missing.length); i++) this.load(missing[i][0], missing[i][1]);
    return missing.length;
  }

  load(chx, chz) {
    const data = this.gen.chunk(chx, chz);
    const group = this.buildMesh(data);
    const items = new Map();
    for (const item of data.items) {
      if (this.collected.has(item.id)) continue;
      const mesh = this.buildItem(item);
      group.add(mesh);
      items.set(item.id, mesh);
    }
    this.scene.add(group);
    this.loaded.set(cellKey(chx, chz), { chx, chz, group, items });
  }

  rebuild(chx, chz) {
    const key = cellKey(chx, chz);
    const entry = this.loaded.get(key);
    if (!entry) return;
    disposeGroup(entry.group);
    this.loaded.delete(key);
    this.load(chx, chz);
  }

  // Keep a cell empty (a story object is about to sit there).
  reserve(cx, cz) {
    const key = cellKey(cx, cz);
    if (this.gen.reserved.has(key)) return;
    this.gen.reserved.add(key);
    this.rebuild(floorDiv(cx, CHUNK), floorDiv(cz, CHUNK));
  }

  // Knock out every wall around a cell.
  clearArea(cx, cz, r) {
    this.gen.addClearing(cx, cz, r);
    for (let z = floorDiv(cz - r - 1, CHUNK); z <= floorDiv(cz + r + 1, CHUNK); z++) {
      for (let x = floorDiv(cx - r - 1, CHUNK); x <= floorDiv(cx + r + 1, CHUNK); x++) {
        this.lightField.writeChunk(this.gen.chunk(x, z));
        this.rebuild(x, z);
      }
    }
  }

  buildItem(item) {
    const b = new GeoBuilder().frame(item.x, 0, item.z, 0);
    if (item.type === 'battery') {
      for (const [x, z] of [[-0.045, 0], [0.05, 0.03]]) {
        cylinder(b, 'metal', x, 0.04, z, 0.038, 0.17, [0.55, 0.36, 0.03], Math.PI / 2);
        cylinder(b, 'metal', x, 0.04, z + 0.092, 0.02, 0.016, [0.6, 0.6, 0.55], Math.PI / 2);
      }
    } else {
      cylinder(b, 'metal', 0, 0.12, 0, 0.055, 0.24, [0.55, 0.68, 0.68]);
      cylinder(b, 'paint', 0, 0.12, 0, 0.0565, 0.09, [0.75, 0.68, 0.42]);
      cylinder(b, 'metal', 0, 0.27, 0, 0.024, 0.065, [0.62, 0.74, 0.74]);
      cylinder(b, 'paint', 0, 0.31, 0, 0.027, 0.025, [0.06, 0.2, 0.34]);
    }
    return b.build(this.materials);
  }

  buildMesh(data) {
    const { gen, materials } = this;
    const b = new GeoBuilder();
    const zone = ZONES[data.zone];
    const x0 = data.chx * CHUNK;
    const z0 = data.chz * CHUNK;
    const rnd = mulberry32(hashInt(data.chx, data.chz, gen.seed, 40));

    for (let lz = 0; lz < CHUNK; lz++) {
      for (let lx = 0; lx < CHUNK; lx++) {
        const cx = x0 + lx;
        const cz = z0 + lz;
        const ax = cx * CELL;
        const az = cz * CELL;
        const bx = ax + CELL;
        const bz = az + CELL;
        b.frame();
        b.quad(zone.floor, [[ax, 0, bz], [bx, 0, bz], [bx, 0, az], [ax, 0, az]], [0, 1, 0]);
        b.quad(zone.ceil, [[ax, HEIGHT, az], [bx, HEIGHT, az], [bx, HEIGHT, bz], [ax, HEIGHT, bz]], [0, -1, 0]);
        if (zone.water) b.quad('water', [[ax, 0.055, bz], [bx, 0.055, bz], [bx, 0.055, az], [ax, 0.055, az]], [0, 1, 0]);

        const west = data.west[lz * CHUNK + lx];
        const north = data.north[lz * CHUNK + lx];
        if (west !== EDGE.OPEN) this.wall(b, true, cx, cz, west, gen.zoneAtCell(cx - 1, cz), zone, rnd);
        if (north !== EDGE.OPEN) this.wall(b, false, cx, cz, north, gen.zoneAtCell(cx, cz - 1), zone, rnd);
        this.post(b, cx, cz);
        if (gen.hasPillar(cx, cz)) this.pillar(b, cx, cz, zone);

        if (mod(cx, LIGHT_EVERY) === 0 && mod(cz, LIGHT_EVERY) === 0) this.panel(b, cx, cz);
        else if (rnd.chance(0.025)) this.vent(b, cx, cz, rnd);

        if (zone.pipes) this.pipes(b, cx, cz);
        if (rnd.chance(0.0035)) this.exitSign(b, cx, cz, rnd);
      }
    }

    for (const p of data.props) {
      if (gen.reserved.has(cellKey(p.cx, p.cz))) continue;
      b.frame(p.x, 0, p.z, p.rot);
      buildProp(b, materials, p.type, p.seed);
    }

    b.frame();
    for (const w of data.writings) {
      const key = `w:${w.text}`;
      materials.decal(key, () => writingTexture(w.text, { seed: w.text.length * 13 }));
      wallQuad(b, `decal:${key}`, wallFacing(w.cx, w.cz, w.side), w.h, 2.2, 0.55, w.tilt, 0.017);
    }
    return b.build(materials);
  }

  wall(b, vert, cx, cz, type, zoneOther, zoneSelf, rnd) {
    const line = (vert ? cx : cz) * CELL;
    const start = (vert ? cz : cx) * CELL + T;
    const end = start + CELL - WALL_T;
    const matPos = zoneSelf.wall; // face looking towards +axis
    const matNeg = zoneOther.wall;
    const faces = vert ? { px: matPos, nx: matNeg } : { pz: matPos, nz: matNeg };
    const piece = (a0, a1, y0, y1, ends) => {
      const skip = `py${y0 > 0 ? '' : 'ny'}${ends}`;
      if (vert) b.box(matPos, line - T, y0, a0, line + T, y1, a1, WHITE, skip, faces);
      else b.box(matPos, a0, y0, line - T, a1, y1, line + T, WHITE, skip, faces);
    };
    // Skirting board on both faces.
    const skirt = (a0, a1) => {
      for (const [sgn, mat] of [[1, matPos], [-1, matNeg]]) {
        const near = line + sgn * T;
        const far = line + sgn * (T + 0.014);
        const lo = Math.min(near, far);
        const hi = Math.max(near, far);
        const color = TRIM[mat];
        if (vert) b.box('paint', lo, 0, a0, hi, 0.11, a1, color, 'ny');
        else b.box('paint', a0, 0, lo, a1, 0.11, hi, color, 'ny');
      }
    };
    const lo = vert ? 'nz' : 'nx';
    const hi = vert ? 'pz' : 'px';
    if (type === EDGE.WALL) {
      piece(start, end, 0, HEIGHT, lo + hi);
      skirt(start, end);
      if (rnd.chance(0.09)) this.outlet(b, vert, line, start + rnd.range(0.5, 2.3), rnd.chance(0.5) ? 1 : -1, rnd);
    } else {
      const mid = (start + end) / 2;
      const d0 = mid - DOOR_W / 2;
      const d1 = mid + DOOR_W / 2;
      // `ends` lists faces to omit: keep the ones that line the opening.
      piece(start, d0, 0, HEIGHT, lo);
      piece(d1, end, 0, HEIGHT, hi);
      piece(d0, d1, DOOR_H, HEIGHT, lo + hi);
      skirt(start, d0 - 0.07);
      skirt(d1 + 0.07, end);
      const trim = TRIM[matPos].map((v) => v * 1.5);
      const jamb = (a0, a1, y0, y1) => {
        if (vert) b.box('paint', line - T - 0.02, y0, a0, line + T + 0.02, y1, a1, trim);
        else b.box('paint', a0, y0, line - T - 0.02, a1, y1, line + T + 0.02, trim);
      };
      jamb(d0 - 0.07, d0 + 0.005, 0, DOOR_H);
      jamb(d1 - 0.005, d1 + 0.07, 0, DOOR_H);
      jamb(d0 - 0.07, d1 + 0.07, DOOR_H - 0.005, DOOR_H + 0.08);
    }
  }

  // The square joint at a grid corner.
  post(b, vx, vz) {
    const { gen } = this;
    const up = gen.west(vx, vz - 1) !== EDGE.OPEN; // towards -z
    const down = gen.west(vx, vz) !== EDGE.OPEN; // towards +z
    const left = gen.north(vx - 1, vz) !== EDGE.OPEN;
    const right = gen.north(vx, vz) !== EDGE.OPEN;
    if (!(up || down || left || right)) return;
    const x = vx * CELL;
    const z = vz * CELL;
    const skip = `py ny ${right ? 'px' : ''} ${left ? 'nx' : ''} ${down ? 'pz' : ''} ${up ? 'nz' : ''}`;
    const mats = {
      px: gen.zoneAtCell(vx, down && !up ? vz - 1 : vz).wall,
      nx: gen.zoneAtCell(vx - 1, down && !up ? vz - 1 : vz).wall,
      pz: gen.zoneAtCell(right && !left ? vx - 1 : vx, vz).wall,
      nz: gen.zoneAtCell(right && !left ? vx - 1 : vx, vz - 1).wall,
    };
    b.box(mats.px, x - T, 0, z - T, x + T, HEIGHT, z + T, WHITE, skip, mats);
    const E = 0.014;
    if (!skip.includes('px')) b.box('paint', x + T, 0, z - T, x + T + E, 0.11, z + T, TRIM[mats.px], 'ny nx');
    if (!skip.includes('nx')) b.box('paint', x - T - E, 0, z - T, x - T, 0.11, z + T, TRIM[mats.nx], 'ny px');
    if (!skip.includes('pz')) b.box('paint', x - T, 0, z + T, x + T, 0.11, z + T + E, TRIM[mats.pz], 'ny nz');
    if (!skip.includes('nz')) b.box('paint', x - T, 0, z - T - E, x + T, 0.11, z - T, TRIM[mats.nz], 'ny pz');
  }

  pillar(b, vx, vz, zone) {
    const x = vx * CELL;
    const z = vz * CELL;
    b.box(zone.wall, x - 0.32, 0, z - 0.32, x + 0.32, HEIGHT, z + 0.32, WHITE, 'py ny');
    b.box('paint', x - 0.335, 0, z - 0.335, x + 0.335, 0.11, z + 0.335, TRIM[zone.wall], 'ny');
  }

  panel(b, cx, cz) {
    const x = (cx + 0.5) * CELL;
    const z = (cz + 0.5) * CELL;
    const y = HEIGHT - 0.012;
    const w = 0.6;
    const d = 0.3;
    const light = [cx / LIGHT_EVERY, cz / LIGHT_EVERY];
    b.quad('panel', [[x - w, y, z - d], [x + w, y, z - d], [x + w, y, z + d], [x - w, y, z + d]], [0, -1, 0], WHITE, [[0, 0], [1, 0], [1, 1], [0, 1]], light);
    const frame = [0.3, 0.29, 0.22];
    const fy = HEIGHT - 0.03;
    b.box('paint', x - w - 0.04, fy, z - d - 0.04, x + w + 0.04, HEIGHT, z - d, frame, 'py');
    b.box('paint', x - w - 0.04, fy, z + d, x + w + 0.04, HEIGHT, z + d + 0.04, frame, 'py');
    b.box('paint', x - w - 0.04, fy, z - d, x - w, HEIGHT, z + d, frame, 'py');
    b.box('paint', x + w, fy, z - d, x + w + 0.04, HEIGHT, z + d, frame, 'py');
  }

  vent(b, cx, cz, rnd) {
    const x = (cx + 0.5) * CELL + rnd.range(-0.6, 0.6);
    const z = (cz + 0.5) * CELL + rnd.range(-0.6, 0.6);
    b.box('metal', x - 0.28, HEIGHT - 0.018, z - 0.28, x + 0.28, HEIGHT, z + 0.28, [0.3, 0.29, 0.24], 'py');
    for (let i = -2; i <= 2; i++) b.box('flat', x - 0.22, HEIGHT - 0.021, z + i * 0.09 - 0.022, x + 0.22, HEIGHT - 0.018, z + i * 0.09 + 0.022, [0.01, 0.01, 0.008], 'py');
  }

  outlet(b, vert, line, along, sgn, rnd) {
    const a = line + sgn * T;
    const c = line + sgn * (T + 0.008);
    const lo = Math.min(a, c);
    const hi = Math.max(a, c);
    const y = rnd.chance(0.82) ? 0.32 : 1.25;
    const plate = [0.62, 0.57, 0.4];
    if (vert) b.box('paint', lo, y, along - 0.05, hi, y + 0.13, along + 0.05, plate);
    else b.box('paint', along - 0.05, y, lo, along + 0.05, y + 0.13, hi, plate);
    for (const dy of [0.03, 0.082]) {
      const s0 = line + sgn * (T + 0.008);
      const s1 = line + sgn * (T + 0.01);
      if (vert) b.box('flat', Math.min(s0, s1), y + dy, along - 0.02, Math.max(s0, s1), y + dy + 0.022, along + 0.02, [0.02, 0.018, 0.012]);
      else b.box('flat', along - 0.02, y + dy, Math.min(s0, s1), along + 0.02, y + dy + 0.022, Math.max(s0, s1), [0.02, 0.018, 0.012]);
    }
  }

  pipes(b, cx, cz) {
    const x = (cx + 0.5) * CELL;
    const z = (cz + 0.5) * CELL;
    if (mod(cz, 3) === 1) {
      cylinder(b, 'metal', x, HEIGHT - 0.2, z + 0.95, 0.085, CELL, [0.12, 0.08, 0.05], 0, Math.PI / 2);
      cylinder(b, 'metal', x, HEIGHT - 0.13, z + 1.18, 0.045, CELL, [0.2, 0.05, 0.03], 0, Math.PI / 2);
      cylinder(b, 'metal', x + 0.6, HEIGHT - 0.2, z + 0.95, 0.1, 0.09, [0.18, 0.15, 0.11], 0, Math.PI / 2);
    }
    if (mod(cx, 4) === 2) cylinder(b, 'metal', x - 0.9, HEIGHT - 0.09, z, 0.05, CELL, [0.1, 0.12, 0.1], Math.PI / 2);
  }

  // Exit signs that point nowhere useful.
  exitSign(b, cx, cz, rnd) {
    const arrow = rnd.pick(['← EXIT', 'EXIT →', 'EXIT', 'TIXE']);
    const key = `exit:${arrow}`;
    this.materials.glow(key, () => signTexture(arrow, '#0b3a1a', '#b8ffd0', 256, 112, 'bold 60px Arial'), 0.9);
    const x = (cx + 0.5) * CELL;
    const z = (cz + 0.5) * CELL + 0.7;
    b.box('metal', x - 0.31, 2.43, z - 0.035, x + 0.31, 2.71, z + 0.035, [0.1, 0.1, 0.09]);
    for (const sx of [-0.22, 0.22]) b.box('metal', x + sx - 0.008, 2.71, z - 0.008, x + sx + 0.008, HEIGHT, z + 0.008, [0.2, 0.2, 0.18]);
    b.quad(`glow:${key}`, [[x - 0.29, 2.45, z + 0.037], [x + 0.29, 2.45, z + 0.037], [x + 0.29, 2.69, z + 0.037], [x - 0.29, 2.69, z + 0.037]], [0, 0, 1]);
    b.quad(`glow:${key}`, [[x + 0.29, 2.45, z - 0.037], [x - 0.29, 2.45, z - 0.037], [x - 0.29, 2.69, z - 0.037], [x + 0.29, 2.69, z - 0.037]], [0, 0, -1]);
  }

  propBox(p) {
    const def = propFootprint(p.type);
    const w = (p.rot & 1 ? def.d : def.w) / 2;
    const d = (p.rot & 1 ? def.w : def.d) / 2;
    return { minX: p.x - w, maxX: p.x + w, minZ: p.z - d, maxZ: p.z + d };
  }

  // Props standing within `range` cells of a point.
  propsNear(x, z, range = 1) {
    const cx = cellOf(x);
    const cz = cellOf(z);
    const out = [];
    for (let chz = floorDiv(cz - range, CHUNK); chz <= floorDiv(cz + range, CHUNK); chz++) {
      for (let chx = floorDiv(cx - range, CHUNK); chx <= floorDiv(cx + range, CHUNK); chx++) {
        for (const p of this.gen.chunk(chx, chz).props) {
          if (Math.abs(p.cx - cx) <= range && Math.abs(p.cz - cz) <= range && !this.gen.reserved.has(cellKey(p.cx, p.cz))) out.push(p);
        }
      }
    }
    return out;
  }

  itemsNear(x, z) {
    const out = [];
    const chx = Math.floor(x / CHUNK_M);
    const chz = Math.floor(z / CHUNK_M);
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (const item of this.gen.chunk(chx + dx, chz + dz).items) {
          if (!this.collected.has(item.id) && Math.hypot(item.x - x, item.z - z) < 3) out.push(item);
        }
      }
    }
    return out;
  }

  collect(item) {
    this.collected.add(item.id);
    for (const entry of this.loaded.values()) {
      const mesh = entry.items.get(item.id);
      if (mesh) {
        disposeGroup(mesh);
        entry.items.delete(item.id);
      }
    }
  }

  colliders(x, z) {
    const { gen } = this;
    const out = [];
    const cx = cellOf(x);
    const cz = cellOf(z);
    const add = (minX, minZ, maxX, maxZ) => out.push({ minX, minZ, maxX, maxZ });
    for (let gz = cz - 1; gz <= cz + 2; gz++) {
      for (let gx = cx - 1; gx <= cx + 2; gx++) {
        const ax = gx * CELL;
        const az = gz * CELL;
        const w = gen.west(gx, gz);
        const n = gen.north(gx, gz);
        const mid = CELL / 2;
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
    for (const p of this.propsNear(x, z, 1)) {
      if (propFootprint(p.type).solid) out.push(this.propBox(p));
    }
    out.push(...this.extraColliders);
    return out;
  }

  wallFacesNear(x, z, minD, maxD) {
    return wallFacesNear(this.gen, x, z, minD, maxD);
  }

  disposeAll() {
    for (const entry of this.loaded.values()) disposeGroup(entry.group);
    this.loaded.clear();
    this.lastCenter = null;
  }
}
