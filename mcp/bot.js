// A player with no screen. It connects like any browser, moves with the game's own
// physics and collision rules, and only "knows" what its senses have picked up.
//
// The server tells every client where everything is. Everything read from those
// messages must pass through canSee()/hearing before it is reported or acted on.
import { randomUUID } from 'node:crypto';
import WebSocket from 'ws';
import { CELL, LIGHT_SPACING, STORY_PAGES, MAX_MEASUREMENTS, MEASUREMENT_NAMES } from '../src/config.js';
import { Generator, cellOf, cellKey } from '../src/world/generator.js';
import { Player } from '../src/player.js';
import { LightField } from '../src/render/lightfield.js';
import { SurveyorBrain } from '../src/entity/brain.js';
import { collidersNear, pageCollider, phoneCollider, doorCollider } from '../src/sim/colliders.js';
import { wallFacesNear } from '../src/sim/spatial.js';
import { PROTOCOL, TICK_HZ, COLORS, CHALK_KINDS, CHOICE_LABELS, socketUrl } from '../src/net/protocol.js';
import { INTRO, PAGES, ENDINGS, PHONE_LINES } from '../src/story/script.js';
import { Memory, Navigator } from './nav.js';
import { bearingOf, yawFor, vectorFor, headingBearing, wrap, compass, whereSeen, whereHeard } from './words.js';

const LOOP_HZ = 30;
const TURN_RATE = 5.5; // radians per second, about a quick mouse flick
const REACTION = { silence: 0.4, sight: 0.55, sound: 0.8, hunt: 0.9 };
// Staring drives it off within a few seconds or not at all (the one at the end only
// follows), so the reflex lets go rather than pinning the body forever.
const WATCH_HOLD = 5;
const WATCH_REST = 15;
const IDLE_AWAY_SECONDS = 150;
const GLANCE_AFTER = 20; // seconds of standing still before looking over a shoulder
const LOCKER_FACES = [[0, 1], [1, 0], [0, -1], [-1, 0]];
const AGENT_HINTS = {
  0: 'listen_recorder shows where the next page is, and chalk marks a wall.',
  4: 'Lockers are hiding places (hide, or use a locker id). Some hold carbon copies.',
};
// Events worth cutting an action short for, so the agent can react.
export const URGENT = new Set(['chat', 'sighting', 'hunt', 'measured', 'ending', 'vote', 'page', 'begin', 'lost', 'disconnected', 'silence-unheld', 'carbon']);

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const between = (a, b) => a + Math.random() * (b - a);
const quote = (s) => JSON.stringify(String(s));

export class Bot {
  constructor(log = () => {}) {
    this.log = log;
    this.reflexes = { hold_still_in_silence: true, watch_it: true, survive_hunts: true, auto_torch: true };
    this.events = [];
    this.cursor = 0;
    this.seq = 0;
    this.listeners = new Set();
    this.ws = null;
    this.resetSession();
  }

  resetSession() {
    this.id = null;
    this.name = '';
    this.roster = [];
    this.phase = 'lobby';
    this.mode = 'offline';
    this.endingKey = null;
    this.order = null;
  }

  // ---------- connection ----------

