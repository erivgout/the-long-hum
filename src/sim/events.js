// What can happen, when it is allowed to, and where it should happen.
// Single-player runs this in the browser; multiplayer runs it on the server and
// sends each resulting plan to the players, who act it out.
import { STORY_PAGES } from '../config.js';
import { findSpot, wallFacesNear, inView, headingOf } from './spatial.js';

const rand = (a, b) => a + Math.random() * (b - a);
const choose = (a) => a[Math.floor(Math.random() * a.length)];

// Seconds between happenings, by tier.
export const CADENCE = [[32, 55], [28, 48], [22, 40], [19, 34], [16, 30], [20, 32]];

// name: [first tier, weight, cooldown seconds]
export const TABLE = {
  flicker: [0, 3, 40],
  distant: [0, 2.4, 45],
  creak: [0, 1.4, 60],
  knock: [1, 1.8, 90],
  footsteps: [1, 2, 110],
  silence: [1, 1.5, 140],
  march: [2, 1.4, 150],
  chalk: [2, 1.5, 90],
  chair: [2, 1.4, 130],
  phone: [2, 1.1, 220],
  whisper: [2, 1.6, 70],
  tape: [2, 2, 75],
  glimpse: [2, 2.6, 70],
  scrawl: [3, 1.2, 150],
  blackout: [3, 1, 200],
  redshift: [3, 0.7, 240],
  stalk: [3, 2.4, 100],
  hunt: [4, 2.2, 150],
};

// In multiplayer these happen to one person only. "Did you hear that?"
export const PRIVATE_EVENTS = new Set(['footsteps', 'chair', 'whisper']);

export const PAGE_BEATS = {
  1: [55, 'distant'],
  2: [38, 'silence'],
  3: [24, 'chair'],
  4: [26, 'tape'],
  5: [28, 'glimpse'],
  6: [32, 'phone'],
  7: [40, 'stalk'],
  8: [22, 'phone'],
  9: [45, 'hunt'],
};

export const tierFor = (stage) => (stage >= STORY_PAGES ? 5 : [0, 0, 1, 1, 2, 2, 3, 3, 4, 4][stage]);

// How far away each page appears. The walks get longer as the dread builds.
export const PAGE_DISTANCE = [17, 30, 36, 40, 42, 46, 46, 48, 50, 44];
export const EXIT_DISTANCE = 38;

export const pageDelay = (stage) => (stage >= STORY_PAGES ? 18 : 22 + stage * 3);

// A hidden-from-view spot for a story object, preferring ahead of `who`.
export function pickStorySpot(gen, who, distance) {
  const spot = findSpot(gen, who, { min: distance * 0.9, max: distance * 1.1, visible: false, maxAngle: 1.9, tries: 400 })
    ?? findSpot(gen, who, { min: distance * 0.7, max: distance * 1.3, tries: 400 });
  if (spot) return spot;
  const f = headingOf(who.yaw);
  const cx = Math.floor((who.x + f.x * distance) / 3);
  const cz = Math.floor((who.z + f.z * distance) / 3);
  return { cx, cz, x: (cx + 0.5) * 3, z: (cz + 0.5) * 3 };
}

// Quarter turn so that an object at `spot` faces `who`.
export function facingRot(spot, who) {
  const dx = who.x - spot.x;
  const dz = who.z - spot.z;
  return Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 1 : 3) : dz > 0 ? 0 : 2;
}

export class Scheduler {
  constructor() {
    this.reset();
  }

  reset(firstDelay = 48, grace = 20) {
    this.timer = firstDelay;
    this.grace = grace;
    this.clock = 0;
    this.last = {};
    this.queue = [];
    this.entityRest = 0;
  }

  onPage(stage) {
    this.grace = Math.max(this.grace, 14);
    this.timer = Math.max(this.timer, 18);
    const beat = PAGE_BEATS[stage];
    if (beat) this.queue.push({ at: this.clock + beat[0], name: beat[1] });
  }

  // After a measurement: leave everyone alone for a while.
  calm(seconds) {
    this.grace = seconds;
    this.entityRest = seconds + 30;
    this.timer = Math.max(this.timer, seconds * 0.6);
  }

