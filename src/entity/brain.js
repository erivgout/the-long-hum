// The Surveyor's behaviour, for any number of players. No rendering here.
// A "view" describes one player:
//   { id, x, z, yaw, pitch, eye, fov, aspect, hidden: null | {exitX, exitZ},
//     flashOn, crouching, sprinting, light, busy, away }
import { cellOf, cellCenter } from '../world/generator.js';
import { findPath } from '../sim/spatial.js';

const dist2d = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export class SurveyorBrain {
  constructor(gen) {
    this.gen = gen;
    this.state = 'hidden';
    this.mode = 'stand';
    this.pos = { x: 0, z: 0 };
    this.heading = 0;
    this.phase = 0;
    this.time = 0;
    this.path = [];
    this.pathTimer = 0;
    this.observed = false;
    this.observedFor = 0;
    this.distance = 99;
    // measure(id), vanish(was, reason, pos), sound(kind, at, arg)
    this.events = {};
  }

  get active() {
    return this.state !== 'hidden';
  }

  appear(spot, state, opts = {}) {
    this.pos.x = spot.x;
    this.pos.z = spot.z;
    this.state = state;
    this.mode = opts.mode ?? 'stand';
    this.opts = opts;
    this.age = 0;
    this.observedFor = 0;
    this.unseenFor = 0;
    this.path = [];
    this.pathTimer = 0;
    this.lastSeen = null;
    this.sawAt = -99;
    this.sawId = null;
    this.knows = null;
    this.search = 0;
    this.soundTimer = 2;
    this.stepAcc = 0;
  }

  startHunt(spot, speed) {
    this.appear(spot, 'hunt', { speed });
    this.sawAt = this.time;
  }

  vanish(reason = 'quiet') {
    if (this.state === 'hidden') return;
    const was = this.state;
    this.state = 'hidden';
    this.events.vanish?.(was, reason, this.pos);
  }

  hide() {
    this.state = 'hidden';
  }

  // Is it in this player's picture with nothing in the way?
  isSeenBy(v) {
    const dx = this.pos.x - v.x;
    const dy = 1.7 - v.eye;
    const dz = this.pos.z - v.z;
    const flat = Math.hypot(dx, dz) || 1;
    const dist = Math.hypot(flat, dy);
    if (dist > 34) return false;
    const cp = Math.cos(v.pitch);
    const dot = (dx * -Math.sin(v.yaw) * cp + dy * Math.sin(v.pitch) + dz * -Math.cos(v.yaw) * cp) / dist;
    const halfFov = Math.atan(Math.tan((v.fov * Math.PI) / 360) * Math.max(1, v.aspect));
    if (Math.acos(Math.max(-1, Math.min(1, dot))) > halfFov * 0.92) return false;
    const sx = -(this.pos.z - v.z) / flat;
    const sz = (this.pos.x - v.x) / flat;
    return [0, 0.28, -0.28].some((o) => this.gen.lineOfSight(v.x, v.z, this.pos.x + sx * o, this.pos.z + sz * o, 1.7));
  }

  // Can it notice this player (all round, but darkness and crouching help)?
  canSense(v) {
    if (v.hidden) return false;
    const d = dist2d(v, this.pos);
    let range = 15;
    if (v.flashOn) range += 9;
    if (v.crouching) range *= 0.6;
    if (v.light < 0.12 && !v.flashOn) range *= 0.55;
    if (v.sprinting && d < 20) return true;
    return d < range && this.gen.lineOfSight(this.pos.x, this.pos.z, v.x, v.z, v.crouching ? 1.0 : 1.6);
  }

  nearest(views) {
    let best = null;
    for (const v of views) if (!best || dist2d(v, this.pos) < dist2d(best, this.pos)) best = v;
    return best;
  }

  walkToward(tx, tz, speed, dt) {
    this.pathTimer -= dt;
    const direct = Math.hypot(tx - this.pos.x, tz - this.pos.z);
    // Only cut straight across when a body-width corridor is clear.
    let clear = false;
    if (direct < 11) {
      const px = (-(tz - this.pos.z) / (direct || 1)) * 0.25;
      const pz = ((tx - this.pos.x) / (direct || 1)) * 0.25;
      clear = this.gen.lineOfSight(this.pos.x + px, this.pos.z + pz, tx + px, tz + pz, 1.8)
        && this.gen.lineOfSight(this.pos.x - px, this.pos.z - pz, tx - px, tz - pz, 1.8);
    }
    let gx = tx;
    let gz = tz;
    if (!clear) {
      if (this.pathTimer <= 0 || !this.path.length) {
        this.path = findPath(this.gen, this.pos.x, this.pos.z, tx, tz);
        this.pathTimer = 0.7;
        // Line up with the cell centre before turning through doorways.
        const cx = cellCenter(cellOf(this.pos.x));
        const cz = cellCenter(cellOf(this.pos.z));
        if (Math.hypot(cx - this.pos.x, cz - this.pos.z) > 0.5 && this.path.length) {
          const n = this.path[0];
          const offAxis = Math.min(Math.abs(n.x - this.pos.x), Math.abs(n.z - this.pos.z)) > 0.45;
          if (offAxis) this.path.unshift({ x: cx, z: cz });
        }
      }
      while (this.path.length && Math.hypot(this.path[0].x - this.pos.x, this.path[0].z - this.pos.z) < 0.25) this.path.shift();
      if (this.path.length) ({ x: gx, z: gz } = this.path[0]);
    }
    const dx = gx - this.pos.x;
    const dz = gz - this.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.05) return;
    const step = Math.min(d, speed * dt);
    this.pos.x += (dx / d) * step;
    this.pos.z += (dz / d) * step;
    this.heading = Math.atan2(dx, dz);
    this.phase += step * 2.6;
    this.stepAcc += step;
    if (this.stepAcc > 1.15) {
      this.stepAcc = 0;
      this.events.sound?.('step', { x: this.pos.x, y: 0.1, z: this.pos.z }, this.state === 'hunt' ? 1.1 : 0.55);
    }
  }

  catches(v) {
    return !v.hidden && this.gen.lineOfSight(this.pos.x, this.pos.z, v.x, v.z);
  }

  update(dt, views) {
    if (!this.active) return;
    this.time += dt;
    this.age += dt;
    // Someone with a menu open is left alone; reading only protects outside a hunt.
    const eligible = views.filter((v) => !v.away && (this.state === 'hunt' || !v.busy));
    if (!eligible.length) {
      this.vanish('quiet');
      return;
    }
    const near = this.nearest(eligible);
    const nearDist = dist2d(near, this.pos);
    this.observed = views.some((v) => !v.away && this.isSeenBy(v));
    this.observedFor = this.observed ? this.observedFor + dt : Math.max(0, this.observedFor - dt * 0.4);
    this.unseenFor = this.observed ? 0 : this.unseenFor + dt;
    this.heading = Math.atan2(near.x - this.pos.x, near.z - this.pos.z);
    this.distance = nearDist;
    this.target = near.id;
    const at = { x: this.pos.x, y: 2.2, z: this.pos.z };
    const sound = (kind, arg) => this.events.sound?.(kind, at, arg);
    let moving = false;

    if (this.state === 'glimpse') {
      if (this.observedFor > (this.opts.hold ?? 1.1)) return this.vanish('seen');
      if (eligible.some((v) => !v.hidden && dist2d(v, this.pos) < (this.opts.near ?? 9))) return this.vanish('approached');
      if (this.age > (this.opts.life ?? 30) && !this.observed) return this.vanish('quiet');
    } else if (this.state === 'stalk') {
      this.soundTimer -= dt;
      if (this.soundTimer <= 0) {
        this.soundTimer = 7 + Math.random() * 8;
        if (Math.random() < 0.6) sound('tapeOut', 0.8 + Math.random());
        else sound('tapeSnap');
      }
      // It only moves while nobody is looking.
      if (!this.observed && !(near.hidden && nearDist < 3)) {
        this.walkToward(near.x, near.z, nearDist > 16 ? 2.4 : 1.35, dt);
        moving = true;
      }
      this.mode = this.observed && nearDist < 8 ? 'measure' : 'stand';
      if (this.observedFor > 3.6 && nearDist < 18) return this.vanish('stared');
      const victim = eligible.find((v) => dist2d(v, this.pos) < 1.5 && this.catches(v));
      if (victim) return this.events.measure?.(victim.id);
      if ((this.age > 75 && !this.observed) || nearDist > 55) return this.vanish('left');
    } else if (this.state === 'hunt') {
      const sensed = this.nearest(eligible.filter((v) => this.canSense(v)));
      if (sensed) {
        this.lastSeen = { x: sensed.x, z: sensed.z };
        this.sawAt = this.time;
        this.sawId = sensed.id;
        this.search = 0;
      }
      for (const v of eligible) {
        if (!v.hidden) continue;
        const d = dist2d(v, this.pos);
        // A lit torch inside a locker gives you away, and so does being watched climbing in.
        if ((v.flashOn && d < 7) || (v.id === this.sawId && this.sawAt > this.time - 0.35 && d < 9)) this.knows = v.id;
      }
      const prey = this.knows !== null ? eligible.find((v) => v.id === this.knows) : null;
      const windup = this.age < 2.4;
      if (windup) this.mode = 'measure';
      else if (prey?.hidden && !sensed) {
        this.walkToward(prey.hidden.exitX, prey.hidden.exitZ, 2.5, dt);
        moving = true;
        this.mode = 'walk';
        this.target = prey.id;
        if (Math.hypot(prey.hidden.exitX - this.pos.x, prey.hidden.exitZ - this.pos.z) < 0.6) return this.events.measure?.(prey.id);
      } else {
        const goal = sensed ?? this.lastSeen ?? near;
        if (sensed) this.target = sensed.id;
        const gd = dist2d(goal, this.pos);
        if (gd > (!sensed && near.hidden ? 1.7 : 0.7)) {
          this.walkToward(goal.x, goal.z, sensed ? this.opts.speed ?? 2.75 : 2.0, dt);
          moving = true;
          this.mode = sensed ? 'run' : 'walk';
        } else if (!sensed) {
          // Lost you. It stands very still and measures the air.
          this.search += dt;
          this.mode = 'measure';
          this.soundTimer -= dt;
          if (this.soundTimer <= 0) {
            this.soundTimer = 2.4;
            sound('tapeOut', 1);
            sound('breath');
          }
          if (this.search > 6.5) return this.vanish('lost');
        }
      }
      if (!windup) {
        const victim = eligible.find((v) => dist2d(v, this.pos) < 1.25 && this.catches(v));
        if (victim) return this.events.measure?.(victim.id);
      }
      if (this.age > 80 || nearDist > 48 || this.time - this.sawAt > 22) return this.vanish('lost');
    } else if (this.state === 'finale') {
      if (nearDist > 4.2) {
        this.walkToward(near.x, near.z, nearDist > 20 ? 3 : 1.05, dt);
        moving = true;
        this.mode = 'walk';
      } else this.mode = 'measure';
    }

    this.moving = moving;
  }

  get animation() {
    return this.moving && this.mode === 'stand' ? 'walk' : this.mode;
  }
}
