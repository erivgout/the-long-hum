// The browser half of the pacing brain: acts out event plans (lights, sounds, props)
// and, in single-player, also decides when they happen.
import * as THREE from 'three';
import { CELL, EDGE } from './config.js';
import { cellOf, cellCenter, cellKey } from './world/generator.js';
import { GeoBuilder, disposeGroup } from './render/geobuilder.js';
import { buildProp } from './world/props.js';
import { wallQuad } from './world/chunks.js';
import { chalkTexture, writingTexture } from './render/textures.js';
import { PHONE_LINES } from './story/script.js';
import { wallFacing, inView } from './sim/spatial.js';
import { Scheduler, planEvent, applyEntityPlan, tierFor } from './sim/events.js';

const rand = (a, b) => a + Math.random() * (b - a);

export class Director {
  constructor(game) {
    this.game = game;
    this.sched = new Scheduler();
    this.remote = false; // true while a server is in charge
    this.reset();
  }

  reset() {
    this.dispose();
    this.sched.reset();
    this.clock = 0;
    this.tasks = [];
    this.silence = null;
    this.follower = null;
    this.phone = null;
    this.chair = null;
    this.marks = [];
    this.tension = 0;
    this.spike = 0;
    this.glitch = 0;
  }

  get grace() { return this.sched.grace; }
  set grace(v) { this.sched.grace = v; }
  get timer() { return this.sched.timer; }
  set timer(v) { this.sched.timer = v; }
  get entityRest() { return this.sched.entityRest; }
  set entityRest(v) { this.sched.entityRest = v; }

  dispose() {
    this.removePhone();
    this.removeChair();
    for (const m of this.marks ?? []) disposeGroup(m);
    this.marks = [];
  }

  later(delay, fn) {
    this.tasks.push({ at: this.clock + delay, fn });
  }

  onPage(stage) {
    this.sched.onPage(stage);
  }

  // Called after the Surveyor takes a measurement: leave the player alone a while.
  calm(seconds) {
    this.sched.calm(seconds);
    this.follower = null;
    this.endSilence();
  }

  footstep(surface, loudness) {
    if (this.follower) this.follower.pending.push({ at: this.clock + rand(0.34, 0.42), surface, loudness });
  }

  // A point near the player, optionally behind them.
  around(min, max, behind = false) {
    const { player } = this.game;
    const f = player.heading();
    const base = Math.atan2(f.z, f.x) + (behind ? Math.PI : 0);
    const a = base + rand(-1, 1) * (behind ? 0.8 : Math.PI);
    const d = rand(min, max);
    return { x: player.pos.x + Math.cos(a) * d, y: 1.3, z: player.pos.z + Math.sin(a) * d };
  }

  // Single-player: plan an event around the player and act it out immediately.
  run(name) {
    const g = this.game;
    if ((name === 'chair' && this.chair) || (name === 'phone' && this.phone)) return false;
    const view = g.localView();
    const plan = planEvent(name, {
      gen: g.gen, focus: view, players: [view], stage: g.state.stage,
      entityActive: g.entity.active, entityRest: this.sched.entityRest,
    });
    if (!plan) return false;
    applyEntityPlan(g.entity.brain, plan);
    if (plan.name === 'blackout' && g.state.stage >= 6) this.sched.soon('glimpse', plan.duration - 0.6);
    this.perform(plan);
    return true;
  }

