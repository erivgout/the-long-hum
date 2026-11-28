// Places pages in the infinite floor, drives the recorder signal, and raises the exit.
import * as THREE from 'three';
import { CHUNK, HEIGHT, STORY_PAGES, LIGHT_SPACING, CELL } from '../config.js';
import { cellOf, cellKey, floorDiv } from '../world/generator.js';
import { GeoBuilder, disposeGroup } from '../render/geobuilder.js';
import { cylinder } from '../world/props.js';
import { paperTexture, signTexture } from '../render/textures.js';
import { PAGES } from './script.js';
import { PAGE_DISTANCE, EXIT_DISTANCE, pageDelay, pickStorySpot, facingRot } from '../sim/events.js';

export class Story {
  constructor(game) {
    this.game = game;
    this.target = null;
    this.delay = 0;
    this.beepTimer = 0;
    this.signal = 0;
  }

  reset(delay = 3) {
    this.removeTarget();
    this.delay = delay;
    this.signal = 0;
  }

  removeTarget() {
    const t = this.target;
    if (!t) return;
    const { world, gen } = this.game;
    disposeGroup(t.group);
    const i = world.extraColliders.indexOf(t.collider);
    if (i >= 0) world.extraColliders.splice(i, 1);
    gen.reserved.delete(cellKey(t.cx, t.cz));
    this.target = null;
  }

  // Make sure there is always a working lamp over something important.
  lightUp(x, z) {
    const lx = Math.round((x - CELL / 2) / LIGHT_SPACING);
    const lz = Math.round((z - CELL / 2) / LIGHT_SPACING);
    this.game.lights.info(lx, lz).state = 'steady';
  }

  spawnPage() {
    const g = this.game;
    const index = g.state.stage;
    this.placePage(index, pickStorySpot(g.gen, g.localView(), PAGE_DISTANCE[index]));
  }

  placePage(index, spot) {
    const g = this.game;
    this.removeTarget();
    g.world.reserve(spot.cx, spot.cz);
    const page = PAGES[index];
    const { x, z } = spot;
    const b = new GeoBuilder().frame(x, 0, z, 0);
    const wood = [0.16, 0.085, 0.034];
    b.box('paint', -0.34, 0.66, -0.28, 0.34, 0.71, 0.28, wood);
    for (const sx of [-0.29, 0.25]) for (const sz of [-0.23, 0.19]) b.box('paint', sx, 0, sz, sx + 0.04, 0.66, sz + 0.04, wood);
    if (page.kind === 'tape') {
      b.box('metal', -0.2, 0.71, -0.13, 0.2, 0.8, 0.13, [0.09, 0.09, 0.1]);
      b.box('paint', -0.13, 0.801, -0.07, 0.13, 0.806, 0.05, [0.55, 0.5, 0.34]);
      for (const sx of [-0.065, 0.065]) cylinder(b, 'flat', sx, 0.808, -0.005, 0.03, 0.006, [0.01, 0.01, 0.01]);
      g.materials.glow('led', () => signTexture('', '#ff2a14', '#ff2a14', 8, 8), 2.6);
      b.box('glow:led', 0.13, 0.801, 0.08, 0.16, 0.815, 0.105, [1, 1, 1]);
    } else {
      const key = `page${index % 3}`;
      g.materials.decal(key, () => paperTexture(index % 3));
      b.quad(`decal:${key}`, [[-0.15, 0.716, 0.19], [0.13, 0.716, 0.2], [0.14, 0.716, -0.17], [-0.14, 0.716, -0.18]], [0, 1, 0]);
      cylinder(b, 'paint', 0.24, 0.72, 0.02, 0.008, 0.2, [0.7, 0.45, 0.03], Math.PI / 2);
    }
    const group = b.build(g.materials);
    g.scene.add(group);
    const collider = { minX: x - 0.34, maxX: x + 0.34, minZ: z - 0.28, maxZ: z + 0.28 };
    g.world.extraColliders.push(collider);
    this.lightUp(x, z);
    this.target = { type: 'page', x, z, cx: spot.cx, cz: spot.cz, group, collider };
  }

  spawnExit() {
    const g = this.game;
    const view = g.localView();
    const spot = pickStorySpot(g.gen, view, EXIT_DISTANCE);
    this.placeExit(spot, facingRot(spot, view));
    g.entity.vanish('quiet');
  }

  placeExit(spot, rot) {
    const g = this.game;
    this.removeTarget();
    g.world.clearArea(spot.cx, spot.cz, 1);
    // The whole clearing is kept free of furniture.
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) g.gen.reserved.add(cellKey(spot.cx + dx, spot.cz + dz));
    for (let dz = -1; dz <= 1; dz += 2) for (let dx = -1; dx <= 1; dx += 2) g.world.rebuild(floorDiv(spot.cx + dx, CHUNK), floorDiv(spot.cz + dz, CHUNK));

