// THE LONG HUM — bootstraps the engine and runs the game's state machine.
import * as THREE from 'three';
import { CELL, STORY_PAGES, MAX_MEASUREMENTS, MEASUREMENT_NAMES } from './config.js';
import { Generator, cellKey } from './world/generator.js';
import { ChunkManager, wallQuad } from './world/chunks.js';
import { createTextures, chalkTexture } from './render/textures.js';
import { LightField } from './render/lightfield.js';
import { Materials } from './render/materials.js';
import { GeoBuilder, disposeGroup } from './render/geobuilder.js';
import { Post } from './render/post.js';
import { AudioEngine } from './audio/audio.js';
import { Voice } from './audio/voice.js';
import { Player, Input } from './player.js';
import { Surveyor } from './entity/surveyor.js';
import { Director, aimWall } from './director.js';
import { Story } from './story/story.js';
import { INTRO, PAGES, CARBONS, ENDINGS, WAKE_THOUGHTS } from './story/script.js';
import { UI } from './ui.js';
import { multiplayerMethods } from './net/game-mp.js';
import { CHOICE_LABELS } from './net/protocol.js';

window.__longHumBooted = true;

const SAVE_KEY = 'longhum.save.v1';
const SETTINGS_KEY = 'longhum.settings.v1';
const DEFAULTS = {
  quality: 'medium', gamma: 1, fov: 74, vhs: 0.75, volume: 0.8, sensitivity: 1,
  voices: true, headBob: true, invertY: false, reduceFlashing: false,
};
const QUALITY = {
  low: { scale: 0.62, shadows: 0 },
  medium: { scale: 0.85, shadows: 1 },
  high: { scale: 1.25, shadows: 1 },
};

const store = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch { /* private mode */ }
  },
};

const freshState = (seed) => ({
  seed, stage: 0, measurements: 0, carbons: 0, lockers: [], composure: 0.85, playtime: 0,
  ruleKnown: false, silenceTaught: false, torchHinted: false, hunted: false, phonesAnswered: 0, chalk: [],
});

const randomSeed = () => (Math.random() * 0xffffffff) >>> 0;

class Game {
  constructor() {
    this.debug = location.hash.includes('debug');
    this.settings = { ...DEFAULTS, ...(store.get(SETTINGS_KEY) ?? {}) };
    const canvas = document.getElementById('game');
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);
    this.camera = new THREE.PerspectiveCamera(this.settings.fov, 1, 0.05, 90);

    this.state = freshState(randomSeed());
    this.gen = new Generator(this.state.seed);
    this.lights = new LightField(this.gen);
    this.materials = new Materials(createTextures(), this.lights);
    this.world = new ChunkManager(this.scene, this.gen, this.materials, this.lights);
    this.post = new Post(this.renderer);
    this.audio = new AudioEngine();
    this.audio.volume = this.settings.volume;
    this.voice = new Voice(this.settings);
    this.ui = new UI();
    this.player = new Player(this.camera);
    this.input = new Input(this);
    this.entity = new Surveyor(this.scene, this.materials, this.gen, this.audio);
    this.director = new Director(this);
    this.story = new Story(this);
    this.chalkMeshes = [];
    this.mp = null; // set while connected to a multiplayer server
    this.mpWorld = false;

    this.mode = 'title';
    this.time = 0;
    this.surface = 'carpet';
    this.lightLevel = 1;
    this.lightTimer = 0;
    this.interaction = null;
    this.sequence = null;
    this.fade = 0;
    this.blink = 1;
    this.fear = 0;
    this.heartTimer = 0;
    this.breathTimer = 0;
    this.slow = 0;
    this.saveTimer = 0;

    this.player.onStep = (surface, loudness) => {
      this.audio.footstep(surface, loudness);
      this.director.footstep(surface, loudness);
    };
    this.entity.events.onMeasure = () => this.takeMeasurement();
    this.entity.events.onVanish = (was, reason, pos) => this.entityGone(was, reason, pos);