  connect(address, name) {
    this.leave();
    const url = socketUrl(address);
    this.name = name;
    this.token = this.token ?? `mcp-${randomUUID()}`;
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(url, { maxPayload: 1_000_000 });
      this.ws = ws;
      let welcomed = false;
      let refusal = null;
      const timeout = setTimeout(() => ws.terminate(), 8000);
      ws.on('open', () => this.send({ t: 'hello', v: PROTOCOL, name, token: this.token }));
      ws.on('error', () => {});
      ws.on('message', (data) => {
        if (this.ws !== ws) return;
        let msg;
        try { msg = JSON.parse(data.toString()); } catch { return; }
        if (msg.t === 'refused') refusal = msg.reason;
        if (msg.t === 'welcome') {
          welcomed = true;
          clearTimeout(timeout);
          this.id = msg.id;
          this.roster = msg.roster;
          this.phase = msg.phase;
          this.mode = 'lobby';
          this.name = msg.roster.find((r) => r.id === msg.id)?.name ?? name;
          this.startLoop();
          resolve();
          return;
        }
        try {
          this.receive(msg);
        } catch (err) {
          this.log(`could not handle ${msg.t}: ${err.stack}`);
        }
      });
      ws.on('close', () => {
        clearTimeout(timeout);
        if (!welcomed) {
          reject(new Error(refusal ?? `Could not reach a game server at ${url}. Is HOST.bat running, and (from another computer) is Tailscale connected?`));
          return;
        }
        if (this.ws !== ws) return;
        this.stopLoop();
        this.ws = null;
        this.mode = 'offline';
        this.finishOrder({ ok: false, reason: 'the connection closed' });
        this.event('disconnected', 'Lost the connection to the game server.');
      });
    });
  }

  leave() {
    this.stopLoop();
    this.finishOrder({ ok: false, reason: 'left the game' });
    const ws = this.ws;
    this.ws = null;
    ws?.close();
    this.resetSession();
    this.events = [];
    this.cursor = this.seq;
  }

  get connected() {
    return !!this.ws && this.mode !== 'offline';
  }

  get inWorld() {
    return ['wake', 'play', 'measured', 'spectate'].includes(this.mode);
  }

  send(msg) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(msg));
  }

  // ---------- event log ----------

  event(kind, text) {
    this.events.push({ seq: ++this.seq, at: Date.now(), kind, text });
    if (this.events.length > 120) this.events.shift();
    for (const fn of this.listeners) fn(kind, text);
  }

  // Everything that has happened since the agent last heard.
  drain() {
    const fresh = this.events.filter((e) => e.seq > this.cursor);
    this.cursor = this.seq;
    return fresh.map((e) => {
      const ago = Math.round((Date.now() - e.at) / 1000);
      return `- ${ago > 2 ? `(${ago}s ago) ` : ''}${e.text}`;
    });
  }

  pendingUrgent(kinds = URGENT) {
    return this.events.find((e) => e.seq > this.cursor && kinds.has(e.kind));
  }

  // ---------- world ----------

  beginWorld({ snapshot, spawn, intro, you }) {
    this.finishOrder({ ok: false, reason: 'a new survey began' });
    this.gen = new Generator(snapshot.seed);
    this.lights = new LightField(this.gen);
    this.player = new Player(null);
    this.player.teleport(spawn.x, spawn.z, -Math.PI / 2);
    this.memory = new Memory();
    this.nav = new Navigator(this.gen, this.memory);
    this.origin = { x: 10.5, z: 10.5 };
    this.time = 0;
    this.light = 1;
    this.lightTimer = 0;
    this.senseTimer = 0;
    this.stage = snapshot.stage;
    this.carbons = snapshot.carbons;
    this.measurements = you.measurements;
    this.collected = new Set(snapshot.collected);
    this.chalk = [...snapshot.chalk];
    this.marks = [];
    this.chair = null;
    this.phone = null;
    this.target = null;
    this.targetSeen = false;
    this.mates = new Map();
    this.entity = null;
    this.sight = { visible: false, since: 0, last: -99 };
    this.watched = 0;
    this.watchRestUntil = 0;
    this.threat = null;
    this.hunting = false;
    this.escape = null;
    this.silence = null;
    this.turnTo = null;
    this.torchManual = false;
    this.measuredFor = null;
    this.endingKey = null;
    this.lastZone = null;
    this.lastCommand = Date.now();
    this.idle = false;
    if (snapshot.target) this.setTarget(snapshot.target);
    if (snapshot.phone) this.placePhone(snapshot.phone);
    this.lights.update(0, spawn.x, spawn.z);
    if (you.out) {
      this.mode = 'spectate';
      this.event('begin', 'You rejoined a survey, but your drawing is already complete: you can only watch and chat.');
    } else {
      this.mode = 'wake';
      this.wakeFor = intro ? 4 : 2;
      this.event('begin', intro
        ? `The survey has begun. ${INTRO.join(' ').replace(/\n/g, ' ')} You wake on damp carpet.`
        : 'You have joined a survey already in progress and wake near a teammate.');
    }
  }

  setTarget(target) {
    this.removeTarget();
    if (target.type === 'exit') {
      this.gen.addClearing(target.cx, target.cz, 1);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) this.gen.reserved.add(cellKey(target.cx + dx, target.cz + dz));
    } else this.gen.reserved.add(cellKey(target.cx, target.cz));
    this.target = { ...target, collider: target.type === 'exit' ? doorCollider(target, target.rot) : pageCollider(target) };
    this.targetSeen = false;
  }

  removeTarget() {
    if (!this.target) return;
    this.gen.reserved.delete(cellKey(this.target.cx, this.target.cz));
    this.target = null;
    this.targetSeen = false;
  }

  placePhone(spot) {
    this.removePhone();
    this.gen.reserved.add(cellKey(spot.cx, spot.cz));
    this.phone = { x: spot.x, z: spot.z, cx: spot.cx, cz: spot.cz, answered: !!spot.answered, ring: 0.5, told: -99, heard: false, collider: phoneCollider(spot) };
  }

  removePhone() {
    if (!this.phone) return;
    this.gen.reserved.delete(cellKey(this.phone.cx, this.phone.cz));
    this.phone = null;
  }

  extraColliders() {
    return [this.target?.collider, this.phone?.collider].filter(Boolean);
  }

  // ---------- server messages ----------

  info(id) {
    return this.roster.find((r) => r.id === id);
  }

  mate(id) {
    let m = this.mates.get(id);
    if (!m) {
      const info = this.info(id);
      if (!info) return null;
      m = { id, name: info.name, color: COLORS[info.color].name, net: null, known: null, visible: false, heardAt: 0 };
      this.mates.set(id, m);
    }
    return m;
  }

  findMate(name) {
    const wanted = String(name ?? '').trim().toLowerCase();
    const all = [...(this.mates?.values() ?? [])];
    return all.find((m) => m.name.toLowerCase() === wanted) ?? (wanted ? all.find((m) => m.name.toLowerCase().startsWith(wanted)) : all.find((m) => !m.net?.out));
  }

  receive(msg) {
    const live = this.inWorld;
    switch (msg.t) {
      case 'roster':
        this.roster = msg.roster;
        this.phase = msg.phase;
        for (const id of [...(this.mates?.keys() ?? [])]) if (!this.info(id)) this.mates.delete(id);
        break;
      case 'joined':
        this.event('team', `${msg.name} joined the survey.`);
        break;
      case 'left':
        this.mates?.delete(msg.id);
        this.event('team', `${msg.name} left the game.`);
        break;
      case 'chat':
        if (msg.from !== this.name) this.event('chat', `CHAT from ${msg.from}: ${quote(msg.text)}`);
        break;
      case 'begin':
        this.beginWorld(msg);
        break;
      case 'tick':
        if (!live) break;
        for (const net of msg.players) {
          if (net.id === this.id) continue;
          const m = this.mate(net.id);
          if (m) m.net = net;
        }
        this.entity = msg.entity;
        break;
      case 'event':
        if (live) this.perform(msg.plan);
        break;
      case 'target':
        if (!live) break;
        this.setTarget(msg.target);
        if (this.stage > 0) this.event('signal', msg.target.type === 'exit' ? 'Your recorder is SCREAMING. Something big has appeared. (seek_signal)' : 'Your recorder is picking something up: the next page. (seek_signal)');
        break;
      case 'targetGone':
        if (live) this.removeTarget();
        break;
      case 'pageTaken': {
        if (!live) break;
        this.removeTarget();
        this.stage = msg.stage;
        const entry = PAGES[msg.stage - 1];
        const who = msg.by === this.id ? 'You' : msg.name;
        this.event('page', `${who} found "${entry.title}" (${msg.stage}/${STORY_PAGES}). Use journal to read it.${entry.hint ? ` Hint: ${AGENT_HINTS[msg.stage - 1] ?? entry.hint}` : ''}`);
        break;
      }
      case 'taken':
        if (!live) break;
        this.collected.add(msg.id);
        for (const t of [...this.memory.things.values()]) if (t.itemId === msg.id) this.memory.things.delete(t.id);
        if (msg.by === this.id && msg.kind === 'battery') this.player.battery = Math.min(1, this.player.battery + 0.45);
        break;
      case 'chalk':
        if (!live) break;
        this.chalk.push(msg.mark);
        if (this.chalk.length > 140) this.chalk.shift();
        break;
      case 'phoneAnswered':
        if (!live) break;
        if (this.phone) this.phone.answered = true;
        if (msg.by === this.id) this.event('phone', `The voice on the phone says: ${PHONE_LINES[Math.min(PHONE_LINES.length - 1, msg.index)].map(quote).join(' ... ')}. The line clicks dead.`);
        else this.event('team', `${msg.name} picked up the ringing phone.`);
        break;
      case 'phoneGone':
        if (live) this.removePhone();
        break;
      case 'carbon':
        if (!live) break;
        this.carbons = Math.max(this.carbons, msg.index + 1);
        this.event('carbon', `${msg.by === this.id ? 'You' : msg.name} found carbon copy ${msg.index + 1}/3 in a locker. Use journal to read it.`);
        break;
      case 'silenceBroken':
        if (live) this.event('silence', msg.by === this.id ? 'YOU moved during the silence. Something noticed.' : `${msg.name} moved during the silence. Something noticed.`);
        break;
      case 'sfx':
        if (live) this.hearSurveyor(msg.kind, msg.at);
        break;
      case 'vanish':
        if (live) this.entityVanished(msg);
        break;
      case 'measured':
        if (live) this.measured(msg);
        break;
      case 'mateMeasured':
        if (live) this.event('team', msg.out ? `A tape snaps shut. ${msg.name}'s drawing is complete: they can only watch now.` : `A tape snaps shut. ${msg.name} has been measured (${msg.count}/${MAX_MEASUREMENTS}).`);
        break;
      case 'dark':
        if (!live) break;
        this.lights.dim({ x: msg.x, z: msg.z, radius: 8, level: 0.03, duration: 40 });
        if (dist(this.player.pos, msg) < 25) this.event('sound', `A bank of lights bangs out, ${whereHeard(this.myView(), msg)}.`);
        break;
      case 'votes':
        this.event('vote', `${msg.by === this.id ? 'Your vote is in' : `${msg.name} votes`}: ${CHOICE_LABELS[msg.choice]} (${msg.cast}/${msg.needed} votes).`);
        break;
      case 'ending': {
        if (!this.inWorld) break;
        this.finishOrder({ ok: false, reason: 'the survey ended' });
        this.mode = 'ended';
        this.endingKey = msg.key;
        const end = ENDINGS[msg.key];
        this.event('ending', `THE SURVEY IS OVER. ${end.title}. ${end.lines.join(' ')}`);
        break;
      }
      default:
        break;
    }
  }

  // The director's happenings, as sounds and lights.
  perform(p) {
    const me = this.myView();
    const heard = (text, at, range = 40) => {
      if (!at || dist(me, at) < range) this.event('sound', at ? `${text} (${whereHeard(me, at)}).` : `${text}.`);
    };
    const dim = (d) => this.lights.dim(d);
    switch (p.name) {
      case 'flicker':
        dim({ x: p.x, z: p.z, radius: p.radius, level: 0.08, duration: p.duration, flicker: true });
        if (dist(me, p) < 14) this.event('ambient', 'The lights nearby stutter.');
        break;
      case 'distant':
        heard(p.sound === 'thud' ? 'A heavy thud' : 'A metallic clank', p.at);
        break;
      case 'creak':
        heard('Something creaks', p.at);
        break;
      case 'knock':
        heard(`${p.count} knocks on a wall`, p.at, 20);
        break;
      case 'footsteps':
        this.event('sound', 'Footsteps behind you, matching your pace.');
        break;
      case 'silence':
        this.silence = { t: 0, duration: p.duration, moved: 0, last: { x: this.player.pos.x, z: this.player.pos.z }, reported: false, told: false };
        dim({ x: me.x, z: me.z, radius: 60, level: 0.42, duration: p.duration, ramp: 0.12 });
        this.event(this.reflexes.hold_still_in_silence ? 'silence' : 'silence-unheld', this.reflexes.hold_still_in_silence
          ? 'THE HUM HAS STOPPED. You freeze (reflex) until it returns.'
          : 'THE HUM HAS STOPPED. Do not move until it returns.');
        break;
      case 'march':
        p.steps.forEach((s, i) => dim({ x: s.x, z: s.z, radius: 3.6, level: 0, duration: 9 - i * 0.55, delay: i * 0.62 }));
        if (dist(me, p.steps[0]) < 34) this.event('ambient', `Lamps are dying one after another, coming toward you from the ${compass(bearingOf(p.steps[0].x - me.x, p.steps[0].z - me.z))}.`);
        break;
      case 'chalk':
        this.marks.push({ ...p.face, text: `a chalk mark nobody on your team made (${p.kind})` });
        break;
      case 'scrawl':
        this.marks.push({ ...p.face, text: `fresh dark writing: "${p.text}"` });
        heard('A long scrape, like something writing', p.at, 20);
        break;
      case 'chair':
        this.chair = { x: p.x, z: p.z, seen: 0, age: 0 };
        heard('A chair leg scrapes', p, 14);
        break;
      case 'phone':
        this.placePhone(p);
        break;
      case 'whisper':
        this.event('sound', 'A whisper right at your ear. No words you can make out.');
        break;
      case 'tape':
        heard('A tape measure being drawn out, then a snap', p.at, 26);
        break;
      case 'glimpse':
        dim({ x: p.spot.x, z: p.spot.z, radius: 4.5, level: 0.3, duration: 8, flicker: true });
        break;
      case 'blackout':
        dim({ x: p.x, z: p.z, radius: 42, level: 0, duration: p.duration, ramp: 0.08 });
        this.event('ambient', 'BLACKOUT. Every light around you is out.');
        break;
      case 'redshift':
        dim({ x: p.x, z: p.z, radius: 34, duration: p.duration, ramp: 4, tint: [0.85, 0.07, 0.04] });
        this.event('ambient', 'The light turns a deep red.');
        break;
      case 'hunt': {
        dim({ x: p.x, z: p.z, radius: 30, level: 0.45, duration: 5, flicker: true });
        this.hunting = true;
        this.huntSince = this.time;
        this.threat = { x: p.spot.x + between(-2, 2), z: p.spot.z + between(-2, 2), at: this.time, seen: false };
        this.event('hunt', `IT IS HUNTING. A long tape draws out and SNAPS (${whereHeard(me, p.spot)}). ${this.reflexes.survive_hunts ? 'Your survival reflex is taking over: it will hide you in a known locker or run.' : 'Break line of sight, hide in a locker, torch off.'}`);
        break;
      }
      default:
        break;
    }
  }

  hearSurveyor(kind, at) {
    const me = this.myView();
    const d = dist(me, at);
    const names = { step: 'Slow, heavy footsteps', tapeOut: 'A tape measure drawing out', tapeSnap: 'A tape measure snapping shut', breath: 'Breathing' };
    const range = kind === 'step' ? 20 : 28;
    if (!names[kind] || d > range) return;
    this.threat = { x: at.x + between(-1.5, 1.5), z: at.z + between(-1.5, 1.5), at: this.time, seen: false };
    if (this.time - (this.heardAt?.[kind] ?? -99) > (kind === 'step' ? 5 : 3)) {
      this.heardAt = { ...this.heardAt, [kind]: this.time };
      // Close by, it is worth stopping whatever you are waiting for.
      this.event(d < 10 ? 'threat' : 'sound', `${names[kind]} (${whereHeard(me, at)}).`);
    }
    // A person would turn to see what made that noise.
    if (kind !== 'step' && !this.hunting && this.reflexes.watch_it) this.turnTo = { x: at.x, z: at.z, from: this.time + REACTION.sound, until: this.time + REACTION.sound + 2.2 };
  }

  entityVanished(msg) {
    const wasHunt = msg.was === 'hunt';
    const noticed = this.time - this.sight.last < 6 || (this.threat && this.time - this.threat.at < 8);
    this.entity = null;
    this.sight.visible = false;
    this.threat = null;
    this.turnTo = null;
    if (wasHunt && this.hunting) {
      this.hunting = false;
      this.huntEnded = this.time;
      this.event('safe', 'A tape snaps shut somewhere and the footsteps are gone. The hunt is over.');
    } else if (noticed) this.event('safe', 'It is gone.');
  }

  measured(msg) {
    this.finishOrder({ ok: false, reason: 'you were measured' });
    this.measurements = msg.count;
    this.mode = 'measured';
    this.measuredFor = { t: 8.7, spot: msg.spot, yaw: msg.yaw, out: msg.out };
    this.hunting = false;
    this.escape = null;
    this.silence = null;
    this.threat = null;
    this.sight.visible = false;
    this.event('measured', `IT CAUGHT YOU AND MEASURED YOUR ${MEASUREMENT_NAMES[msg.count - 1]} (${msg.count}/${MAX_MEASUREMENTS}). ${msg.out ? 'Your drawing is complete.' : 'You black out and will wake somewhere else, away from your team.'}`);
  }

  // ---------- senses ----------

  myView() {
    const p = this.player;
    if (!p) return { x: 0, z: 0, yaw: 0 };
    const h = p.hidden;
    return {
      id: this.id, x: h ? h.x : p.pos.x, z: h ? h.z : p.pos.z, yaw: p.yaw, pitch: p.pitch, eye: p.eye, fov: 74, aspect: 1.78,
      hidden: h ? { exitX: h.exitX, exitZ: h.exitZ } : null, flashOn: p.flashOn, crouching: p.crouching, sprinting: p.sprinting, light: this.light,
    };
  }

  // Walls and darkness limit sight. `range` is how far this kind of thing can be made out.
  canSee(point, { y = 1.2, range = 30, torchRange = 18, nearRange = 3.5, litNeeded = 0.1 } = {}) {
    const me = this.myView();
    const d = dist(me, point);
    if (d > range || !this.gen.lineOfSight(me.x, me.z, point.x, point.z, y)) return false;
    if (d < nearRange) return true;
    if (this.player.flashOn && d < torchRange) {
      const ahead = Math.abs(wrap(bearingOf(point.x - me.x, point.z - me.z) - headingBearing(me.yaw)));
      if (ahead < 0.6) return true;
    }
    return this.lights.levelAt(point.x, point.z) > litNeeded;
  }

  inFront(point, halfAngle = 1.0) {
    const me = this.myView();
    return Math.abs(wrap(bearingOf(point.x - me.x, point.z - me.z) - headingBearing(me.yaw))) < halfAngle;
  }

  seesSurveyor() {
    const e = this.entity;
    if (!e) return false;
    const view = this.myView();
    // Exactly the test the server uses to decide it is being watched, plus darkness.
    if (!SurveyorBrain.prototype.isSeenBy.call({ pos: e, gen: this.gen }, view)) return false;
    return this.canSee(e, { y: 1.7, range: 34, nearRange: 7, litNeeded: 0.06 });
  }

  describeSurveyor() {
    const e = this.entity;
    const pose = { stand: 'standing motionless', measure: 'holding its tape up toward someone, squinting at it', walk: 'walking', run: 'RUNNING' }[e.m] ?? 'standing';
    return `a very tall, faceless figure with arms to its knees, ${pose}, ${whereSeen(this.myView(), e)}`;
  }

  sense(dt) {
    const p = this.player;
    this.memory.observe(this.gen, this.collected, p.pos.x, p.pos.z);

    // The Surveyor.
    const seen = this.seesSurveyor();
    if (seen) {
      if (!this.sight.visible) {
        this.sight.since = this.time;
        if (this.time - this.sight.last > 4) this.event('sighting', `YOU SEE IT: ${this.describeSurveyor()}.${this.reflexes.watch_it && !this.hunting ? ' Your reflex keeps your eyes on it (it only creeps closer while nobody looks).' : ''}`);
      }
      this.sight.last = this.time;
      this.threat = { x: this.entity.x, z: this.entity.z, at: this.time, seen: true };
    }
    this.sight.visible = seen;

    // Teammates: seen, or heard walking.
    for (const m of this.mates.values()) {
      const n = m.net;
      if (!n) continue;
      const wasVisible = m.visible;
      m.visible = !n.hidden && !n.out && this.canSee(n, { y: n.crouch ? 0.95 : 1.5, torchRange: 20, litNeeded: n.torch ? -1 : 0.08 });
      if (m.visible) {
        this.updateKnown(m, n.x, n.z, 'saw');
      } else if (!n.hidden && !n.out && n.speed > 0.35 && dist(p.pos, n) < (n.crouch ? 7 : n.speed > 3 ? 28 : 18) && this.time - m.heardAt > 0.7) {
        m.heardAt = this.time;
        this.updateKnown(m, n.x + between(-1.5, 1.5), n.z + between(-1.5, 1.5), 'heard');
      }
      // Watching someone climb into a locker tells you where they went.
      if (wasVisible && n.hidden) {
        m.sawHide = true;
        this.event('team', `You see ${m.name} climb into a locker.`);
      } else if (!n.hidden) m.sawHide = false;
    }

    // The page or door, the first time it is in sight.
    const t = this.target;
    if (t && !this.targetSeen && this.canSee(t, { y: 1.2, range: 26 })) {
      this.targetSeen = true;
      this.event('found', t.type === 'exit' ? `You can see THE DOOR: a lone door frame, light around its edges, ${whereSeen(this.myView(), t)}. (use "door")` : `You can see it: a small table with ${PAGES[this.stage]?.kind === 'tape' ? 'a cassette player' : 'a page'} on it, ${whereSeen(this.myView(), t)}. (use "page")`);
    }

    const zone = this.gen.zoneAt(p.pos.x, p.pos.z).name;
    if (zone !== this.lastZone) {
      if (this.lastZone) this.event('ambient', `You have entered ${zone}.`);
      this.lastZone = zone;
    }

    if (this.chair) {
      const c = this.chair;
      c.age += dt;
      const looking = this.inFront(c) && this.gen.lineOfSight(p.pos.x, p.pos.z, c.x, c.z);
      if (looking) {
        if (!c.seen) this.event('ambient', `There is a chair ${whereSeen(this.myView(), c)}, turned to face you. It was not there before.`);
        c.seen += dt;
      }
      if ((c.seen > 0.6 && !looking) || dist(p.pos, c) > 30 || (c.age > 90 && !looking)) this.chair = null;
    }
  }

  updateKnown(m, x, z, how) {
    const old = m.known;
    // Which way they were going helps to find them again.
    let heading = old?.heading ?? null;
    if (old && this.time - old.at < 3 && Math.hypot(x - old.x, z - old.z) > 0.25) heading = bearingOf(x - old.x, z - old.z);
    if (!old || how === 'saw' || this.time - old.at > 1.5) m.known = { x, z, at: this.time, how, heading };
  }

  // The recorder: the same reading a person gets from the clicking.
  signal(bearing) {
    const t = this.target;
    if (!t) return 0;
    const p = this.player.pos;
    const d = dist(p, t) || 1;
    const f = vectorFor(bearing);
    const facing = ((t.x - p.x) / d * f.x + (t.z - p.z) / d * f.z + 1) / 2;
    if (d < 4) return 0.85 + facing * 0.15;
    return Math.min(1, 0.04 + facing ** 3 * 0.64 + Math.max(0, 1 - d / 65) * 0.32);
  }

  // What sweeping the recorder tells you: a bearing to about 20 degrees, and rough range.
  signalFix() {
    const t = this.target;
    if (!t) return null;
    const p = this.player.pos;
    const step = Math.PI / 8;
    const bearing = Math.round(bearingOf(t.x - p.x, t.z - p.z) / step) * step;
    const d = dist(p, t);
    // Inside four metres the real recorder jumps to a near-solid tone.
    const range = d < 4 ? 'overwhelming (a few steps away, maybe behind a wall)' : d < 12 ? 'very strong (it is close)' : d < 26 ? 'strong' : d < 44 ? 'moderate' : 'faint (it is far)';
    const guess = d < 4 ? 3 : d < 12 ? 7 : d < 26 ? 18 : d < 44 ? 33 : 48;
    return { bearing, range, guess };
  }

  teamDistances() {
    return [...this.mates.values()].filter((m) => m.net).map((m) => ({ name: m.name, metres: Math.round(dist(this.player.pos, m.net)), out: m.net.out }));
  }

  // ---------- orders ----------

  // An order is something the body keeps doing: travelling, following, looking.
  setOrder(order) {
    this.finishOrder({ ok: false, reason: 'interrupted by a new action' });
    this.nav?.reset();
    return new Promise((resolve) => {
      this.order = { ...order, t: 0, resolve };
    });
  }

  finishOrder(result) {
    const o = this.order;
    this.order = null;
    o?.resolve(result);
  }

  stop() {
    this.finishOrder({ ok: false, reason: 'stopped' });
    this.turnTo = null;
  }

  turnToward(yaw, dt, rate = TURN_RATE) {
    const delta = wrap(yaw - this.player.yaw);
    this.player.yaw += Math.max(-rate * dt, Math.min(rate * dt, delta));
    return Math.abs(delta);
  }

  facePoint(point, dt, height = null) {
    const me = this.myView();
    const d = Math.hypot(point.x - me.x, point.z - me.z);
    const left = this.turnToward(yawFor(bearingOf(point.x - me.x, point.z - me.z)), dt);
    const pitch = height === null ? 0 : Math.atan2(height - me.eye, Math.max(0.6, d));
    this.player.pitch += (pitch - this.player.pitch) * Math.min(1, dt * 8);
    return left;
  }

  // Walk toward a goal, filling in which keys are held. True once there.
  travel(dt, goal, pace, keys) {
    const point = this.nav.steer(dt, this.player.pos, goal, this.extraColliders());
    if (!point) return true;
    const off = this.facePoint(point, dt);
    if (off < 0.5) {
      keys.add('KeyW');
      if (pace === 'run' && off < 0.25) keys.add('ShiftLeft');
    }
    if (pace === 'crouch') keys.add('KeyC');
    return false;
  }

  runOrder(dt, keys) {
    const o = this.order;
    if (!o) return;
    o.t += dt;
    if (o.kind === 'travel') {
      const goal = o.goal();
      if (!goal) return this.finishOrder({ ok: false, reason: 'the destination is gone' });
      if (this.travel(dt, goal, o.pace, keys)) this.finishOrder({ ok: true });
      else if (this.nav.failures >= 7) this.finishOrder({ ok: false, reason: 'no way through from here; try another direction' });
    } else if (o.kind === 'face') {
      const point = o.point?.();
      if (point) this.facePoint(point, dt, o.height ?? null);
      else {
        this.turnToward(yawFor(o.bearing), dt, 3);
        this.player.pitch *= 0.9;
      }
      if (o.back) keys.add('KeyS');
      if (o.t >= o.seconds) this.finishOrder({ ok: true });
    } else if (o.kind === 'sweep') {
      // A real turn on the spot: anything it passes over is genuinely looked at.
      this.player.yaw += (dt / o.seconds) * Math.PI * 2;
      this.player.pitch = 0;
      if (o.t >= o.seconds) this.finishOrder({ ok: true });
    } else if (o.kind === 'seek') this.runSeek(dt, o, keys);
    else if (o.kind === 'follow') this.runFollow(dt, o, keys);
    return undefined;
  }

  runSeek(dt, o, keys) {
    const t = this.target;
    if (!t) return this.finishOrder({ ok: false, reason: 'the signal went quiet' });
    let goal;
    if (this.targetSeen) goal = { x: t.x, z: t.z, radius: 1.7, sight: true };
    else {
      const fix = this.signalFix();
      o.close = fix.guess <= 18 ? (o.close ?? 0) + dt : 0;
      o.refresh = (o.refresh ?? 0) - dt;
      if (o.refresh <= 0 || !o.goal || dist(this.player.pos, o.goal) < 1.8) {
        const v = vectorFor(fix.bearing);
        const estimate = { x: this.player.pos.x + v.x * fix.guess, z: this.player.pos.z + v.z * fix.guess };
        // Close for a while and still no sight of it: the recorder points through a
        // wall, so go and check the places nearby that have not been looked at.
        const corner = o.close > 14 ? this.unexplored(estimate, o.tried ??= new Map()) : null;
        o.refresh = corner ? 9 : 2.5;
        o.goal = { ...(corner ?? estimate), radius: 1.5 };
      }
      goal = o.goal;
    }
    if (this.travel(dt, goal, o.pace, keys)) {
      if (this.targetSeen) {
        this.facePoint(t, 1, 0.9);
        this.finishOrder({ ok: true, reason: t.type === 'exit' ? 'You are standing at the door.' : 'You are beside the page.' });
      } else o.refresh = 0;
    }
    return undefined;
  }

  // A square near a point that has not been checked: unseen first, then not yet walked.
  unexplored(around, tried) {
    const ax = cellOf(around.x);
    const az = cellOf(around.z);
    const me = this.player.pos;
    let best = null;
    for (let dz = -4; dz <= 4; dz++) {
      for (let dx = -4; dx <= 4; dx++) {
        const key = cellKey(ax + dx, az + dz);
        const x = (ax + dx + 0.5) * CELL;
        const z = (az + dz + 0.5) * CELL;
        const score = Math.hypot(x - around.x, z - around.z) + Math.hypot(x - me.x, z - me.z) * 0.6
          + (this.memory.seen.has(key) ? 4 : 0) + (this.memory.visits.get(key) ?? 0) * 7 + (tried.get(key) ?? 0) * 12;
        if (!best || score < best.score) best = { score, x, z, key };
      }
    }
    tried.set(best.key, (tried.get(best.key) ?? 0) + 1);
    return best;
  }

  runFollow(dt, o, keys) {
    const m = this.mates.get(o.mate);
    if (!m?.net) return this.finishOrder({ ok: false, reason: 'they are no longer in the game' });
    if (m.net.out) return this.finishOrder({ ok: false, reason: `${m.name} is out of the survey` });
    const known = m.known;
    const fresh = known && this.time - known.at < 1.6;
    if (m.visible) {
      o.lost = 0;
      o.toldLost = false;
      const gap = dist(this.player.pos, m.net);
      if (gap > o.distance + 0.6 || o.moving) {
        const pace = m.net.crouch ? 'crouch' : gap > o.distance + 4.5 ? 'run' : 'walk';
        o.moving = !this.travel(dt, { x: m.net.x, z: m.net.z, radius: o.distance, sight: true }, pace, keys);
      } else {
        this.facePoint(m.net, dt * 0.5);
        if (m.net.crouch) keys.add('KeyC');
      }
      return undefined;
    }
    o.moving = false;
    o.lost = (o.lost ?? 0) + dt;
    if (m.sawHide && known) {
      // You watched them climb in: wait outside.
      if (dist(this.player.pos, known) > 3.5) this.travel(dt, { x: known.x, z: known.z, radius: 3 }, 'walk', keys);
      return undefined;
    }
    if (known && (fresh || (!o.searching && dist(this.player.pos, known) > 1.2))) {
      o.searching = false;
      this.travel(dt, { x: known.x, z: known.z, radius: 1 }, dist(this.player.pos, known) > 7 ? 'run' : 'walk', keys);
      return undefined;
    }
    // Lost them. Carry on the way they were going, then use the distance readout:
    // keep a direction while it shrinks, change it when it grows.
    o.searching = true;
    o.search ??= { bearing: known?.heading ?? headingBearing(this.player.yaw), t: 0, last: null, turn: 1 };
    const s = o.search;
    s.t -= dt;
    if (s.t <= 0) {
      const gap = dist(this.player.pos, m.net);
      if (s.last !== null && gap > s.last - 1.5) {
        s.bearing += (Math.PI / 2) * s.turn;
        if (gap > s.last + 2) { s.bearing += (Math.PI / 2) * s.turn; s.turn *= -1; }
      }
      s.last = gap;
      s.t = 4;
      const v = vectorFor(s.bearing);
      s.goal = { x: this.player.pos.x + v.x * 11, z: this.player.pos.z + v.z * 11, radius: 1.5 };
    }
    if (this.travel(dt, s.goal, 'walk', keys)) s.t = 0;
    if (o.lost > 14 && !o.toldLost) {
      o.toldLost = true;
      this.event('lost', `You have lost sight of ${m.name} (${Math.round(dist(this.player.pos, m.net))} m away by the team readout). Still searching. Asking them in chat or having them stand still helps.`);
    }
    return undefined;
  }

  // ---------- reflexes ----------

  knownLockers(maxDistance = 18) {
    const taken = new Set([...this.mates.values()].map((m) => m.net?.locker).filter(Boolean));
    return [...this.memory.things.values()]
      .filter((t) => t.kind === 'locker' && !taken.has(cellKey(t.cx, t.cz)) && dist(this.player.pos, t) < maxDistance)
      .sort((a, b) => dist(this.player.pos, a) - dist(this.player.pos, b));
  }

  lockerFront(thing) {
    const face = LOCKER_FACES[thing.prop.rot & 3];
    return { x: thing.x + face[0] * 0.82, z: thing.z + face[1] * 0.82, radius: 0.4 };
  }

  climbIn(thing) {
    this.player.hide(thing.prop);
    this.player.flashOn = false;
    if (this.stage >= 5 && this.carbons < 3) this.send({ t: 'searched', key: cellKey(thing.cx, thing.cz) });
  }

  climbOut() {
    if (!this.player.hidden) return false;
    this.player.unhide();
    return true;
  }

  survive(dt, keys) {
    this.escape ??= { plan: null, t: 0, hidByReflex: false };
    const e = this.escape;
    if (this.player.hidden) return;
    const me = this.player.pos;
    const threat = this.threat;
    const close = this.sight.visible && threat && dist(me, threat) < 10;
    e.t -= dt;
    if (e.t <= 0 || !e.plan) {
      e.t = 2.5;
      const locker = !close && this.knownLockers(18).find((l) => !threat || (dist(threat, l) > 5 && dist(me, l) < dist(threat, l) + 3));
      if (locker) {
        if (e.plan?.locker?.id !== locker.id) this.nav.reset();
        e.plan = { locker };
      } else {
        const away = threat ? bearingOf(me.x - threat.x, me.z - threat.z) : headingBearing(this.player.yaw);
        // Take whichever way, roughly away from it, lets you get furthest.
        let best = null;
        for (const offset of [0, 0.7, -0.7, 1.4, -1.4]) {
          const v = vectorFor(away + offset);
          let open = 0;
          while (open < 18 && this.gen.lineOfSight(me.x, me.z, me.x + v.x * (open + 1.5), me.z + v.z * (open + 1.5))) open += 1.5;
          const score = open - Math.abs(offset) * 3;
          if (!best || score > best.score) best = { score, v };
        }
        e.plan = { flee: { x: me.x + best.v.x * 16, z: me.z + best.v.z * 16, radius: 1.5 } };
      }
    }
    const goal = e.plan.locker ? this.lockerFront(e.plan.locker) : e.plan.flee;
    if (this.travel(dt, goal, 'run', keys)) {
      if (e.plan.locker && !close) {
        this.climbIn(e.plan.locker);
        e.hidByReflex = true;
        this.event('safe', `Reflex: you are inside ${e.plan.locker.id}, torch off. Stay still until the hunt ends.`);
      } else e.t = 0;
    }
  }

  control(dt) {
    const keys = new Set();
    const frozen = this.silence && this.reflexes.hold_still_in_silence && this.silence.t >= REACTION.silence;
    // A rest is over early if it has come closer since the reflex let go.
    if (this.time < (this.watchRestUntil ?? 0) && this.threat && dist(this.player.pos, this.threat) < Math.min(14, this.restGap - 3)) this.watchRestUntil = 0;
    let watching = this.reflexes.watch_it && !this.hunting && this.threat?.seen && this.time - this.sight.last < 1.5
      && this.time - this.sight.since >= REACTION.sight && this.time >= (this.watchRestUntil ?? 0);
    if (watching) {
      this.watched = (this.watched ?? 0) + dt;
      if (this.watched > WATCH_HOLD) {
        watching = false;
        this.watched = 0;
        this.watchRestUntil = this.time + WATCH_REST;
        this.restGap = dist(this.player.pos, this.threat);
        this.event('team', 'It has not gone. Your reflex stops holding you, so you can move again (use watch to keep looking at it).');
      }
    } else if (this.time - this.sight.last > 3) this.watched = 0;

    if (this.hunting && this.time - this.huntSince > 95) this.hunting = false; // safety net

    // Nobody stands staring one way for ever. This matters: to the server, something
    // out there in the dark counts as watched even when it is too dark to make out,
    // so a motionless body can hold the Surveyor, and the next page, frozen for good.
    // Not while something was just heard close by, though: then keep facing it. (The
    // frozen case only happens far off, because up close a stare drives it away.)
    const nearby = this.threat && this.time - this.threat.at < 25 && dist(this.player.pos, this.threat) < 15;
    const holding = nearby || watching || this.hunting || frozen || this.player.hidden || this.order?.kind === 'face' || this.order?.kind === 'sweep';
    this.stillFor = holding || this.player.speed > 0.2 ? 0 : (this.stillFor ?? 0) + dt;
    if (this.stillFor > GLANCE_AFTER && !this.turnTo) {
      this.stillFor = 0;
      this.glanceSide = -(this.glanceSide ?? -1);
      const v = vectorFor(headingBearing(this.player.yaw) + this.glanceSide * between(1.7, 2.6));
      this.turnTo = { x: this.player.pos.x + v.x * 5, z: this.player.pos.z + v.z * 5, from: this.time, until: this.time + 3 };
    }

    if (this.hunting && this.reflexes.survive_hunts) {
      if (this.time - this.huntSince >= REACTION.hunt && !frozen) this.survive(dt, keys);
    } else if (this.escape) {
      // After the hunt: stay put a few seconds, then come out if the reflex put you in.
      if (!this.escape.hidByReflex) this.escape = null;
      else if (this.time - (this.huntEnded ?? 0) > 4) {
        if (this.climbOut()) this.event('safe', 'Reflex: it has been quiet for a while, so you climbed out of the locker.');
        this.escape = null;
        this.nav.reset();
      }
    } else if (watching) {
      this.facePoint(this.threat, dt, 2.0);
      if (!frozen && dist(this.player.pos, this.threat) < 5) keys.add('KeyS');
    } else if (this.turnTo && this.time >= this.turnTo.from && !this.player.hidden) {
      this.facePoint(this.turnTo, dt);
      if (this.time > this.turnTo.until) this.turnTo = null;
    } else if (!frozen && !this.player.hidden) this.runOrder(dt, keys);

    if (frozen) keys.clear();
    return keys;
  }

  autoTorch() {
    const p = this.player;
    if (!this.reflexes.auto_torch || this.torchManual) return;
    if (p.hidden || this.hunting) p.flashOn = false;
    else if (this.light < 0.1 && p.battery > 0.04) p.flashOn = true;
    else if (this.light > 0.3) p.flashOn = false;
  }

  // ---------- the loop ----------

  startLoop() {
    this.stopLoop();
    let last = performance.now();
    let sendTimer = 0;
    this.loop = setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      try {
        if (this.inWorld) this.update(dt);
        sendTimer -= dt;
        if (sendTimer <= 0 && this.inWorld) {
          sendTimer = 1 / TICK_HZ;
          this.sendState();
        }
      } catch (err) {
        this.log(`body update failed: ${err.stack}`);
      }
    }, 1000 / LOOP_HZ);
  }

  stopLoop() {
    clearInterval(this.loop);
    this.loop = null;
  }

  update(dt) {
    this.time += dt;
    const p = this.player;
    this.lightTimer -= dt;
    if (this.lightTimer <= 0) {
      this.lightTimer = 0.2;
      this.lights.update(this.time, p.pos.x, p.pos.z);
      this.light = this.lights.levelAt(p.pos.x, p.pos.z);
      // A lamp always works over the thing you are looking for.
      if (this.target) this.lights.info(Math.round((this.target.x - CELL / 2) / LIGHT_SPACING), Math.round((this.target.z - CELL / 2) / LIGHT_SPACING)).state = 'steady';
    }

    // If the agent has stopped playing, stand still and be treated as paused.
    const idle = Date.now() - this.lastCommand > IDLE_AWAY_SECONDS * 1000 && !this.busy;
    if (idle && !this.idle) {
      this.finishOrder({ ok: false, reason: 'idle' });
      this.event('team', 'Nobody has driven this player for a while, so it is marked as away until the next action.');
    }
    this.idle = idle;

    if (this.mode === 'wake') {
      this.wakeFor -= dt;
      if (this.wakeFor <= 0) this.mode = 'play';
      return;
    }
    if (this.mode === 'measured') {
      const m = this.measuredFor;
      m.t -= dt;
      if (m.t > 0) return;
      this.lights.clearDimmers();
      if (m.out) {
        this.mode = 'spectate';
        this.event('team', 'You can only watch and chat now.');
        return;
      }
      p.teleport(m.spot.x, m.spot.z, m.yaw);
      this.nav.reset();
      this.mode = 'play';
      this.event('team', 'You wake somewhere else. Something of yours is not with you. Find your team again.');
      return;
    }
    if (this.mode !== 'play') return;

    this.senseTimer -= dt;
    if (this.senseTimer <= 0) {
      this.sense(0.1);
      this.senseTimer = 0.1;
    }

    const keys = this.idle ? new Set() : this.control(dt);
    const input = { down: (...codes) => codes.some((c) => keys.has(c)) };
    p.update(dt, input, collidersNear(this.gen, p.pos.x, p.pos.z, this.extraColliders()), this.gen.zoneAt(p.pos.x, p.pos.z).step);
    this.autoTorch();
    if (p.flashOn) {
      p.battery = Math.max(0, p.battery - dt / 420);
      if (p.battery === 0) p.flashOn = false;
    }
    this.updateSilence(dt);
    this.updatePhone(dt);
  }

  updateSilence(dt) {
    const s = this.silence;
    if (!s) return;
    s.t += dt;
    const p = this.player.pos;
    if (s.t > 1.1) s.moved += Math.hypot(p.x - s.last.x, p.z - s.last.z);
    s.last = { x: p.x, z: p.z };
    if (!s.reported && s.moved > 0.55 && this.stage >= 2) {
      s.reported = true;
      this.send({ t: 'brokeSilence' });
    }
    if (s.t >= s.duration) {
      this.silence = null;
      this.nav.reset();
      this.event('silence', 'The hum is back. You can move.');
    }
  }

  updatePhone(dt) {
    const ph = this.phone;
    if (!ph || ph.answered) return;
    ph.ring -= dt;
    if (ph.ring > 0) return;
    ph.ring = 4.2;
    const d = dist(this.player.pos, ph);
    if (d < 40 && this.time - ph.told > 25) {
      // Only the first ring is news; the rest are reminders.
      const kind = ph.heard ? 'sound' : 'phone';
      ph.told = this.time;
      ph.heard = true;
      this.event(kind, `A telephone is ringing (${whereHeard(this.myView(), ph)}). (use "phone")`);
    }
  }

  sendState() {
    const v = this.myView();
    let status = this.mode;
    if (status === 'wake') status = 'wake';
    else if (this.idle) status = 'paused';
    this.send({
      t: 'state', status, x: v.x, z: v.z, yaw: v.yaw, pitch: v.pitch, eye: v.eye, fov: v.fov, aspect: v.aspect,
      hidden: v.hidden, flashOn: v.flashOn, crouching: v.crouching, sprinting: v.sprinting, light: v.light,
      speed: this.mode === 'play' ? this.player.speed : 0,
      locker: this.player.hidden ? `${this.player.hidden.prop.cx},${this.player.hidden.prop.cz}` : null,
    });
  }

  // ---------- one-off actions ----------

  chalkWall(kind) {
    if (!CHALK_KINDS.includes(kind) || this.player.hidden) return null;
    const p = this.player.pos;
    const faces = wallFacesNear(this.gen, p.x, p.z, 0, 4)
      .filter((f) => Math.hypot(f.x - p.x, f.z - p.z) < 2.6 && this.gen.lineOfSight(p.x, p.z, f.x + f.nx * 0.05, f.z + f.nz * 0.05));
    if (!faces.length) return null;
    const score = (f) => Math.abs(wrap(bearingOf(f.x - p.x, f.z - p.z) - headingBearing(this.player.yaw))) + Math.hypot(f.x - p.x, f.z - p.z) * 0.4;
    faces.sort((a, b) => score(a) - score(b));
    const f = faces[0];
    this.player.yaw = yawFor(bearingOf(-f.nx, -f.nz));
    const mark = { x: f.x, z: f.z, nx: f.nx, nz: f.nz, y: 1.4, kind };
    this.send({ t: 'chalk', mark });
    return mark;
  }
}