  soon(name, delay) {
    this.queue.push({ at: this.clock + delay, name });
  }

  tick(dt, entityActive) {
    this.clock += dt;
    this.grace = Math.max(0, this.grace - dt);
    if (!entityActive) this.entityRest = Math.max(0, this.entityRest - dt);
  }

  // `run(name)` returns true when the event could actually happen.
  schedule(dt, { stage, entityActive, silent, busy, pace = 1, run }) {
    if (silent || this.grace > 0 || stage >= STORY_PAGES) return;
    // Scripted beats first; retry shortly if the moment is wrong.
    for (let i = 0; i < this.queue.length; i++) {
      const beat = this.queue[i];
      if (this.clock < beat.at) continue;
      if (run(beat.name)) {
        this.last[beat.name] = this.clock;
        this.queue.splice(i, 1);
        this.timer = Math.max(this.timer, 20);
      } else beat.at = this.clock + 4;
      break;
    }

    this.timer -= dt;
    if (this.timer > 0 || busy) return;
    const tier = tierFor(stage);
    const pool = Object.entries(TABLE).filter(([name, [min, , cooldown]]) => {
      if (tier < min) return false;
      if (name === 'silence' && stage < 2) return false;
      if (entityActive && ['glimpse', 'stalk', 'hunt', 'silence', 'phone', 'march'].includes(name)) return false;
      return this.clock - (this.last[name] ?? -999) > cooldown;
    });
    let r = Math.random() * pool.reduce((sum, [, v]) => sum + v[1], 0);
    let picked = null;
    for (const [name, v] of pool) {
      r -= v[1];
      if (r <= 0) { picked = name; break; }
    }
    if (picked && run(picked)) {
      this.last[picked] = this.clock;
      const [a, b] = CADENCE[tier];
      this.timer = rand(a, b) * pace;
    } else this.timer = 5;
  }
}

function around(who, min, max, behind = false) {
  const f = headingOf(who.yaw);
  const base = Math.atan2(f.z, f.x) + (behind ? Math.PI : 0);
  const a = base + rand(-1, 1) * (behind ? 0.8 : Math.PI);
  const d = rand(min, max);
  return { x: who.x + Math.cos(a) * d, y: 1.3, z: who.z + Math.sin(a) * d };
}

/*
 * Decide the details of an event. Returns null when it cannot happen right now.
 * ctx: { gen, focus: {x,z,yaw,hidden}, players: [same], stage, entityActive, entityRest }
 */
