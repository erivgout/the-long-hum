// One shared survey. The server owns the maze, the story, the pacing and the Surveyor;
// each player owns only their own body, torch and nerves.
import { STORY_PAGES, MAX_MEASUREMENTS, CELL } from '../src/config.js';
import { Generator, cellKey, cellOf, cellCenter } from '../src/world/generator.js';
import { SurveyorBrain } from '../src/entity/brain.js';
import { findSpot } from '../src/sim/spatial.js';
import {
  Scheduler, planEvent, applyEntityPlan, tierFor, pickStorySpot, facingRot, pageDelay,
  PRIVATE_EVENTS, PAGE_DISTANCE, EXIT_DISTANCE,
} from '../src/sim/events.js';
import { MAX_PLAYERS, COLORS, CHALK_KINDS, VOTE_CHOICES } from '../src/net/protocol.js';

const STATUSES = new Set(['play', 'reading', 'journal', 'choice', 'paused', 'wake', 'measured', 'spectate']);
const AWAY = new Set(['paused', 'wake', 'measured', 'spectate']);
const BUSY = new Set(['reading', 'journal', 'choice']);
const SPAWN_OFFSETS = [[0, 0], [0.9, 0], [-0.9, 0], [0, 0.9], [0, -0.9], [0.9, 0.9]];
const STALE_MS = 2500;
const ITEM_ID = /^[bav]:-?\d{1,7},-?\d{1,7}$/;
const CELL_ID = /^-?\d{1,7},-?\d{1,7}$/;

const num = (v, min, max, fallback = 0) => (Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : fallback);
const cleanText = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f‪-‮⁦-⁩]/g, '').trim().slice(0, max);
const choose = (a) => a[Math.floor(Math.random() * a.length)];

export class Room {
  constructor(log = () => {}) {
    this.log = log;
    this.players = new Map();
    this.memory = new Map(); // token -> {measurements, out}, so a dropped player can rejoin
    this.nextId = 1;
    this.phase = 'lobby';
    this.gen = new Generator(1);
    this.brain = new SurveyorBrain(this.gen);
    this.sched = new Scheduler();
    this.brain.events = {
      measure: (id) => this.measure(id),
      vanish: (was, reason, pos) => {
        this.sched.entityRest = was === 'hunt' ? 80 : was === 'stalk' ? 60 : 30;
        this.broadcast({ t: 'vanish', was, reason, x: pos.x, z: pos.z });
      },
      sound: (kind, at, arg) => this.broadcast({ t: 'sfx', kind, at, arg }),
    };
    this.resetGame();
  }

  resetGame(seed = (Math.random() * 0xffffffff) >>> 0) {
    this.seed = seed;
    this.gen.seed = seed;
    this.gen.cache.clear();
    this.gen.reserved.clear();
    this.gen.clearings.length = 0;
    this.brain.hide();
    this.sched.reset(70, 40);
    this.clock = 0;
    this.playtime = 0;
    this.stage = 0;
    this.carbons = 0;
    this.lockers = new Set();
    this.collected = new Set();
    this.chalk = [];
    this.target = null;
    this.delay = 3;
    this.phone = null;
    this.silence = null;
    this.callUntil = 0;
    this.phonesAnswered = 0;
    this.votes = new Map();
    this.voteDeadline = 0;
    this.pendingEnding = null;
    this.emptyFor = 0;
  }

  // ---------- people ----------

  join(send, { name, token }) {
    if (this.players.size >= MAX_PLAYERS) return null;
    const used = new Set([...this.players.values()].map((p) => p.color));
    const color = COLORS.findIndex((_, i) => !used.has(i));
    let safeToken = cleanText(token, 40);
    if (!safeToken || [...this.players.values()].some((p) => p.token === safeToken)) safeToken = `anon-${this.nextId}-${Math.random()}`;
    let safeName = cleanText(name, 16) || `Surveyor ${this.nextId}`;
    const names = new Set([...this.players.values()].map((p) => p.name.toLowerCase()));
    for (let n = 2; names.has(safeName.toLowerCase()); n++) safeName = `${safeName.slice(0, 13)} ${n}`;
    const past = this.memory.get(safeToken);
    const player = {
      id: this.nextId++, token: safeToken, name: safeName, color, send,
      status: 'wake', view: null, locker: null, speed: 0, seenAt: 0,
      measurements: past?.measurements ?? 0, out: past?.out ?? false, chatTimes: [], chalkAt: 0,
    };
    this.players.set(player.id, player);
    this.log(`${player.name} joined (${this.players.size}/${MAX_PLAYERS})`);
    send({ t: 'welcome', id: player.id, phase: this.phase, roster: this.roster() });
    this.broadcast({ t: 'joined', name: player.name }, player);
    this.sendRoster();
    if (this.phase === 'playing') this.begin(player, this.spawnNearTeam(player), false);
    return player;
  }

