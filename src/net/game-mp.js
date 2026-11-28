// Multiplayer behaviour mixed into the Game class (see main.js).
import { STORY_PAGES } from '../config.js';
import { Multiplayer } from './multiplayer.js';
import { COLORS } from './protocol.js';

const PREFS_KEY = 'longhum.mp.v1';
const WORLD_MODES = new Set(['cards', 'wake', 'play', 'reading', 'journal', 'paused', 'choice', 'measured', 'spectate']);

export const multiplayerMethods = {
  // True while this browser is standing in a shared world.
  inWorld() {
    return !!this.mp && this.mpWorld && WORLD_MODES.has(this.mode);
  },

  openMultiplayerMenu() {
    let prefs = {};
    try { prefs = JSON.parse(localStorage.getItem(PREFS_KEY)) ?? {}; } catch { /* no storage */ }
    // When the page came from a game server, that server is the obvious one to join.
    const served = location.protocol.startsWith('http') ? location.host : '';
    this.ui.multiplayerForm(prefs.name ?? '', served || prefs.address || 'localhost:7777');
  },

  async connectMultiplayer() {
    if (this.connecting) return;
    const { name, address } = this.ui.multiplayerValues();
    if (!name) {
      this.ui.multiplayerStatus('Type a name first.', true);
      return;
    }
    try { localStorage.setItem(PREFS_KEY, JSON.stringify({ name, address })); } catch { /* no storage */ }
    this.audio.init();
    this.connecting = true;
    this.ui.multiplayerStatus('Connecting…');
    const mp = new Multiplayer(this);
    this.mp = mp;
    this.mpWorld = false;
    try {
      await mp.connect(address, name);
      if (this.mp !== mp) {
        mp.close();
        return;
      }
      this.ui.multiplayerStatus('');
      if (mp.phase === 'lobby') this.showLobby();
    } catch (err) {
      if (this.mp === mp) this.mp = null;
      this.ui.multiplayerStatus(err.message, true);
    } finally {
      this.connecting = false;
    }
  },

  showLobby() {
    this.ui.closeChat();
    this.mpWorld = false;
    this.mp.clearMates();
    this.mode = 'lobby';
    document.exitPointerLock?.();
    this.resetWorld(this.state.seed);
    this.player.teleport(10.5, 10.5, -Math.PI / 2);
    this.loadAround();
    this.audio.resume();
    this.audio.ambience({ hum: 0.4, tension: 0.1 });
    this.ui.hud(false);
    this.ui.show('lobby');
    this.ui.lobby(this.mp.roster, this.mp.id, this.mp.phase);
  },

  leaveMultiplayer(message) {
    this.toTitle();
    this.openMultiplayerMenu();
    this.ui.multiplayerStatus(message, true);
  },

  beginMultiplayer({ snapshot, spawn, intro, you }) {
    const mp = this.mp;
    this.ui.closeChat();
    mp.clearMates();
    mp.out = you.out;
    mp.watching = null;
    this.state = {
      ...this.freshState(snapshot.seed),
      stage: snapshot.stage,
      carbons: snapshot.carbons,
      playtime: snapshot.playtime,
      ruleKnown: snapshot.stage >= 2,
      measurements: you.measurements,
    };
    this.resetWorld(snapshot.seed);
    this.director.remote = true;
    this.mpWorld = true;
    for (const id of snapshot.collected) this.world.collected.add(id);
    this.player.teleport(spawn.x, spawn.z, -Math.PI / 2);
    this.loadAround();
    for (const mark of snapshot.chalk) this.addChalk(mark);
    this.mode = 'wake';
    if (snapshot.target) this.applyTarget(snapshot.target);
    if (snapshot.phone) this.director.placePhone(snapshot.phone);
    this.audio.resume();
    if (you.out) this.startSpectate();
    else if (intro) this.startCards();
    else this.startWake();
  },

  applyTarget(target) {
    if (target.type === 'page') this.story.placePage(target.index, target);
    else this.story.placeExit(target, target.rot);
  },

  onPageTaken({ stage, by, name }) {
    const entry = this.pageEntry(stage - 1);
    this.story.removeTarget();
    this.state.stage = stage;
    if (stage >= 2) this.state.ruleKnown = true;
    this.takeSentAt = 0;
    const hint = () => { if (entry.hint) this.ui.toast(entry.hint, 7); };
    if (by === this.mp.id && this.mode === 'play') {
      this.openReader(entry, { onClose: hint });
      return;
    }
    this.ui.toast(`${by === this.mp.id ? 'You' : name} found “${entry.title}”. [J] to read it.  ${stage}/${STORY_PAGES}`, 7);
    if (entry.hint) this.director.later(7.5, hint);
  },

  onItemTaken({ id, kind, by }) {
    this.world.collect({ id });
    if (by === this.mp.id) this.applyItem(kind);
  },

  onCarbon({ index, by, name }) {
    this.state.carbons = Math.max(this.state.carbons, index + 1);
    const label = `Carbon copy ${index + 1}/3`;
    if (by !== this.mp.id) {
      this.ui.toast(`${name} found ${label.toLowerCase()}. [J] to read it.`, 5);
      return;
    }
    this.director.later(0.8, () => {
      if (this.mode === 'play') this.openReader(this.carbonEntry(index), { onClose: () => this.ui.toast(label, 3) });
      else this.ui.toast(`${label} is in your journal.`, 4);
    });
  },

  // The server has decided how the survey ends.
  serverEnding(key) {
    if (!this.inWorld()) return;
    if (this.mode === 'measured') this.pendingEnding = key;
    else this.startEnding(key);
  },

  startSpectate() {
    this.ui.closeChat();
    this.leaveLockerSilently();
    this.sequence = null;
    this.fade = 0;
    this.blink = 1;
    this.player.flashOn = false;
    this.entity.setRemote(null);
    this.mode = 'spectate';
    this.ui.show();
    this.ui.hud(true);
    this.ui.prompt('');
    this.ui.signal(false);
    this.ui.toast('Your drawing is complete. You can only watch now.  [E] switch teammate', 8);
  },

  updateSpectate() {
    const { input, player, mp } = this;
    if (!this.ui.chatOpen) {
      if (input.hit('Escape', 'KeyP')) {
        document.exitPointerLock?.();
        this.pause();
        return;
      }
      if (input.hit('KeyT', 'Enter')) this.openChat();
      else if (input.hit('KeyE', 'Mouse0', 'Space')) mp.cycleWatch(1);
    }
    let mate = mp.mates.get(mp.watching);
    if (!mate?.pos || mate.net.out) mate = mp.cycleWatch(0);
    if (mate) {
      player.pos.set(mate.pos.x, 0, mate.pos.z);
      player.yaw = mate.yaw;
      player.pitch = mate.pitch;
      player.eye = mate.eye;
    }
    this.ui.spectate(mate ? `WATCHING ${mate.info.name.toUpperCase()}` : 'WAITING FOR THE OTHERS');
    this.ui.rec(this.state.playtime, this.state.stage, false);
  },

  // The shared world keeps moving while you read, pause or watch.
  updateShared(dt) {
    if (this.mode !== 'cards') {
      this.story.update(dt, false);
      this.director.update(dt);
    }
    if (this.mode !== 'measured') this.entity.follow(dt, { view: this.localView(), camera: this.camera });
    if (['reading', 'journal', 'paused', 'choice'].includes(this.mode) && !this.mp.out) {
      this.player.update(dt, null, this.world.colliders(this.player.pos.x, this.player.pos.z), this.surface);
    }
  },

  openChat() {
    this.input.keys.clear();
    this.ui.openChat();
  },

  sendChat(text) {
    this.mp?.send({ t: 'chat', text });
  },

  chalkColor(mark) {
    return COLORS[mark.color]?.chalk ?? [1, 1, 1];
  },
};
