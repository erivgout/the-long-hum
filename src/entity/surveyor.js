// The Surveyor on screen. Single-player runs its brain here; in multiplayer the
// server runs the brain and this just follows what it reports.
import { buildSurveyor } from './model.js';
import { SurveyorBrain } from './brain.js';
import { findSpot } from '../sim/spatial.js';

export class Surveyor {
  constructor(scene, materials, gen, audio) {
    const model = buildSurveyor(materials);
    this.model = model;
    this.root = model.root;
    this.gen = gen;
    this.audio = audio;
    scene.add(this.root);
    this.brain = new SurveyorBrain(gen);
    this.remote = null; // latest server snapshot in multiplayer
    this.events = {};
    this.time = 0;
    this.seenLocally = false;
    this.localDistance = 99;
    this.brain.events = {
      measure: () => this.events.onMeasure?.(),
      vanish: (was, reason, pos) => {
        this.root.visible = false;
        this.events.onVanish?.(was, reason, pos);
      },
      sound: (kind, at, arg) => this.sound(kind, at, arg),
    };
  }

  get state() { return this.brain.state; }
  get pos() { return this.brain.pos; }
  get active() { return this.brain.active; }
  get observed() { return this.seenLocally; }
  get distance() { return this.localDistance; }

  sound(kind, at, arg) {
    if (kind === 'step') this.audio.footstep('concrete', arg, at);
    else if (kind === 'tapeOut') this.audio.tapeOut(at, arg);
    else if (kind === 'tapeSnap') this.audio.tapeSnap(at);
    else if (kind === 'breath') this.audio.breath(at, 1.4, true);
  }

  findSpot(player, opts) {
    return findSpot(this.gen, { x: player.pos.x, z: player.pos.z, yaw: player.yaw }, opts);
  }

  appear(spot, state, opts) {
    this.brain.appear(spot, state, opts);
    this.root.visible = true;
  }

  vanish(reason) {
    this.brain.vanish(reason);
    this.root.visible = false;
  }

  // Remove without any fanfare.
  clear() {
    this.brain.hide();
    this.remote = null;
    this.root.visible = false;
    this.seenLocally = false;
    this.localDistance = 99;
  }

  perceive(view) {
    this.seenLocally = this.active && this.brain.isSeenBy(view);
    this.localDistance = this.active ? Math.hypot(view.x - this.pos.x, view.z - this.pos.z) : 99;
  }

  draw(heading, mode, phase, camera) {
    this.root.visible = true;
    this.root.position.set(this.pos.x, 0, this.pos.z);
    this.root.rotation.y = heading;
    const d = Math.hypot(camera.position.x - this.pos.x, camera.position.z - this.pos.z);
    this.model.pose(this.time, { mode, phase, lookPitch: Math.atan2(camera.position.y - 2.45, Math.max(1, d)) });
  }

  // Single-player: think, then draw.
  update(dt, { view, camera }) {
    if (!this.active) {
      this.perceive(view);
      return;
    }
    this.time += dt;
    this.brain.update(dt, [view]);
    this.perceive(view);
    if (this.active) this.draw(this.brain.heading, this.brain.animation, this.brain.phase, camera);
  }

  setRemote(snapshot) {
    const appearing = this.brain.state === 'hidden';
    this.remote = snapshot;
    if (!snapshot) {
      this.brain.state = 'hidden';
      this.root.visible = false;
      return;
    }
    this.brain.state = snapshot.s;
    if (appearing) {
      this.brain.pos.x = snapshot.x;
      this.brain.pos.z = snapshot.z;
      this.heading = snapshot.h;
      this.phase = snapshot.p;
    }
  }

  // Multiplayer: glide toward the server's latest position.
  follow(dt, { view, camera }) {
    const r = this.remote;
    if (!r || !this.active) {
      this.root.visible = false;
      this.perceive(view);
      return;
    }
    this.time += dt;
    const k = 1 - Math.exp(-dt * 12);
    this.brain.pos.x += (r.x - this.brain.pos.x) * k;
    this.brain.pos.z += (r.z - this.brain.pos.z) * k;
    this.heading += Math.atan2(Math.sin(r.h - this.heading), Math.cos(r.h - this.heading)) * k;
    this.phase += (r.p - this.phase) * k;
    this.perceive(view);
    this.draw(this.heading, r.m, this.phase, camera);
  }
}