  leave(player) {
    if (!this.players.delete(player.id)) return;
    this.log(`${player.name} left (${this.players.size}/${MAX_PLAYERS})`);
    this.votes.delete(player.id);
    this.broadcast({ t: 'left', id: player.id, name: player.name });
    this.sendRoster();
    if (this.phase === 'playing') {
      this.checkVotes(false);
      this.checkAllTaken(0);
    }
  }

  leader() {
    return this.players.values().next().value;
  }

  roster() {
    const leader = this.leader();
    return [...this.players.values()].map((p) => ({
      id: p.id, name: p.name, color: p.color, out: p.out, measurements: p.measurements, leader: p === leader,
    }));
  }

  sendRoster() {
    this.broadcast({ t: 'roster', roster: this.roster(), phase: this.phase });
  }

  broadcast(msg, except = null) {
    for (const p of this.players.values()) if (p !== except) p.send(msg);
  }

  living() {
    return [...this.players.values()].filter((p) => !p.out);
  }

  viewOf(p) {
    const away = AWAY.has(p.status) || Date.now() - p.seenAt > STALE_MS;
    return { ...p.view, id: p.id, away, busy: away || BUSY.has(p.status) };
  }

  views() {
    return this.living().filter((p) => p.view).map((p) => this.viewOf(p));
  }

  distanceTo(p, point) {
    return p.view ? Math.hypot(p.view.x - point.x, p.view.z - point.z) : Infinity;
  }

  // ---------- starting ----------

  snapshot() {
    return {
      seed: this.seed, stage: this.stage, carbons: this.carbons, collected: [...this.collected].slice(-800),
      chalk: this.chalk, target: this.target, phone: this.phone, playtime: this.playtime,
    };
  }

  begin(player, spawn, intro) {
    player.status = 'wake';
    player.view = {
      x: spawn.x, z: spawn.z, yaw: -Math.PI / 2, pitch: 0, eye: 1.65, fov: 74, aspect: 1.78,
      hidden: null, flashOn: false, crouching: false, sprinting: false, light: 1,
    };
    player.seenAt = Date.now();
    player.send({ t: 'begin', snapshot: this.snapshot(), spawn, intro, you: { measurements: player.measurements, out: player.out } });
  }

  spawnNearTeam(joiner) {
    const mates = this.living().filter((p) => p !== joiner && p.view);
    if (!mates.length) return { x: 10.5, z: 10.5 };
    const v = choose(mates).view;
    const spot = findSpot(this.gen, v, { min: 2.5, max: 7, visible: true, clear: true });
    return spot ? { x: spot.x, z: spot.z } : { x: v.hidden?.exitX ?? v.x, z: v.hidden?.exitZ ?? v.z };
  }

  start(player) {
    if (this.phase !== 'lobby' || player !== this.leader()) return;
    this.resetGame();
    this.memory.clear();
    this.phase = 'playing';
    let i = 0;
    for (const p of this.players.values()) {
      p.measurements = 0;
      p.out = false;
      const [dx, dz] = SPAWN_OFFSETS[i++ % SPAWN_OFFSETS.length];
      this.begin(p, { x: 10.5 + dx, z: 10.5 + dz }, true);
    }
    this.sendRoster();
    this.log(`survey started, seed ${this.seed}`);
  }

  finish(key) {
    this.phase = 'lobby';
    this.pendingEnding = null;
    this.brain.hide();
    this.broadcast({ t: 'ending', key });
    this.sendRoster();
    this.log(`survey ended: ${key}`);
  }

  // ---------- messages ----------