    this.bind();
    this.applySettings();
    addEventListener('resize', () => this.resize());
    this.toTitle();
    this.clock = performance.now();
    requestAnimationFrame((t) => this.frame(t));
  }

  isCapturing() {
    return ['play', 'wake', 'reading', 'journal', 'cards', 'spectate'].includes(this.mode);
  }

  freshState(seed) {
    return freshState(seed);
  }

  // What the world (and the Surveyor) can know about this player.
  localView() {
    const p = this.player;
    const h = p.hidden;
    return {
      id: this.mp?.id ?? 'me', x: h ? h.x : p.pos.x, z: h ? h.z : p.pos.z, yaw: p.yaw, pitch: p.pitch, eye: p.eye,
      fov: this.camera.fov, aspect: this.camera.aspect, hidden: h ? { exitX: h.exitX, exitZ: h.exitZ } : null,
      flashOn: p.flashOn, crouching: p.crouching, sprinting: p.sprinting, light: this.lightLevel, busy: false, away: false,
    };
  }

  bind() {
    const { ui } = this;
    ui.bindSettings(this.settings, () => {
      this.applySettings();
      store.set(SETTINGS_KEY, this.settings);
    });
    ui.on('btn-new', () => this.newGame());
    ui.on('btn-continue', () => this.continueGame());
    ui.on('btn-resume', () => this.resume());
    ui.on('btn-quit', () => this.toTitle());
    ui.on('btn-ending', () => (this.mp ? this.showLobby() : this.toTitle()));
    ui.on('btn-mp', () => this.openMultiplayerMenu());
    ui.on('mp-connect', () => this.connectMultiplayer());
    ui.on('lobby-start', () => this.mp?.send({ t: 'start' }));
    ui.on('lobby-leave', () => this.toTitle());
    ui.bindMultiplayer(() => this.connectMultiplayer(), (text) => this.sendChat(text));
    ui.on('reader-close', () => this.closeReader());
    ui.on('journal-close', () => this.closeJournal());
    ui.on('cards', () => this.advanceCard());
    for (const b of document.querySelectorAll('[data-choice]')) b.addEventListener('click', () => this.choose(b.dataset.choice));
    this.canvas.addEventListener('click', () => {
      if (['play', 'wake', 'spectate'].includes(this.mode) && !document.pointerLockElement) this.lock();
    });
    document.addEventListener('pointerlockchange', () => {
      if (!document.pointerLockElement && ['play', 'wake', 'spectate'].includes(this.mode) && !this.debug) this.pause();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && ['play', 'wake', 'spectate'].includes(this.mode)) this.pause();
      if (this.inWorld()) this.mp.sendState();
    });
  }

  applySettings() {
    const s = this.settings;
    this.camera.fov = s.fov;
    this.camera.updateProjectionMatrix();
    this.audio.setVolume(s.volume);
    this.lights.reduceFlashing = s.reduceFlashing;
    this.resize();
  }

  resize() {
    const q = QUALITY[this.settings.quality] ?? QUALITY.medium;
    const w = innerWidth;
    const h = innerHeight;
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    this.post.setSize(w, h, q.scale * (this.settings.quality === 'high' ? dpr : 1));
    this.materials.shared.uShadows.value = q.shadows;
  }

  lock() {
    if (this.debug) return;
    try {
      this.canvas.requestPointerLock()?.catch?.(() => {});
    } catch { /* retried on next click */ }
    clearTimeout(this.lockCheck);
    this.lockCheck = setTimeout(() => {
      if (document.pointerLockElement || !['play', 'wake', 'spectate'].includes(this.mode)) return;
      // In multiplayer a game can start without a click from you, so just ask for one.
      if (this.mp) this.ui.toast('Click to capture the mouse.', 5);
      else this.pause();
    }, 600);
  }

  // ---------- world lifecycle ----------

  resetWorld(seed) {
    this.voice.stop();
    this.director.reset();
    this.story.reset();
    this.entity.clear();
    this.reading = null;
    this.pendingEnding = null;
    this.pendingMeasure = null;
    this.takeSentAt = 0;
    for (const m of this.chalkMeshes) disposeGroup(m);
    this.chalkMeshes = [];
    this.world.disposeAll();
    this.world.collected.clear();
    this.world.extraColliders.length = 0;
    this.gen.seed = seed;
    this.gen.cache.clear();
    this.gen.reserved.clear();
    this.gen.clearings.length = 0;
    this.lights.infos.clear();
    this.lights.clearDimmers();
    this.sequence = null;
    this.interaction = null;
    this.fade = 0;
    this.blink = 1;
    this.fear = 0;
    this.player.hidden = null;
    this.player.flashOn = false;
    this.player.battery = 1;
    this.player.stamina = 1;
    this.ui.clearText();
    this.ui.locker(false);
  }

  loadAround() {
    this.world.update(this.player.pos.x, this.player.pos.z, 99);
    this.lights.update(this.time, this.player.pos.x, this.player.pos.z);
    this.snapAtmosphere();
  }

  toTitle() {
    this.mp?.close();
    this.mp = null;
    this.mpWorld = false;
    this.director.remote = false;
    this.ui.closeChat();
    this.ui.clearChat();
    this.ui.spectate(null);
    this.mode = 'title';
    document.exitPointerLock?.();
    this.audio.resume();
    this.state = freshState(randomSeed());
    this.resetWorld(this.state.seed);
    this.player.teleport(10.5, 10.5, -Math.PI / 2);
    this.loadAround();
    this.audio.ambience({ hum: 0.4, tension: 0.1 });
    this.ui.canContinue(!!store.get(SAVE_KEY));
    this.ui.hud(false);
    this.ui.show('title');
  }

  newGame() {
    this.audio.init();
    store.remove(SAVE_KEY);
    this.state = freshState(randomSeed());
    this.resetWorld(this.state.seed);
    this.player.teleport(10.5, 10.5, -Math.PI / 2);
    this.loadAround();
    this.lock();
    this.startCards();
  }

  startCards() {
    this.mode = 'cards';
    this.ui.hud(false);
    this.ui.show('cards');
    this.ui.cardSkip(true);
    this.sequence = { type: 'cards', i: -1, t: 0 };
    this.audio.ambience({ hum: 0, tension: 0 }, true);
    this.advanceCard();
  }

  advanceCard() {
    const s = this.sequence;
    if (this.mode !== 'cards' || !s) return;
    if (this.mp && !document.pointerLockElement) this.lock();
    s.i++;
    s.t = 0;
    if (s.i >= INTRO.length) {
      this.startWake();
      return;
    }
    this.ui.card(INTRO[s.i], true);
    this.audio.click(500 + s.i * 40, 0.15);
    if (s.i === INTRO.length - 1) {
      this.audio.thud(null, 1);
      this.audio.tapeSnap(null);
    }
  }

  startWake() {
    this.mode = 'wake';
    this.sequence = { type: 'wake', t: 0, said: 0 };
    this.blink = 0;
    this.ui.show();
    this.ui.hud(false);
    if (!document.pointerLockElement) this.lock();
  }

  continueGame() {
    const save = store.get(SAVE_KEY);
    if (!save) return;
    this.audio.init();
    this.state = { ...freshState(save.state.seed), ...save.state };
    this.resetWorld(this.state.seed);
    for (const id of save.collected ?? []) this.world.collected.add(id);
    this.player.teleport(save.x, save.z, save.yaw);
    this.player.battery = save.battery;
    this.loadAround();
    for (const mark of this.state.chalk) this.drawChalk(mark);
    this.story.delay = this.state.stage >= STORY_PAGES ? 10 : 5;
    this.director.grace = 30;
    this.enterPlay();
    this.ui.toast('Survey resumed.', 3);
    this.lock();
  }

  save() {
    // The server holds multiplayer progress; never overwrite the single-player save.
    if (this.mp) return;
    const p = this.player.hidden ? { x: this.player.hidden.exitX, z: this.player.hidden.exitZ } : this.player.pos;
    store.set(SAVE_KEY, {
      state: this.state, x: p.x, z: p.z, yaw: this.player.yaw, battery: this.player.battery,
      collected: [...this.world.collected].slice(-600),
    });
  }

  enterPlay() {
    this.mode = 'play';
    this.ui.show();
    this.ui.hud(true);
    this.audio.resume();
    this.voice.resume();
  }

  pause() {
    if (!['play', 'wake', 'spectate'].includes(this.mode)) return;
    this.pausedFrom = this.mode;
    this.mode = 'paused';
    this.ui.closeChat();
    this.ui.pauseNote(!!this.mp);
    // A shared world cannot be frozen.
    if (this.mp) this.mp.sendState();
    else {
      this.voice.pause();
      this.audio.suspend();
    }
    this.ui.show('pause');
  }

  resume() {
    if (this.mode !== 'paused') return;
    this.mode = this.mp?.out ? 'spectate' : this.pausedFrom ?? 'play';
    if (this.mode === 'wake' && !this.sequence) this.mode = 'play';
    this.ui.show();
    this.ui.hud(this.mode !== 'wake');
    this.audio.resume();
    this.voice.resume();
    this.lock();
  }

  // ---------- reading ----------

  openReader(entry, { onClose = null, back = 'play' } = {}) {
    this.mode = 'reading';
    this.reading = { onClose, back, stopHiss: null };
    this.ui.clearText();
    this.ui.prompt('');
    this.ui.show('reader');
    if (entry.lines) {
      this.ui.reader({ title: entry.title, style: 'tape' });
      this.reading.stopHiss = this.audio.tapeHiss();
      // The tape player keeps running while the transcript fills in.
      this.voice.play(entry.lines, {
        onLine: (line) => this.ui.readerLine(line),
        onDone: () => {
          this.reading?.stopHiss?.();
        },
      });
    } else {
      this.audio.paper();
      this.ui.reader({ title: entry.title, text: entry.text, scrawl: entry.scrawl ?? '', style: entry.style ?? (entry.typed ? 'typed' : '') });
    }
  }

  closeReader() {
    if (this.mode !== 'reading') return;
    const r = this.reading;
    this.reading = null;
    this.voice.stop();
    r.stopHiss?.();
    this.audio.paper();
    if (r.back === 'journal') {
      this.openJournal();
      return;
    }
    this.enterPlay();
    r.onClose?.();
    if (!document.pointerLockElement) this.lock();
  }

  pageEntry(i) {
    const page = PAGES[i];
    if (i !== STORY_PAGES - 1) return page;
    // The final survey file reflects what has really been taken from you.
    const rows = MEASUREMENT_NAMES.map((n, k) => `${`${n} `.padEnd(15, '.')} ${k < this.state.measurements ? 'on file (taken)' : k < 3 ? 'on file (estimated)' : 'pending'}`);
    return { ...page, text: `SUBJECT: THE SURVEYOR WHO IS READING THIS\nDATE FILED: 11/21/1996\n\n${rows.join('\n')}\n\nSURVEYOR'S SIGNATURE: required at exit.` };
  }

  carbonEntry(i) {
    return { ...CARBONS[i], style: 'carbon typed' };
  }

  openJournal() {
    this.mode = 'journal';
    this.ui.show('journal');
    const stage = this.state.stage;
    let objective = stage === 0
      ? 'Find a way out. The recorder is picking something up: hold Q.'
      : stage >= STORY_PAGES
        ? 'Find the door. Follow the signal.'
        : `Follow the signal to Ellery's next page. (${stage}/${STORY_PAGES})${this.state.ruleKnown ? '\nRule: when the hum stops, hold still.' : ''}${stage >= 5 ? '\nRule: hide in lockers. Lights off.' : ''}`;
    if (this.mp) objective += '\nPages and carbon copies are shared by the whole team.';
    this.ui.journal({
      objective,
      entries: Array.from({ length: stage }, (_, i) => this.pageEntry(i)),
      carbons: Array.from({ length: this.state.carbons }, (_, i) => this.carbonEntry(i)),
      measurements: this.state.measurements,
      onOpen: (entry) => this.openReader(entry, { back: 'journal' }),
    });
  }

  closeJournal() {
    if (this.mode !== 'journal') return;
    this.enterPlay();
    if (!document.pointerLockElement) this.lock();
  }

  // ---------- interaction ----------

  findInteraction() {
    const { player, world, camera } = this;
    if (player.hidden) return { label: '[E] Climb out', run: () => this.leaveLocker() };
    let best = null;
    const f = player.heading();
    const consider = (x, y, z, reach, minDot, label, run) => {
      const dx = x - camera.position.x;
      const dz = z - camera.position.z;
      const d = Math.hypot(dx, dz);
      if (d > reach) return;
      const dot = d < 0.35 ? 1 : (dx * f.x + dz * f.z) / d;
      if (dot < minDot) return;
      // Roughly require the eyes to be pointed at the right height too.
      const pitch = Math.atan2(y - camera.position.y, Math.max(0.5, d));
      if (Math.abs(pitch - player.pitch) > 0.95) return;
      if (!this.gen.lineOfSight(camera.position.x, camera.position.z, x, z, 1.2)) return;
      const score = dot - d * 0.12;
      if (!best || score > best.score) best = { score, label, run };
    };

    const target = this.story.target;
    if (target?.type === 'page') {
      const tape = PAGES[this.state.stage].kind === 'tape';
      consider(target.x, 0.75, target.z, 2.1, 0.75, tape ? '[E] Play the cassette' : '[E] Read the page', () => this.takePage());
    } else if (target?.type === 'exit') {
      consider(target.x, 1.2, target.z, 2.2, 0.7, '[E] Open the door', () => this.openExit());
    }

    for (const item of world.itemsNear(player.pos.x, player.pos.z)) {
      if (item.type === 'battery') consider(item.x, 0.5, item.z, 1.8, 0.75, '[E] Take batteries', () => this.takeItem(item));
      else consider(item.x, 0.5, item.z, 1.8, 0.75, '[E] Drink almond water', () => this.takeItem(item));
    }

    for (const p of world.propsNear(player.pos.x, player.pos.z, 1)) {
      if (p.type === 'locker') {
        if (this.mp?.lockerTaken(cellKey(p.cx, p.cz))) consider(p.x, 1.35, p.z, 1.6, 0.72, 'Someone is already inside', () => this.audio.knock({ x: p.x, y: 1.4, z: p.z }, 2));
        else consider(p.x, 1.35, p.z, 1.6, 0.72, '[E] Hide inside', () => this.enterLocker(p));
      }
      else if (p.type === 'vending') {
        const id = `v:${cellKey(p.cx, p.cz)}`;
        if (!world.collected.has(id)) consider(p.x, 1.2, p.z, 1.7, 0.72, '[E] Take almond water', () => {
          if (this.mp) {
            this.mp.send({ t: 'take', id });
            return;
          }
          world.collected.add(id);
          this.applyItem('vending');
        });
      } else if (p.type === 'phone') consider(p.x, 0.85, p.z, 1.7, 0.75, '[E] Pick up the receiver', () => this.director.answerPhone());
    }
    const phone = this.director.phone;
    if (phone) consider(phone.x, 0.85, phone.z, 1.7, 0.75, '[E] Pick up the receiver', () => this.director.answerPhone());
    return best;
  }

  takePage() {
    const index = this.state.stage;
    if (this.mp) {
      if (this.time - this.takeSentAt < 1.5 && this.takeSentAt) return;
      this.takeSentAt = this.time;
      this.mp.send({ t: 'takePage', index });
      return;
    }
    const entry = this.pageEntry(index);
    this.story.removeTarget();
    this.story.delay = 999;
    this.openReader(entry, {
      onClose: () => {
        this.story.completePage();
        if (entry.hint) this.ui.toast(entry.hint, 7);
      },
    });
  }

  takeItem(item) {
    if (this.mp) {
      this.mp.send({ t: 'take', id: item.id });
      return;
    }
    this.world.collect(item);
    this.applyItem(item.type);
  }

  applyItem(kind) {
    if (kind === 'battery') {
      this.player.battery = Math.min(1, this.player.battery + 0.45);
      this.audio.click(1300, 0.5);
      this.ui.toast('Batteries. Calder & Voss stencil.', 2.5);
    } else this.drink(kind === 'vending' ? 'The machine drops one bottle. It was already paid for.' : 'Almond water. Your hands steady.');
  }

  drink(message) {
    this.state.composure = Math.min(1, this.state.composure + 0.45);
    this.audio.drink();
    this.ui.toast(message, 3);
  }

  enterLocker(prop) {
    this.player.hide(prop);
    this.ui.locker(true);
    this.audio.locker(false);
    const key = cellKey(prop.cx, prop.cz);
    const s = this.state;
    if (this.mp) {
      if (s.stage >= 5 && s.carbons < 3) this.mp.send({ t: 'searched', key });
      return;
    }
    if (s.stage >= 5 && s.carbons < 3 && this.entity.state !== 'hunt' && !s.lockers.includes(key)) {
      s.lockers.push(key);
      // The 1st, 2nd and 4th new lockers you search hold a carbon.
      if ([1, 2, 4].includes(s.lockers.length)) {
        const index = s.carbons;
        this.director.later(1, () => {
          if (!this.player.hidden || this.mode !== 'play') {
            s.lockers.pop();
            return;
          }
          s.carbons = index + 1;
          this.save();
          this.openReader(this.carbonEntry(index), { onClose: () => this.ui.toast(`Carbon copy ${s.carbons}/3`, 3) });
        });
      }
    }
  }

  leaveLocker() {
    this.player.unhide();
    this.ui.locker(false);
    this.audio.locker(true);
  }

  chalk() {
    if (this.player.hidden) return;
    const hit = aimWall(this.gen, this.camera, this.player.forward);
    if (!hit) {
      this.ui.toast('Face a wall to chalk it.', 1.5);
      return;
    }
    const kind = this.input.down('KeyA') ? 'left' : this.input.down('KeyD') ? 'right' : this.input.down('KeyW') ? 'up' : 'cross';
    const mark = { x: hit.face.x, z: hit.face.z, nx: hit.face.nx, nz: hit.face.nz, y: hit.y, kind };
    if (this.mp) this.mp.send({ t: 'chalk', mark });
    else this.addChalk(mark);
    this.audio.chalk();
  }

  addChalk(mark) {
    this.state.chalk.push(mark);
    if (this.state.chalk.length > 140) {
      this.state.chalk.shift();
      disposeGroup(this.chalkMeshes.shift());
    }
    this.drawChalk(mark);
  }

  drawChalk(mark) {
    const key = `chalk:${mark.kind}`;
    this.materials.decal(key, () => chalkTexture(mark.kind));
    const b = new GeoBuilder();
    wallQuad(b, `decal:${key}`, mark, mark.y, 0.46, 0.46, 0, 0.02, this.chalkColor(mark));
    const group = b.build(this.materials);
    this.scene.add(group);
    this.chalkMeshes.push(group);
  }

  // ---------- the Surveyor ----------

  entityGone(was, reason, pos) {
    if (!this.mp) this.director.entityRest = was === 'hunt' ? 80 : was === 'stalk' ? 60 : 30;
    if (this.mp ? !this.inWorld() : this.mode !== 'play') return;
    const at = { x: pos.x, y: 2, z: pos.z };
    // With a team, it may have vanished somewhere far from you.
    const near = Math.hypot(pos.x - this.player.pos.x, pos.z - this.player.pos.z) < 30;
    if (reason === 'seen' || reason === 'approached' || reason === 'stared') {
      this.lights.dim({ x: pos.x, z: pos.z, radius: 6.5, level: 0, duration: 1.6, ramp: 0.04, flicker: true });
      this.audio.tapeSnap(at);
      if (!near) return;
      this.director.glitch = 0.7;
      this.state.composure = Math.max(0, this.state.composure - 0.07);
      if (was === 'stalk') this.audio.stinger(0.45);
    } else if (reason === 'lost') {
      this.audio.tapeSnap(at);
      this.director.later(3, () => this.audio.swell());
    }
  }

  // msg is the server's verdict in multiplayer; single-player passes nothing.
  takeMeasurement(msg = null) {
    if (msg ? !this.inWorld() : this.mode !== 'play') return;
    this.reading?.stopHiss?.();
    this.reading = null;
    this.ui.closeChat();
    this.state.measurements = msg ? msg.count : this.state.measurements + 1;
    this.pendingMeasure = msg;
    if (msg) {
      // Show it looming where the server says it caught you.
      const { x, z } = msg.entity;
      const heading = Math.atan2(this.player.pos.x - x, this.player.pos.z - z);
      this.entity.setRemote({ s: 'stalk', x, z, h: heading, p: 0, m: 'measure' });
      this.entity.pos.x = x;
      this.entity.pos.z = z;
      this.entity.draw(heading, 'measure', 0, this.camera);
      this.ui.show();
    }
    this.mode = 'measured';
    this.sequence = { type: 'measured', t: 0, step: 0 };
    this.voice.stop();
    this.audio.ambience({ hum: 0.1, tension: 0.7 });
    this.ui.clearText();
    this.ui.prompt('');
    this.ui.signal(false);
    this.audio.stinger(1);
    this.audio.tapeOut(null, 1.4);
    this.player.shake = 1;
    this.director.glitch = 1;
  }

  relocate() {
    const msg = this.pendingMeasure;
    this.entity.clear();
    this.leaveLockerSilently();
    this.director.removeChair();
    this.lights.clearDimmers();
    if (msg) this.player.teleport(msg.spot.x, msg.spot.z, msg.yaw);
    else {
      this.director.removePhone();
      const spot = this.entity.findSpot(this.player, { min: 22, max: 40, visible: false });
      if (spot) {
        this.world.reserve(spot.cx, spot.cz);
        this.player.teleport(spot.x, spot.z, Math.random() * Math.PI * 2);
      }
    }
    this.loadAround();
  }

  leaveLockerSilently() {
    if (!this.player.hidden) return;
    this.player.unhide();
    this.ui.locker(false);
  }

  // ---------- endings ----------

  openExit() {
    this.mode = 'choice';
    this.audio.creak(null);
    this.audio.swell();
    document.exitPointerLock?.();
    this.ui.prompt('');
    this.ui.choice(this.state.carbons, !!this.mp);
    this.ui.show('choice');
  }

  choose(what) {
    if (this.mode !== 'choice') return;
    if (what === 'back') {
      this.enterPlay();
      this.lock();
      return;
    }
    if (what === 'falsified' && this.state.carbons < 3) return;
    if (this.mp) {
      this.mp.send({ t: 'vote', choice: what });
      this.enterPlay();
      this.ui.toast(`You vote to ${CHOICE_LABELS[what]}. Every surveyor must vote at the door.`, 7);
      this.lock();
      return;
    }
    this.startEnding(what);
  }

  startEnding(key) {
    this.mode = 'ending';
    if (!this.mp) store.remove(SAVE_KEY);
    document.exitPointerLock?.();
    this.audio.resume();
    this.voice.stop();
    this.reading?.stopHiss?.();
    this.reading = null;
    this.entity.clear();
    this.mp?.hideTags();
    this.ui.closeChat();
    this.ui.spectate(null);
    this.ui.endingButton(this.mp ? 'Back to the lobby' : 'Return to title');
    this.fade = 0;
    this.ui.clearText();
    this.ui.locker(false);
    this.ui.hud(false);
    this.ui.endingStart();
    this.ui.show('ending');
    this.sequence = { type: 'ending', key, t: 0, i: 0 };
    this.audio.ambience({ hum: key === 'falsified' ? 0 : 0.18, tension: key === 'measured' ? 0.6 : 0.2 });
    if (key === 'measured') this.audio.tapeSnap(null);
    else this.audio.creak(null);
  }

  updateSequence(dt) {
    const s = this.sequence;
    if (!s || (s.type === 'wake' && this.mode === 'paused')) return;
    s.t += dt;
    if (s.type === 'cards') {
      this.ui.card(null, s.t < 4.6);
      if (s.t > 5.5) this.advanceCard();
    } else if (s.type === 'wake') {
      // Lying on the carpet, blinking, then standing up.
      const t = s.t;
      const open = Math.min(1, Math.max(0, (t - 1) / 4));
      const blinkDip = Math.exp(-(((t - 2.6) / 0.22) ** 2)) + Math.exp(-(((t - 3.9) / 0.18) ** 2));
      this.blink = Math.max(0, Math.min(1, open * 1.1 - blinkDip * 0.8));
      if (t > 1.6 && s.said === 0) { this.ui.subtitle(WAKE_THOUGHTS[0], 2.8); s.said = 1; }
      if (t > 5 && s.said === 1) { this.ui.subtitle(WAKE_THOUGHTS[1], 2.4); s.said = 2; }
      if (t > 9.4) {
        this.sequence = null;
        this.blink = 1;
        this.player.pitch = 0;
        this.enterPlay();
        this.ui.subtitle(WAKE_THOUGHTS[2], 5);
        this.director.later(9, () => this.ui.toast(this.mp ? '[WASD] walk · [Q] recorder + team · [T] chat · [J] journal' : '[WASD] walk · [Q] recorder · [J] journal', 6));
        if (this.mp && !document.pointerLockElement && !this.debug) this.ui.toast('Click to capture the mouse.', 5);
        this.save();
      }
    } else if (s.type === 'measured') {
      this.fade = Math.min(1, Math.max(0, (s.t - 0.9) / 0.7));
      if (s.step === 0 && s.t > 1.9) {
        s.step = 1;
        this.audio.tapeSnap(null);
        const n = this.state.measurements;
        this.ui.show('cards');
        this.ui.cardSkip(false);
        this.ui.card(`MEASUREMENT TAKEN\n\n${MEASUREMENT_NAMES[n - 1]}\n\n${n} of ${MAX_MEASUREMENTS} on file`, true);
      }
      if (s.t > 6.2 && s.step === 1) {
        s.step = 2;
        if (this.state.measurements >= MAX_MEASUREMENTS) {
          this.fade = 1;
          if (!this.mp) this.startEnding('measured');
          else if (this.pendingEnding) this.startEnding(this.pendingEnding);
          else {
            this.mp.out = true;
            this.startSpectate();
          }
          return;
        }
        this.relocate();
        this.ui.show();
        this.state.composure = Math.max(0.25, this.state.composure - 0.25);
        this.director.calm(70);
        this.audio.breath(null, 2);
      }
      if (s.step === 2) {
        this.fade = Math.max(0, 1 - (s.t - 6.2) / 2.5);
        if (s.t > 8.7) {
          this.sequence = null;
          this.fade = 0;
          this.enterPlay();
          this.ui.subtitle('You are somewhere else. Something of yours is not.', 4.5);
          this.save();
          if (this.pendingEnding) this.startEnding(this.pendingEnding);
          else if (!document.pointerLockElement) this.lock();
        }
      }
    } else if (s.type === 'ending') {
      const end = ENDINGS[s.key];
      if (s.i < end.lines.length && s.t > 2 + s.i * 3.8) {
        this.ui.endingLine(end.lines[s.i]);
        this.audio.click(420, 0.12);
        s.i++;
      }
      if (s.i >= end.lines.length && !s.done && s.t > 2 + s.i * 3.8) {
        s.done = true;
        const m = Math.floor(this.state.playtime / 60);
        this.ui.endingFooter(end.title, `Time surveyed: ${m} min · Pages: ${this.state.stage}/${STORY_PAGES} · Carbons: ${this.state.carbons}/3 · Measurements taken: ${this.state.measurements}/${MAX_MEASUREMENTS}`);
      }
    }
  }

  // ---------- per frame ----------

  snapAtmosphere() {
    const zone = this.gen.zoneAt(this.player.pos.x, this.player.pos.z);
    this.materials.shared.uFogColor.value.setRGB(...zone.fog);
    this.materials.shared.uFogDensity.value = zone.density;
    this.zoneName = zone.name;
  }

  updateAtmosphere(dt) {
    const zone = this.gen.zoneAt(this.player.pos.x, this.player.pos.z);
    const k = 1 - Math.exp(-dt * 0.9);
    const u = this.materials.shared;
    const glow = Math.min(1, 0.12 + this.lightLevel * 1.5);
    const target = new THREE.Color(zone.fog[0] * glow, zone.fog[1] * glow, zone.fog[2] * glow);
    u.uFogColor.value.lerp(target, 1 - Math.exp(-dt * 2.5));
    u.uFogDensity.value += (zone.density - u.uFogDensity.value) * k;
    this.surface = zone.step;
    if (zone.name !== this.zoneName) {
      this.zoneName = zone.name;
      if (this.mode === 'play' && this.entity.state !== 'hunt') this.ui.toast(`— ${zone.name} —`, 3.2);
    }
  }

  updatePlay(dt) {
    const { player, input, state } = this;
    if (!this.mp) state.playtime += dt;
    const typing = this.ui.chatOpen;

    if (!typing) {
      if (input.hit('Escape', 'KeyP')) {
        document.exitPointerLock?.();
        this.pause();
        return;
      }
      if (input.hit('KeyJ', 'Tab')) {
        this.openJournal();
        return;
      }
      if (this.mp && input.hit('KeyT', 'Enter')) this.openChat();
    }
    const keys = this.ui.chatOpen ? null : input;
    player.look(input, this.settings.sensitivity, this.settings.invertY);
    player.update(dt, keys, this.world.colliders(player.pos.x, player.pos.z), this.surface);

    if (keys?.hit('KeyF')) {
      if (player.battery > 0) {
        player.flashOn = !player.flashOn;
        this.audio.click(1900, 0.45);
      } else this.ui.toast('The batteries are dead.', 2);
    }
    if (keys?.hit('KeyR', 'Mouse2')) this.chalk();

    const scanning = !!keys?.down('KeyQ') && !player.hidden;
    this.story.update(dt, scanning);
    this.director.update(dt);
    if (this.mode !== 'play') return;
    const sight = { view: this.localView(), camera: this.camera };
    if (this.mp) this.entity.follow(dt, sight);
    else this.entity.update(dt, sight);
    if (this.mode !== 'play') return;

    this.interaction = this.findInteraction();
    this.ui.prompt(this.interaction?.label ?? '');
    if (keys?.hit('KeyE')) this.interaction?.run();
    if (this.mode !== 'play') return;

    // Composure: darkness and the Surveyor wear it down, light slowly restores it.
    const seeing = this.entity.active && this.entity.observed;
    // Standing near someone helps more than you would think.
    const company = !!this.mp?.hasCompany();
    if (seeing) state.composure -= dt * 0.045;
    else if (this.lightLevel < 0.13 && !player.flashOn && !player.hidden) state.composure -= dt * (company ? 0.002 : 0.006);
    else if (this.lightLevel > 0.3 && state.composure < 0.8) state.composure += dt * 0.004;
    if (company && !seeing && state.composure < 0.85) state.composure += dt * 0.003;
    state.composure = Math.max(0, Math.min(1, state.composure));

    // Body sounds.
    const strain = Math.max((0.45 - state.composure) * 2.2, this.director.tension > 0.65 ? this.director.tension : 0, player.stamina < 0.3 ? 0.55 : 0);
    this.heartTimer -= dt;
    if (strain > 0.15 && this.heartTimer <= 0) {
      this.heartTimer = 1.15 - Math.min(1, strain) * 0.55;
      this.audio.heartbeat(Math.min(1, strain) * 0.75);
    }
    this.breathTimer -= dt;
    if (this.breathTimer <= 0 && (player.stamina < 0.55 || (player.hidden && this.entity.active))) {
      this.breathTimer = player.exhausted ? 0.85 : 1.8;
      this.breathOut = !this.breathOut;
      this.audio.breath(null, player.hidden ? 0.45 : 1.1 - player.stamina, this.breathOut);
    }

    this.ui.meters(player.battery, player.flashOn, player.stamina);
    this.ui.signal(scanning, this.story.signal, !!this.story.target);
    this.ui.team(scanning && this.mp ? this.mp.teamList() : null);
    this.ui.rec(state.playtime, state.stage, this.director.glitch > 0.2);
    this.scanStatic = scanning ? 1 - this.story.signal * 0.8 : 0;

    this.saveTimer += dt;
    if (this.saveTimer > 20 && !this.entity.active) {
      this.saveTimer = 0;
      this.save();
    }
  }

  watchPerformance(rawDt) {
    if (this.mode !== 'play' || document.hidden || this.debug) return;
    this.slow = rawDt > 1 / 27 ? this.slow + rawDt : Math.max(0, this.slow - rawDt * 2);
    if (this.slow > 6 && this.settings.quality !== 'low') {
      this.slow = 0;
      this.settings.quality = this.settings.quality === 'high' ? 'medium' : 'low';
      this.ui.syncSetting('quality', this.settings.quality);
      store.set(SETTINGS_KEY, this.settings);
      this.resize();
      this.ui.toast(`Graphics lowered to ${this.settings.quality} to keep things smooth.`, 4);
    }
  }

  frame(now) {
    requestAnimationFrame((t) => this.frame(t));
    const raw = Math.max(0, (now - this.clock) / 1000);
    this.clock = now;
    this.step(Math.min(0.05, raw));
    this.watchPerformance(Math.min(0.25, raw));
  }

  step(dt) {
    const { player, input, camera } = this;
    const frozen = this.mode === 'paused' && !this.mp;
    const worldRunning = this.inWorld() || ['play', 'wake', 'measured', 'title', 'lobby', 'cards'].includes(this.mode);
    if (!frozen) this.time += dt;
    this.scanStatic = 0;

    if (this.mode === 'play') this.updatePlay(dt);
    else if (this.mode === 'reading') {
      if (input.hit('KeyE', 'Space', 'Escape')) this.closeReader();
    } else if (this.mode === 'journal') {
      if (input.hit('KeyJ', 'Tab', 'Escape', 'KeyE')) this.closeJournal();
    } else if (this.mode === 'cards') {
      if (input.hit('Space', 'Enter', 'Mouse0')) this.advanceCard();
    } else if (this.mode === 'spectate') this.updateSpectate();

    if (this.inWorld() && this.mode !== 'play') this.updateShared(dt);

    if (!frozen) {
      this.updateSequence(dt);
      this.voice.update(dt);
      this.ui.update(dt);
    }

    // Camera
    if (this.mode === 'title' || this.mode === 'lobby') {
      player.yaw = -Math.PI / 2 + Math.sin(this.time * 0.07) * 1.15;
      player.pitch = Math.sin(this.time * 0.11) * 0.05;
      player.applyCamera(dt, this.time, { headBob: false, fear: 0 });
    } else if (this.mode === 'cards') {
      player.applyCamera(dt, this.time, { headBob: false, fear: 0 });
    } else if (this.mode === 'wake') {
      const t = this.sequence?.t ?? 10;
      const rise = Math.min(1, Math.max(0, (t - 4.6) / 4.4));
      const e = rise * rise * (3 - 2 * rise);
      player.pitch = 0.5 * (1 - e) + Math.sin(rise * Math.PI) * -0.3;
      player.applyCamera(dt, this.time, { headBob: false, fear: 0.5 * (1 - e), roll: 1.25 * (1 - e), eyeOverride: 0.22 + (1.65 - 0.22) * e });
    } else if (this.mode === 'spectate') {
      player.applyCamera(dt, this.time, { headBob: false, fear: 0, eyeOverride: player.eye });
    } else if (this.mode === 'play' || this.mode === 'measured') {
      player.applyCamera(dt, this.time, { headBob: this.settings.headBob, fear: this.fear });
      if (this.mode === 'measured' && this.entity.root.visible) camera.lookAt(this.entity.pos.x, 2.2, this.entity.pos.z);
    }
    camera.updateMatrixWorld();
    camera.getWorldDirection(player.forward);
    if (this.inWorld()) this.mp.update(dt);
    else this.mp?.hideTags();

    if (worldRunning) {
      this.world.update(player.pos.x, player.pos.z, 1);
      this.lights.update(this.time, player.pos.x, player.pos.z);
      this.lightTimer -= dt;
      if (this.lightTimer <= 0) {
        this.lightTimer = 0.2;
        this.lightLevel = this.lights.levelAt(player.pos.x, player.pos.z);
      }
      this.updateAtmosphere(dt);
    }
    if (!frozen) player.updateTorch(this.mode === 'play' ? dt : 0, this.time, this.materials.shared);
    this.materials.shared.uTime.value = this.time;

    const targetFear = this.mode === 'play' ? Math.min(1, Math.max(0, (0.6 - this.state.composure) / 0.6) * 0.85 + this.director.spike * 0.5 + (this.entity.state === 'hunt' ? 0.22 : 0)) : 0;
    this.fear += (targetFear - this.fear) * (1 - Math.exp(-dt * 1.6));

    if (this.audio.ready) {
      this.audio.listener(camera.position, player.forward);
      if (['play', 'wake', 'reading', 'journal'].includes(this.mode) || (this.inWorld() && ['paused', 'choice', 'spectate'].includes(this.mode))) {
        const silent = !!this.director.silence;
        const reading = this.mode !== 'play';
        const hum = silent ? 0 : (0.22 + this.lightLevel * 0.78) * (reading ? 0.5 : 1);
        this.audio.ambience({ hum, tension: silent ? 0 : this.mode === 'play' ? this.director.tension : 0.1, scanStatic: this.scanStatic }, silent);
        if (silent) this.audio.airGain.gain.setTargetAtTime(0, this.audio.ctx.currentTime, 0.02);
      }
    }

    const u = this.post.u;
    const s = this.settings;
    u.uTime.value = this.time % 1000;
    u.uVhs.value = s.vhs;
    u.uGamma.value = s.gamma;
    u.uFear.value = this.fear;
    u.uGlitch.value = this.director.glitch * (s.reduceFlashing ? 0.3 : 1);
    u.uFade.value = this.fade;
    u.uBlink.value = this.blink;
    u.uFlash.value = 0;
    this.post.render(this.scene, camera);
    input.endFrame();
  }
}

Object.assign(Game.prototype, multiplayerMethods);

function boot() {
  try {
    const game = new Game();
    if (game.debug) window.__game = game;
  } catch (err) {
    console.error(err);
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('loading').innerHTML = `<div class="sub">The game could not start.<br>It needs a browser with WebGL 2 (Chrome, Edge or Firefox).<br><br>${String(err.message ?? err).replace(/</g, '&lt;')}</div>`;
  }
}

// Give the loading text one frame to appear before painting textures.
requestAnimationFrame(() => setTimeout(boot, 30));