  // Everything you see and hear when an event happens.
  perform(p) {
    const g = this.game;
    const { player, audio, lights, ui } = g;
    switch (p.name) {
      case 'flicker':
        lights.dim({ x: p.x, z: p.z, radius: p.radius, level: 0.08, duration: p.duration, flicker: true });
        audio.click(1500, 0.18, { x: p.x, y: 2.9, z: p.z });
        break;
      case 'distant':
        if (p.sound === 'thud') audio.thud(p.at, 1.5);
        else audio.clank(p.at);
        break;
      case 'creak':
        audio.creak(p.at);
        break;
      case 'knock':
        audio.knock(p.at, p.count);
        break;
      case 'footsteps':
        this.follower = { until: this.clock + p.duration, pending: [], still: 0, extra: 2 };
        break;
      case 'silence':
        this.silence = { t: 0, duration: p.duration, moved: 0, last: player.pos.clone(), broken: false };
        this.silence.dim = lights.dim({ x: player.pos.x, z: player.pos.z, radius: 60, level: 0.42, duration: p.duration, ramp: 0.12 });
        audio.click(700, 0.4);
        if (g.state.ruleKnown && !g.state.silenceTaught) ui.subtitle('The hum has stopped.', 3);
        break;
      case 'march':
        p.steps.forEach((s, i) => {
          lights.dim({ x: s.x, z: s.z, radius: 3.6, level: 0, duration: 9 - i * 0.55, delay: i * 0.62 });
          this.later(i * 0.62, () => audio.thud({ x: s.x, y: 2.8, z: s.z }, 0.55));
        });
        break;
      case 'chalk':
        this.addMark(p.face, p.kind, p.y, p.tilt);
        break;
      case 'scrawl': {
        const key = `scrawl:${p.text}`;
        g.materials.decal(key, () => writingTexture(p.text, { color: '#33060a', seed: p.text.length }));
        const b = new GeoBuilder();
        wallQuad(b, `decal:${key}`, p.face, 1.65, 2.3, 0.575, p.tilt, 0.019);
        this.keepMark(b.build(g.materials));
        audio.scrape(p.at);
        break;
      }
      case 'chair': {
        if (this.chair) break;
        const b = new GeoBuilder().frame(p.x, 0, p.z, p.rot);
        buildProp(b, g.materials, 'chair', 1);
        const group = b.build(g.materials);
        g.scene.add(group);
        this.chair = { group, x: p.x, z: p.z, seen: 0, age: 0 };
        this.later(0.25, () => audio.scrape({ x: p.x, y: 0.2, z: p.z }));
        break;
      }
      case 'phone':
        this.placePhone(p);
        break;
      case 'whisper':
        audio.whisper(p.at, p.syllables);
        break;
      case 'tape':
        audio.tapeOut(p.at, p.duration);
        this.later(p.snap, () => audio.tapeSnap(p.at));
        break;
      case 'glimpse':
        // It stands in its own patch of failing light, so the silhouette reads.
        lights.dim({ x: p.spot.x, z: p.spot.z, radius: 4.5, level: 0.3, duration: 8, flicker: true });
        break;
      case 'blackout':
        lights.dim({ x: p.x, z: p.z, radius: 42, level: 0, duration: p.duration, ramp: 0.08 });
        audio.thud(null, 0.9);
        if (!g.state.torchHinted) {
          g.state.torchHinted = true;
          ui.toast('[F] Flashlight');
        }
        this.later(p.breathDelay, () => audio.breath(p.breathAt, 1.6, true));
        break;
      case 'redshift':
        lights.dim({ x: p.x, z: p.z, radius: 34, duration: p.duration, ramp: 4, tint: [0.85, 0.07, 0.04] });
        audio.swell();
        break;
      case 'hunt': {
        const at = { x: p.spot.x, y: 2, z: p.spot.z };
        audio.tapeOut(at, 1.8);
        this.later(2, () => { audio.tapeSnap(at); audio.stinger(0.5); });
        lights.dim({ x: p.x, z: p.z, radius: 30, level: 0.45, duration: 5, flicker: true });
        if (!g.state.hunted) {
          g.state.hunted = true;
          this.later(2.5, () => ui.toast('It has started measuring. Break line of sight. Hide. Lights off.', 6));
        }
        break;
      }
      default:
        break;
    }
  }

  inView(x, z) {
    return inView(this.game.gen, this.game.localView(), x, z);
  }

  addMark(face, kind, y, tilt) {
    const { materials } = this.game;
    const key = `chalk:${kind}`;
    materials.decal(key, () => chalkTexture(kind));
    const b = new GeoBuilder();
    wallQuad(b, `decal:${key}`, face, y, 0.6, 0.6, tilt, 0.018);
    this.keepMark(b.build(materials));
  }

  keepMark(group) {
    this.game.scene.add(group);
    this.marks.push(group);
    if (this.marks.length > 30) disposeGroup(this.marks.shift());
  }

  placePhone(spot) {
    const g = this.game;
    this.removePhone();
    g.world.reserve(spot.cx, spot.cz);
    const b = new GeoBuilder().frame(spot.x, 0, spot.z, 0);
    buildProp(b, g.materials, 'phone', 3);
    const group = b.build(g.materials);
    g.scene.add(group);
    const collider = { minX: spot.x - 0.3, maxX: spot.x + 0.3, minZ: spot.z - 0.25, maxZ: spot.z + 0.25 };
    g.world.extraColliders.push(collider);
    this.phone = { x: spot.x, z: spot.z, cx: spot.cx, cz: spot.cz, group, collider, ring: 0.5, age: 0, answered: !!spot.answered };
  }