export function planEvent(name, ctx) {
  const { gen, focus, players, stage } = ctx;
  const canHaunt = !ctx.entityActive && ctx.entityRest <= 0 && !focus.hidden;
  const f = headingOf(focus.yaw);
  const spot = (opts) => findSpot(gen, focus, opts);
  const unseenFace = (min, max) => {
    const faces = wallFacesNear(gen, focus.x, focus.z, min, max).filter((w) => !players.some((p) => inView(gen, p, w.x, w.z)));
    return faces.length ? choose(faces) : null;
  };
  const face = (w) => ({ x: w.x, z: w.z, nx: w.nx, nz: w.nz });

  switch (name) {
    case 'flicker': {
      const x = focus.x + f.x * rand(4, 12);
      const z = focus.z + f.z * rand(4, 12);
      return { name, x, z, radius: rand(4, 8), duration: rand(1.2, 3.4) };
    }
    case 'distant':
      return { name, at: around(focus, 18, 34), sound: Math.random() < 0.5 ? 'thud' : 'clank' };
    case 'creak':
      return { name, at: around(focus, 7, 18, true) };
    case 'knock': {
      const faces = wallFacesNear(gen, focus.x, focus.z, 2, 7);
      if (!faces.length) return null;
      const w = choose(faces);
      return { name, at: { x: w.x, y: 1.4, z: w.z }, count: choose([2, 3, 3, 5]) };
    }
    case 'footsteps':
      return { name, duration: rand(18, 34) };
    case 'silence':
      if (ctx.entityActive || focus.hidden) return null;
      return { name, duration: rand(5.5, 8.5) };
    case 'march': {
      // Lamps die one after another, walking towards you.
      const s = spot({ min: 18, max: 28, visible: true, maxAngle: 0.7 });
      if (!s) return null;
      const dx = focus.x - s.x;
      const dz = focus.z - s.z;
      const len = Math.hypot(dx, dz);
      const steps = [];
      for (let i = 0; i <= Math.floor((len - 6) / 4); i++) steps.push({ x: s.x + (dx / len) * i * 4, z: s.z + (dz / len) * i * 4 });
      return { name, steps };
    }
    case 'chalk': {
      const w = unseenFace(4, 13);
      if (!w) return null;
      const kind = choose(stage >= 6 ? ['measure', 'tally', 'left', 'right', 'measure'] : ['left', 'right', 'tally', 'up']);
      return { name, face: face(w), kind, y: rand(1.2, 1.6), tilt: rand(-0.12, 0.12) };
    }
    case 'scrawl': {
      const w = unseenFace(3, 11);
      if (!w) return null;
      const text = choose(['HOW TALL ARE YOU', 'TURN AROUND', 'ALMOST DONE', 'STAND UP STRAIGHT', 'SAY YOUR NAME', 'THANK YOU FOR YOUR STRIDE']);
      return { name, face: face(w), text, tilt: rand(-0.05, 0.05), at: around(focus, 4, 9, true) };
    }
    case 'chair': {
      const s = spot({ min: 3.5, max: 8, visible: true, minAngle: 2.1 });
      if (!s) return null;
      return { name, x: s.x, z: s.z, rot: facingRot(s, focus) };
    }
    case 'phone': {
      const s = spot({ min: 12, max: 22, visible: false, clear: true });
      return s ? { name, x: s.x, z: s.z, cx: s.cx, cz: s.cz } : null;
    }
    case 'whisper': {
      const side = Math.random() < 0.5 ? 1 : -1;
      return {
        name,
        at: { x: focus.x - f.x * 0.5 - f.z * side * 0.6, y: 1.65, z: focus.z - f.z * 0.5 + f.x * side * 0.6 },
        syllables: 5 + Math.floor(Math.random() * 7),
      };
    }
    case 'tape':
      return { name, at: around(focus, 9, 20), duration: rand(1, 2.2), snap: rand(3, 4.5) };
    case 'glimpse': {
      if (!canHaunt) return null;
      const peripheral = Math.random() < 0.5;
      const s = spot({ min: 13, max: 27, visible: true, minAngle: peripheral ? 0.55 : 0, maxAngle: peripheral ? 1.15 : 0.5 });
      if (!s) return null;
      return { name, spot: s, mode: choose(['stand', 'stand', 'measure']), hold: rand(0.8, 1.7) };
    }
    case 'blackout':
      return { name, x: focus.x, z: focus.z, duration: rand(6, 10), breathAt: around(focus, 2, 4, true), breathDelay: rand(2, 4) };
    case 'redshift':
      return { name, x: focus.x, z: focus.z, duration: rand(9, 16) };
    case 'stalk': {
      if (!canHaunt) return null;
      const s = spot({ min: 14, max: 24, visible: false, minAngle: 1.7 });
      return s ? { name, spot: s } : null;
    }
    case 'hunt': {
      if (!canHaunt) return null;
      const s = spot({ min: 17, max: 27, visible: false });
      if (!s) return null;
      return { name, spot: s, x: focus.x, z: focus.z, speed: stage >= 9 ? 2.9 : 2.7 };
    }
    default:
      return null;
  }
}

// Events that put the Surveyor in the world. Call this wherever its brain lives.
export function applyEntityPlan(brain, plan) {
  if (plan.name === 'glimpse') brain.appear(plan.spot, 'glimpse', { mode: plan.mode, hold: plan.hold, life: 28 });
  else if (plan.name === 'stalk') brain.appear(plan.spot, 'stalk');
  else if (plan.name === 'hunt') brain.startHunt(plan.spot, plan.speed);
}
