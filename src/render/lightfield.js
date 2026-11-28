// The CPU side of the lighting: two small wrap-around textures the world shader reads.
//  - lights: one RGB texel per ceiling panel (colour * current brightness)
//  - walls:  one texel per cell (west edge type, north edge type) for shadows and occlusion
import * as THREE from 'three';
import { CHUNK, LIGHT_TEX, WALL_TEX, LIGHT_SPACING, CELL, VIEW_CHUNKS } from '../config.js';
import { mod } from '../world/generator.js';

export class LightField {
  constructor(gen) {
    this.gen = gen;
    this.lightData = new Float32Array(LIGHT_TEX * LIGHT_TEX * 4);
    this.lightTex = new THREE.DataTexture(this.lightData, LIGHT_TEX, LIGHT_TEX, THREE.RGBAFormat, THREE.FloatType);
    this.lightTex.minFilter = this.lightTex.magFilter = THREE.NearestFilter;
    this.lightTex.needsUpdate = true;
    this.wallData = new Uint8Array(WALL_TEX * WALL_TEX * 4);
    this.wallTex = new THREE.DataTexture(this.wallData, WALL_TEX, WALL_TEX, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.wallTex.minFilter = this.wallTex.magFilter = THREE.NearestFilter;
    this.wallTex.needsUpdate = true;
    this.infos = new Map();
    this.dimmers = [];
    this.master = 1;
    this.reduceFlashing = false;
    this.time = 0;
  }

  writeChunk(chunk) {
    for (let z = 0; z < CHUNK; z++) {
      for (let x = 0; x < CHUNK; x++) {
        const gx = chunk.chx * CHUNK + x;
        const gz = chunk.chz * CHUNK + z;
        const i = (mod(gz, WALL_TEX) * WALL_TEX + mod(gx, WALL_TEX)) * 4;
        this.wallData[i] = chunk.west[z * CHUNK + x];
        this.wallData[i + 1] = chunk.north[z * CHUNK + x];
      }
    }
    this.wallTex.needsUpdate = true;
  }

  info(lx, lz) {
    const key = `${lx},${lz}`;
    let v = this.infos.get(key);
    if (!v) {
      v = this.gen.lightInfo(lx, lz);
      this.infos.set(key, v);
    }
    return v;
  }

  // Temporarily override brightness around a point. level 0 = out.
  // ramp: seconds to fade in. flicker: stutter instead of a clean fade.
  dim({ x, z, radius, level = 0, duration = 4, ramp = 0.05, flicker = false, delay = 0, tint = null }) {
    const d = { x, z, radius, level, ramp, flicker, tint, start: this.time + delay, end: this.time + delay + duration };
    this.dimmers.push(d);
    return d;
  }

  clearDimmers() {
    this.dimmers.length = 0;
  }

  // Brightness multiplier of a single lamp right now.
  intensity(info, t) {
    let k = 1;
    if (info.state === 'dead') k = 0;
    else if (info.state === 'flicker') {
      const slow = Math.sin(t * 0.7 + info.phase) + Math.sin(t * 1.9 + info.phase * 3.1);
      if (this.reduceFlashing) k = 0.72 + 0.12 * slow * 0.5;
      else if (slow > 0.9) k = Math.sin(t * 43 + info.phase) * Math.sin(t * 27.3 + info.phase * 2) > 0 ? 1 : 0.12;
    }
    return k;
  }

  update(t, px, pz) {
    this.time = t;
    this.dimmers = this.dimmers.filter((d) => t < d.end);
    const span = (VIEW_CHUNKS + 1) * CHUNK * CELL;
    const r = Math.ceil(span / LIGHT_SPACING);
    const plx = Math.floor(px / LIGHT_SPACING);
    const plz = Math.floor(pz / LIGHT_SPACING);
    for (let lz = plz - r; lz <= plz + r; lz++) {
      for (let lx = plx - r; lx <= plx + r; lx++) {
        const info = this.info(lx, lz);
        let k = this.intensity(info, t) * info.power * this.master;
        let cr = info.color[0];
        let cg = info.color[1];
        let cb = info.color[2];
        for (const d of this.dimmers) {
          if (t < d.start) continue;
          const dist = Math.hypot(info.x - d.x, info.z - d.z);
          if (dist > d.radius) continue;
          const fadeIn = Math.min(1, (t - d.start) / d.ramp);
          const fadeOut = Math.min(1, (d.end - t) / 0.4);
          let w = Math.min(fadeIn, fadeOut);
          if (d.flicker && !this.reduceFlashing && w > 0.05) {
            w *= Math.sin(t * 37 + info.phase) * Math.sin(t * 23 + info.phase * 5) > -0.2 ? 1 : 0.2;
          }
          if (d.tint) {
            cr += (d.tint[0] - cr) * w;
            cg += (d.tint[1] - cg) * w;
            cb += (d.tint[2] - cb) * w;
          } else {
            k *= 1 + (d.level - 1) * w;
          }
        }
        const i = (mod(lz, LIGHT_TEX) * LIGHT_TEX + mod(lx, LIGHT_TEX)) * 4;
        this.lightData[i] = cr * k;
        this.lightData[i + 1] = cg * k;
        this.lightData[i + 2] = cb * k;
        this.lightData[i + 3] = k;
      }
    }
    this.lightTex.needsUpdate = true;
    if (this.infos.size > 6000) this.infos.clear();
  }

  brightness(lx, lz) {
    return this.lightData[(mod(lz, LIGHT_TEX) * LIGHT_TEX + mod(lx, LIGHT_TEX)) * 4 + 3];
  }

  // How lit a spot on the floor is (0..1), respecting walls. Drives fear and hum volume.
  levelAt(x, z) {
    const bx = Math.round((x - CELL / 2) / LIGHT_SPACING);
    const bz = Math.round((z - CELL / 2) / LIGHT_SPACING);
    let sum = 0;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const info = this.info(bx + dx, bz + dz);
        const d = Math.hypot(info.x - x, info.z - z);
        if (d > 8) continue;
        const b = this.brightness(bx + dx, bz + dz);
        if (b <= 0.01) continue;
        if (!this.gen.lineOfSight(x, z, info.x, info.z, 2.6)) continue;
        sum += (b * (1 - d / 8)) / (1 + d * d * 0.06);
      }
    }
    return Math.min(1, sum * 1.4);
  }

  dispose() {
    this.lightTex.dispose();
    this.wallTex.dispose();
  }
}