  removePhone() {
    if (!this.phone) return;
    const { world, gen } = this.game;
    disposeGroup(this.phone.group);
    const i = world.extraColliders.indexOf(this.phone.collider);
    if (i >= 0) world.extraColliders.splice(i, 1);
    gen.reserved.delete(cellKey(this.phone.cx, this.phone.cz));
    this.phone = null;
  }

  removeChair() {
    if (!this.chair) return;
    disposeGroup(this.chair.group);
    this.chair = null;
  }

  // Any ringing or scripted phone can be answered, including ones found as furniture.
  answerPhone() {
    const g = this.game;
    const phone = this.phone;
    const ringing = phone && !phone.answered && Math.hypot(g.player.pos.x - phone.x, g.player.pos.z - phone.z) < 3;
    if (!ringing) {
      g.audio.click(300, 0.4);
      g.ui.subtitle('Dead line. No dial tone. Just the hum, coming through the earpiece.', 3.5);
      return;
    }
    if (this.remote) g.mp.send({ t: 'answerPhone' });
    else this.takeCall(g.state.phonesAnswered++);
  }

  takeCall(index) {
    const g = this.game;
    if (this.phone) {
      this.phone.answered = true;
      this.phone.age = 0;
    }
    const lines = PHONE_LINES[Math.min(PHONE_LINES.length - 1, index)];
    g.audio.click(700, 0.6);
    g.voice.play(lines, { onLine: (line) => g.ui.subtitle(`PHONE: “${line}”`, 9), pitch: 0.75, rate: 0.82, onDone: () => {
      g.ui.subtitle('The line clicks dead.', 2.5);
      g.audio.click(400, 0.6);
      g.state.composure = Math.max(0, g.state.composure - 0.12);
      if (!this.remote && g.state.stage >= 6) this.sched.soon('glimpse', 12);
    } });
  }

  endSilence() {
    if (!this.silence) return;
    const { lights } = this.game;
    lights.dimmers = lights.dimmers.filter((d) => d !== this.silence.dim);
    this.silence = null;
  }

  // Somebody moved while the hum was off. `mine` is false when it was a teammate.
  silenceBroken(mine, who = '') {
    const g = this.game;
    if (this.silence) this.silence.broken = true;
    g.audio.stinger(mine ? 0.8 : 0.55);
    this.spike = 1;
    this.glitch = 1;
    g.state.composure = Math.max(0, g.state.composure - (mine ? 0.2 : 0.08));
    if (!mine) g.ui.toast(`${who} moved.`, 3.5);
  }

  update(dt) {
    const g = this.game;
    const { audio, state, entity } = g;
    this.clock += dt;

    for (let i = this.tasks.length - 1; i >= 0; i--) {
      if (this.clock >= this.tasks[i].at) this.tasks.splice(i, 1)[0].fn();
    }

    if (!this.remote) {
      this.sched.tick(dt, entity.active);
      this.sched.schedule(dt, {
        stage: state.stage,
        entityActive: entity.active,
        silent: !!this.silence,
        busy: g.voice.active,
        pace: 1 - (1 - state.composure) * 0.25,
        run: (name) => this.run(name),
      });
    }

    this.updateSilence(dt);
    this.updateFollower(dt);
    this.updateChair(dt);
    this.updatePhone(dt);

    // Low composure invents things.
    if (state.composure < 0.35 && Math.random() < dt * 0.045 * (1 - state.composure)) {
      if (Math.random() < 0.5) audio.whisper(this.around(1, 3, true), 3 + Math.floor(Math.random() * 4));
      else for (let i = 0; i < 3; i++) this.later(i * 0.45, () => audio.footstep(g.surface, 0.7, this.around(2, 4, true)));
    }

    let target = [0.04, 0.12, 0.25, 0.38, 0.48, 0.62][tierFor(state.stage)];
    if (entity.state === 'glimpse' && entity.distance < 35) target += 0.15;
    if (entity.state === 'stalk') target += entity.distance < 14 ? 0.4 : entity.distance < 35 ? 0.22 : 0;
    if (entity.state === 'hunt' && entity.distance < 40) target = 1;
    this.tension += (Math.min(1, target) - this.tension) * (1 - Math.exp(-dt * 0.8));
    this.spike = Math.max(0, this.spike - dt * 0.9);
    this.glitch = Math.max(0, this.glitch - dt * 1.8);
  }