    const { x, z } = spot;
    const b = new GeoBuilder().frame(x, 0, z, rot);
    const frame = [0.5, 0.47, 0.36];
    b.box('paint', -0.68, 0, -0.13, -0.54, 2.46, 0.13, frame);
    b.box('paint', 0.54, 0, -0.13, 0.68, 2.46, 0.13, frame);
    b.box('paint', -0.68, 2.34, -0.13, 0.68, 2.46, 0.13, frame);
    b.box('paint', -0.54, 0.02, -0.04, 0.54, 2.34, 0.04, [0.09, 0.14, 0.12]);
    cylinder(b, 'metal', 0.4, 1.08, 0.085, 0.045, 0.08, [0.75, 0.62, 0.25], Math.PI / 2);
    g.materials.glow('seam', () => signTexture('', '#fff6dc', '#fff6dc', 8, 8), 3.4);
    for (const [x0, y0, x1, y1] of [[-0.545, 0.02, -0.525, 2.34], [0.525, 0.02, 0.545, 2.34], [-0.545, 2.315, 0.545, 2.34], [-0.545, 0.005, 0.545, 0.03]]) {
      b.box('glow:seam', x0, y0, 0.041, x1, y1, 0.047, [1, 1, 1], 'nz');
    }
    g.materials.glow('plate', () => signTexture('SUITE 6B', '#c9b78a', '#1d150a', 256, 72, 'bold 42px Georgia'), 0.5);
    b.quad('glow:plate', [[-0.24, 1.66, 0.05], [0.24, 1.66, 0.05], [0.24, 1.8, 0.05], [-0.24, 1.8, 0.05]], [0, 0, 1]);
    const group = b.build(g.materials);
    g.scene.add(group);
    const half = rot & 1 ? { x: 0.14, z: 0.68 } : { x: 0.68, z: 0.14 };
    const collider = { minX: x - half.x, maxX: x + half.x, minZ: z - half.z, maxZ: z + half.z };
    g.world.extraColliders.push(collider);
    this.lightUp(x, z);
    this.target = { type: 'exit', x, z, cx: spot.cx, cz: spot.cz, group, collider, followTimer: 6, darkTimer: 8 };
    g.audio.swell();
    g.audio.creak({ x, y: 1.5, z });
  }

  // The player read or took the current page.
  completePage() {
    const g = this.game;
    this.removeTarget();
    g.state.stage++;
    if (g.state.stage >= 2) g.state.ruleKnown = true;
    this.delay = pageDelay(g.state.stage);
    g.director.onPage(g.state.stage);
    g.save();
  }

  // 0..1: how strong the recorder reads, given where you are facing.
  strength() {
    const t = this.target;
    if (!t) return 0;
    const { player } = this.game;
    const dx = t.x - player.pos.x;
    const dz = t.z - player.pos.z;
    const d = Math.hypot(dx, dz) || 1;
    const f = player.heading();
    const facing = ((dx * f.x + dz * f.z) / d + 1) / 2;
    const near = Math.max(0, 1 - d / 65);
    if (d < 4) return 0.85 + facing * 0.15;
    return Math.min(1, 0.04 + facing ** 3 * 0.64 + near * 0.32);
  }

  update(dt, scanning) {
    const g = this.game;
    if (g.mp) {
      // The server decides where things are; this only keeps the recorder working.
      if (this.target) this.lightUp(this.target.x, this.target.z);
    } else if (!this.target) {
      this.delay -= dt;
      if (this.delay <= 0 && !g.entity.active) {
        if (g.state.stage >= STORY_PAGES) this.spawnExit();
        else this.spawnPage();
        if (g.state.stage > 0) g.ui.toast(this.target.type === 'exit' ? 'The recorder is screaming.' : 'The recorder is picking something up.', 4);
      }
    } else {
      const t = this.target;
      const d = Math.hypot(t.x - g.player.pos.x, t.z - g.player.pos.z);
      if (t.type === 'page' && d > 95) {
        // Wandered too far: the signal drifts back within reach.
        this.removeTarget();
        this.delay = 2;
      } else if (t.type === 'exit') this.updateFinale(dt, t, d);
    }

    this.signal += (this.strength() - this.signal) * (1 - Math.exp(-dt * 7));
    if (scanning) {
      this.beepTimer -= dt;
      if (this.beepTimer <= 0) {
        if (this.target) {
          this.beepTimer = 1.05 - this.signal * 0.96;
          g.audio.beep(520 + this.signal * 900, 0.028, 0.035);
        } else this.beepTimer = 9;
      }
    } else this.beepTimer = 0;
  }

  updateFinale(dt, t, d) {
    const g = this.game;
    const { player, entity, lights, audio } = g;
    // The floor goes dark behind you, one bank at a time.
    t.darkTimer -= dt;
    if (t.darkTimer <= 0 && d < 34) {
      t.darkTimer = 2.6;
      const ux = (player.pos.x - t.x) / (d || 1);
      const uz = (player.pos.z - t.z) / (d || 1);
      const back = 9 + Math.random() * 4;
      const x = player.pos.x + ux * back;
      const z = player.pos.z + uz * back;
      lights.dim({ x, z, radius: 8, level: 0.03, duration: 40 });
      audio.thud({ x, y: 2.8, z }, 0.7);
    }
    t.followTimer -= dt;
    if (t.followTimer <= 0 && !entity.active) {
      const spot = entity.findSpot(player, { min: 12, max: 20, minAngle: 1.9 });
      if (spot) entity.appear(spot, 'finale', { mode: 'walk' });
      t.followTimer = 5;
    }
    this.lightUp(t.x, t.z);
  }

  interactPoint() {
    const t = this.target;
    if (!t) return null;
    return new THREE.Vector3(t.x, t.type === 'exit' ? Math.min(1.4, HEIGHT) : 0.76, t.z);
  }
}