  handle(p, msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'start') return this.start(p);
    if (msg.t === 'chat') return this.chat(p, msg.text);
    if (this.phase !== 'playing') return;
    if (msg.t === 'state') return this.state(p, msg);
    if (p.out || !p.view) return;
    switch (msg.t) {
      case 'takePage': {
        const t = this.target;
        if (!t || t.type !== 'page' || msg.index !== this.stage || this.distanceTo(p, t) > 4) return;
        this.clearTarget();
        this.stage++;
        this.delay = pageDelay(this.stage);
        this.sched.onPage(this.stage);
        this.broadcast({ t: 'pageTaken', stage: this.stage, by: p.id, name: p.name });
        break;
      }
      case 'take': {
        if (typeof msg.id !== 'string' || !ITEM_ID.test(msg.id) || this.collected.has(msg.id)) return;
        const kind = msg.id[0] === 'b' ? 'battery' : msg.id[0] === 'a' ? 'water' : 'vending';
        this.collected.add(msg.id);
        this.broadcast({ t: 'taken', id: msg.id, kind, by: p.id, name: p.name });
        break;
      }
      case 'chalk': {
        const m = msg.mark;
        if (!m || !CHALK_KINDS.includes(m.kind) || Date.now() - p.chalkAt < 250) return;
        if (![m.x, m.z, m.nx, m.nz, m.y].every(Number.isFinite) || this.distanceTo(p, m) > 5) return;
        p.chalkAt = Date.now();
        const mark = { x: m.x, z: m.z, nx: Math.sign(m.nx), nz: Math.sign(m.nz), y: num(m.y, 0.3, 2.7), kind: m.kind, color: p.color };
        this.chalk.push(mark);
        if (this.chalk.length > 140) this.chalk.shift();
        this.broadcast({ t: 'chalk', mark });
        break;
      }
      case 'answerPhone': {
        const phone = this.phone;
        if (!phone || phone.answered || this.distanceTo(p, phone) > 3.5) return;
        phone.answered = true;
        phone.age = 0;
        this.callUntil = this.clock + 14;
        this.broadcast({ t: 'phoneAnswered', by: p.id, name: p.name, index: this.phonesAnswered++ });
        if (this.stage >= 6) this.sched.soon('glimpse', 14);
        break;
      }
      case 'searched': {
        const { key } = msg;
        if (this.stage < 5 || this.carbons >= 3 || this.brain.state === 'hunt') return;
        if (typeof key !== 'string' || !CELL_ID.test(key) || this.lockers.has(key)) return;
        this.lockers.add(key);
        // The 1st, 2nd and 4th new lockers the team searches hold a carbon.
        if ([1, 2, 4].includes(this.lockers.size)) {
          const index = this.carbons++;
          this.broadcast({ t: 'carbon', index, by: p.id, name: p.name });
        }
        break;
      }
      case 'brokeSilence': {
        const s = this.silence;
        if (!s || s.broken) return;
        s.broken = true;
        this.sched.entityRest = 0;
        this.sched.soon(tierFor(this.stage) >= 3 ? 'stalk' : 'glimpse', Math.max(0, s.duration - s.t) + 1.5);
        this.broadcast({ t: 'silenceBroken', by: p.id, name: p.name });
        break;
      }
      case 'vote':
        this.vote(p, msg.choice);
        break;
      default:
        break;
    }
  }

  state(p, m) {
    if (!STATUSES.has(m.status)) return;
    const big = 1e7;
    p.status = p.out ? 'spectate' : m.status;
    p.seenAt = Date.now();
    p.locker = typeof m.locker === 'string' && CELL_ID.test(m.locker) ? m.locker : null;
    p.speed = num(m.speed, 0, 8);
    p.view = {
      x: num(m.x, -big, big), z: num(m.z, -big, big),
      yaw: num(m.yaw, -1e6, 1e6), pitch: num(m.pitch, -1.6, 1.6),
      eye: num(m.eye, 0.2, 2.2, 1.65), fov: num(m.fov, 40, 120, 74), aspect: num(m.aspect, 0.3, 4, 1.78),
      hidden: m.hidden ? { exitX: num(m.hidden.exitX, -big, big), exitZ: num(m.hidden.exitZ, -big, big) } : null,
      flashOn: !!m.flashOn, crouching: !!m.crouching, sprinting: !!m.sprinting, light: num(m.light, 0, 1, 1),
    };
  }

  chat(p, raw) {
    const text = cleanText(raw, 200);
    const now = Date.now();
    p.chatTimes = p.chatTimes.filter((t) => now - t < 5000);
    if (!text || p.chatTimes.length >= 5) return;
    p.chatTimes.push(now);
    this.broadcast({ t: 'chat', from: p.name, color: p.color, text });
  }

  vote(p, choice) {
    const t = this.target;
    if (this.stage < STORY_PAGES || !t || t.type !== 'exit' || !VOTE_CHOICES.includes(choice)) return;
    if ((choice === 'falsified' && this.carbons < 3) || this.distanceTo(p, t) > 5) return;
    if (!this.votes.size) this.voteDeadline = this.clock + 120;
    this.votes.set(p.id, { choice, at: this.clock });
    this.broadcast({ t: 'votes', by: p.id, name: p.name, choice, cast: this.votes.size, needed: this.living().length });
    this.checkVotes(false);
  }

  // Every living surveyor votes. Majority wins; a tie goes to whoever voted first.
  checkVotes(force) {
    if (!this.votes.size) return;
    const living = this.living();
    if (!force && !living.every((p) => this.votes.has(p.id))) return;
    const tally = new Map();
    for (const { choice, at } of [...this.votes.values()].sort((a, b) => a.at - b.at)) {
      const entry = tally.get(choice) ?? { count: 0, first: at };
      entry.count++;
      tally.set(choice, entry);
    }
    const [winner] = [...tally].sort((a, b) => b[1].count - a[1].count || a[1].first - b[1].first)[0];
    this.finish(winner);
  }

  checkAllTaken(delay) {
    const everyone = [...this.players.values()];
    if (everyone.length && everyone.every((p) => p.out)) this.pendingEnding = { key: 'measured', in: delay };
  }

  measure(id) {
    const p = this.players.get(id);
    if (!p || p.out || !p.view) return;
    p.measurements++;
    p.out = p.measurements >= MAX_MEASUREMENTS;
    this.memory.set(p.token, { measurements: p.measurements, out: p.out });
    const found = findSpot(this.gen, p.view, { min: 22, max: 40, visible: false, clear: true });
    const spot = found ?? { x: cellCenter(cellOf(p.view.x)), z: cellCenter(cellOf(p.view.z)) };
    const entity = { x: this.brain.pos.x, z: this.brain.pos.z };
    this.brain.hide();
    this.silence = null;
    this.sched.calm(35);
    p.status = 'measured';
    // Hold them as "away" until their client reports in from the new spot.
    p.seenAt = Date.now();
    p.send({ t: 'measured', count: p.measurements, out: p.out, spot: { x: spot.x, z: spot.z }, yaw: Math.random() * Math.PI * 2, entity });
    this.broadcast({ t: 'mateMeasured', id: p.id, name: p.name, count: p.measurements, out: p.out, x: entity.x, z: entity.z }, p);
    this.sendRoster();
    this.checkAllTaken(8);
  }

  // ---------- simulation ----------

  clearTarget() {
    if (!this.target) return;
    this.gen.reserved.delete(cellKey(this.target.cx, this.target.cz));
    this.target = null;
  }

  spawnTarget(active) {
    const focus = choose(active);
    const exit = this.stage >= STORY_PAGES;
    let spot = null;
    for (let i = 0; i < 6; i++) {
      spot = pickStorySpot(this.gen, focus, exit ? EXIT_DISTANCE : PAGE_DISTANCE[this.stage]);
      if (active.every((v) => Math.hypot(v.x - spot.x, v.z - spot.z) > 8)) break;
    }
    const base = { x: spot.x, z: spot.z, cx: spot.cx, cz: spot.cz };
    if (exit) {
      this.gen.addClearing(spot.cx, spot.cz, 1);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) this.gen.reserved.add(cellKey(spot.cx + dx, spot.cz + dz));
      this.target = { type: 'exit', ...base, rot: facingRot(spot, focus) };
      this.followTimer = 6;
      this.darkTimer = 8;
      this.brain.vanish('quiet');
    } else {
      this.gen.reserved.add(cellKey(spot.cx, spot.cz));
      this.target = { type: 'page', index: this.stage, ...base };
    }
    this.broadcast({ t: 'target', target: this.target });
  }

  updateStory(dt, active) {
    const t = this.target;
    if (!t) {
      this.delay -= dt;
      if (this.delay <= 0 && !this.brain.active) this.spawnTarget(active);
      return;
    }
    const distances = active.map((v) => Math.hypot(v.x - t.x, v.z - t.z));
    if (t.type === 'page') {
      if (distances.every((d) => d > 95)) {
        this.clearTarget();
        this.delay = 2;
        this.broadcast({ t: 'targetGone' });
      }
      return;
    }
    // Finale: the floor goes dark behind whoever is closest to the door.
    const d = Math.min(...distances);
    const lead = active[distances.indexOf(d)];
    this.darkTimer -= dt;
    if (this.darkTimer <= 0 && d < 34) {
      this.darkTimer = 2.6;
      const back = 9 + Math.random() * 4;
      this.broadcast({ t: 'dark', x: lead.x + ((lead.x - t.x) / (d || 1)) * back, z: lead.z + ((lead.z - t.z) / (d || 1)) * back });
    }
    this.followTimer -= dt;
    if (this.followTimer <= 0 && !this.brain.active) {
      const spot = findSpot(this.gen, lead, { min: 12, max: 20, minAngle: 1.9 });
      if (spot) this.brain.appear(spot, 'finale', { mode: 'walk' });
      this.followTimer = 5;
    }
  }

  // Lone players get picked on more often.
  pickFocus(active) {
    const weights = active.map((v) => {
      const gap = Math.min(40, ...active.filter((o) => o !== v).map((o) => Math.hypot(o.x - v.x, o.z - v.z)));
      return 1 + (active.length > 1 ? gap / 12 : 0);
    });
    let r = Math.random() * weights.reduce((a, b) => a + b, 0);
    return active.find((_, i) => (r -= weights[i]) <= 0) ?? active[0];
  }

  runEvent(name, active = this.views().filter((v) => !v.away)) {
    if (!active.length || (name === 'phone' && this.phone)) return false;
    const focus = this.pickFocus(active);
    const plan = planEvent(name, {
      gen: this.gen, focus, players: active, stage: this.stage,
      entityActive: this.brain.active, entityRest: this.sched.entityRest,
    });
    if (!plan) return false;
    applyEntityPlan(this.brain, plan);
    if (name === 'blackout' && this.stage >= 6) this.sched.soon('glimpse', plan.duration - 0.6);
    if (name === 'silence') this.silence = { t: 0, duration: plan.duration, broken: false };
    if (name === 'phone') {
      this.gen.reserved.add(cellKey(plan.cx, plan.cz));
      this.phone = { x: plan.x, z: plan.z, cx: plan.cx, cz: plan.cz, age: 0, answered: false };
    }
    if (PRIVATE_EVENTS.has(name) && active.length > 1) this.players.get(focus.id)?.send({ t: 'event', plan });
    else this.broadcast({ t: 'event', plan });
    return true;
  }

  updatePhone(dt, active) {
    const p = this.phone;
    if (!p) return;
    p.age += dt;
    const near = Math.min(...active.map((v) => Math.hypot(v.x - p.x, v.z - p.z)));
    const expired = p.answered ? p.age > 40 : p.age > 70 || near > 50;
    if (!expired) return;
    this.gen.reserved.delete(cellKey(p.cx, p.cz));
    this.phone = null;
    this.broadcast({ t: 'phoneGone' });
  }

  tick(dt) {
    if (this.phase !== 'playing') return;
    if (!this.players.size) {
      this.emptyFor += dt;
      if (this.emptyFor > 600) this.phase = 'lobby';
      return;
    }
    this.emptyFor = 0;
    if (this.pendingEnding) {
      this.pendingEnding.in -= dt;
      if (this.pendingEnding.in <= 0) {
        this.finish(this.pendingEnding.key);
        return;
      }
    }

    const views = this.views();
    const active = views.filter((v) => !v.away);
    // If everyone is paused, the building waits.
    if (active.length) {
      this.clock += dt;
      this.playtime += dt;
      this.updateStory(dt, active);
      this.brain.update(dt, views);
      this.sched.tick(dt, this.brain.active);
      if (this.silence && (this.silence.t += dt) >= this.silence.duration) this.silence = null;
      this.sched.schedule(dt, {
        stage: this.stage,
        entityActive: this.brain.active,
        silent: !!this.silence,
        busy: this.clock < this.callUntil,
        pace: Math.max(0.75, 1 - 0.07 * (active.length - 1)),
        run: (name) => this.runEvent(name, active),
      });
      this.updatePhone(dt, active);
      if (this.votes.size && this.clock > this.voteDeadline) this.checkVotes(true);
      this.prune(active);
    }
    if (this.phase !== 'playing') return;

    const b = this.brain;
    this.broadcast({
      t: 'tick',
      time: this.playtime,
      players: [...this.players.values()].filter((p) => p.view).map((p) => ({
        id: p.id, x: p.view.x, z: p.view.z, yaw: p.view.yaw, pitch: p.view.pitch, eye: p.view.eye,
        torch: p.view.flashOn, crouch: p.view.crouching, hidden: !!p.view.hidden, locker: p.locker, out: p.out, speed: p.speed,
      })),
      entity: b.active ? { s: b.state, x: b.pos.x, z: b.pos.z, h: b.heading, p: b.phase, m: b.animation } : null,
    });
  }

  // The floor is endless; only remember the parts near somebody.
  prune(active) {
    if (this.gen.cache.size <= 900) return;
    for (const [key, c] of this.gen.cache) {
      const mx = (c.chx + 0.5) * CELL * 8;
      const mz = (c.chz + 0.5) * CELL * 8;
      if (active.every((v) => Math.hypot(v.x - mx, v.z - mz) > 150)) this.gen.cache.delete(key);
    }
  }
}