  updateSilence(dt) {
    const s = this.silence;
    if (!s) return;
    const g = this.game;
    s.t += dt;
    if (s.t > 1.1) s.moved += Math.hypot(g.player.pos.x - s.last.x, g.player.pos.z - s.last.z);
    s.last.copy(g.player.pos);
    if (!s.broken && !s.reported && s.moved > 0.55 && g.state.ruleKnown && g.mode !== 'spectate') {
      s.reported = true;
      if (this.remote) g.mp.send({ t: 'brokeSilence' });
      else {
        this.silenceBroken(true);
        this.sched.entityRest = 0;
        this.sched.soon(tierFor(g.state.stage) >= 3 ? 'stalk' : 'glimpse', s.duration - s.t + 1.5);
      }
    }
    // Something walks past while you hold still.
    if (!s.passed && s.t > s.duration * 0.55) {
      s.passed = true;
      g.audio.breath(this.around(1.2, 2.2, true), 1.8, true);
    }
    if (s.t >= s.duration) {
      if (g.state.ruleKnown && !s.broken && !s.reported) {
        g.state.composure = Math.min(1, g.state.composure + 0.07);
        g.state.silenceTaught = true;
      }
      this.silence = null;
      g.audio.click(900, 0.35);
    }
  }

  updateFollower(dt) {
    const f = this.follower;
    if (!f) return;
    const g = this.game;
    f.still = g.player.speed < 0.3 ? f.still + dt : 0;
    for (let i = f.pending.length - 1; i >= 0; i--) {
      if (this.clock < f.pending[i].at) continue;
      const step = f.pending.splice(i, 1)[0];
      g.audio.footstep(step.surface, step.loudness * 0.75, this.around(5, 6.5, true));
    }
    // When you stop, it takes a couple of steps too many.
    if (f.still > 0.55 && f.extra > 0 && f.walked) {
      f.walked = false;
      const surface = g.surface;
      for (let i = 0; i < f.extra; i++) this.later(i * 0.62, () => g.audio.footstep(surface, 0.85, this.around(4, 5, true)));
      f.extra = Math.max(0, f.extra - (Math.random() < 0.4 ? 1 : 0));
    }
    if (g.player.speed > 1) f.walked = true;
    if (this.clock > f.until) this.follower = null;
  }

  updateChair(dt) {
    const c = this.chair;
    if (!c) return;
    const { player } = this.game;
    c.age += dt;
    const d = Math.hypot(player.pos.x - c.x, player.pos.z - c.z);
    const seen = this.inView(c.x, c.z);
    if (seen) c.seen += dt;
    if ((c.seen > 0.6 && !seen) || d > 30 || (c.age > 90 && !seen)) this.removeChair();
  }

  updatePhone(dt) {
    const p = this.phone;
    if (!p) return;
    const g = this.game;
    p.age += dt;
    const d = Math.hypot(g.player.pos.x - p.x, g.player.pos.z - p.z);
    if (!p.answered) {
      p.ring -= dt;
      if (p.ring <= 0) {
        p.ring = 4.2;
        if (d < 55) g.audio.ring({ x: p.x, y: 0.9, z: p.z });
      }
      if (!this.remote && (p.age > 70 || d > 50)) this.removePhone();
    } else if (!this.remote && p.age > 15 && (d > 14 || p.age > 60) && !this.inView(p.x, p.z)) this.removePhone();
  }
}

// Which grid face is the player looking at? Used for chalk.
export function aimWall(gen, camera, forward, reach = 2.6) {
  const origin = camera.position;
  const p = new THREE.Vector3();
  for (let t = 0.05; t < reach; t += 0.05) {
    p.copy(origin).addScaledVector(forward, t);
    const cx = cellOf(p.x);
    const cz = cellOf(p.z);
    // Test the wall faces of the current cell.
    const checks = [
      [gen.west(cx, cz), p.x - cx * CELL, 0],
      [gen.north(cx, cz), p.z - cz * CELL, 1],
      [gen.west(cx + 1, cz), (cx + 1) * CELL - p.x, 2],
      [gen.north(cx, cz + 1), (cz + 1) * CELL - p.z, 3],
    ];
    for (const [type, dist, side] of checks) {
      if (type !== EDGE.WALL || dist > 0.12) continue;
      const face = wallFacing(cx, cz, side);
      // Only accept hits approaching the face from its front.
      if (forward.x * face.nx + forward.z * face.nz >= 0) continue;
      const along = side % 2 === 0 ? p.z : p.x;
      const c = side % 2 === 0 ? cellCenter(cz) : cellCenter(cx);
      const clamped = Math.max(c - 1.05, Math.min(c + 1.05, along));
      if (side % 2 === 0) face.z = clamped;
      else face.x = clamped;
      return { face, y: Math.max(0.45, Math.min(2.5, p.y)), t };
    }
  }
  return null;
}
