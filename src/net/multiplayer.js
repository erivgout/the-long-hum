// The browser's side of a shared survey: connection, teammates, and applying what the server says.
import * as THREE from 'three';
import { PROTOCOL, DEFAULT_PORT, COLORS, TICK_HZ, CHOICE_LABELS } from './protocol.js';
import { buildAvatar } from './avatar.js';

const TOKEN_KEY = 'longhum.token';
const lerpAngle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

function token() {
  try {
    let t = localStorage.getItem(TOKEN_KEY);
    if (!t) {
      t = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem(TOKEN_KEY, t);
    }
    return t;
  } catch {
    return `${Math.random().toString(36).slice(2, 14)}`;
  }
}

// Accepts "100.x.y.z", "host:port" or a pasted http:// link.
export function socketUrl(address) {
  const secure = /^(https|wss):/i.test(address.trim());
  let host = address.trim().replace(/^[a-z]+:\/\//i, '').replace(/[/?#].*$/, '');
  if (!host) host = 'localhost';
  const hasPort = /:\d+$/.test(host);
  // A pasted https link (for example from "tailscale serve") uses the standard port.
  if (!hasPort && !secure) host += `:${DEFAULT_PORT}`;
  return `${secure ? 'wss' : 'ws'}://${host}/ws`;
}

export class Multiplayer {
  constructor(game) {
    this.game = game;
    this.ws = null;
    this.id = null;
    this.roster = [];
    this.mates = new Map();
    this.sendTimer = 0;
    this.out = false;
    this.watching = null;
    this.tags = document.getElementById('nametags');
    this.closedOnPurpose = false;
  }

  connect(address, name) {
    return new Promise((resolve, reject) => {
      let url;
      try {
        url = socketUrl(address);
        this.ws = new WebSocket(url);
      } catch {
        reject(new Error('That server address does not look right.'));
        return;
      }
      let welcomed = false;
      let refusal = null;
      const timeout = setTimeout(() => this.ws.close(), 8000);
      this.ws.onopen = () => this.send({ t: 'hello', v: PROTOCOL, name, token: token() });
      this.ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.t === 'refused') refusal = msg.reason;
        if (msg.t === 'welcome') {
          welcomed = true;
          clearTimeout(timeout);
          this.id = msg.id;
          this.roster = msg.roster;
          this.phase = msg.phase;
          resolve();
          return;
        }
        try {
          this.receive(msg);
        } catch (err) {
          console.error('multiplayer message failed', msg.t, err);
        }
      };
      this.ws.onclose = () => {
        clearTimeout(timeout);
        if (!welcomed) reject(new Error(refusal ?? `Could not reach a server at ${url.replace(/^wss?:\/\//, '').replace(/\/ws$/, '')}. Is it running, and is Tailscale connected on both computers?`));
        else if (!this.closedOnPurpose) this.game.leaveMultiplayer('Lost the connection to the server.');
      };
    });
  }

  send(msg) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(msg));
  }

  close() {
    this.closedOnPurpose = true;
    this.ws?.close();
    this.clearMates();
    const u = this.game.materials.shared.uMatePower.value;
    u.fill(0);
  }

  clearMates() {
    for (const m of this.mates.values()) {
      m.avatar.dispose();
      m.tag.remove();
    }
    this.mates.clear();
  }

  info(id) {
    return this.roster.find((r) => r.id === id);
  }

  mate(id) {
    let m = this.mates.get(id);
    if (!m) {
      const info = this.info(id);
      if (!info) return null;
      const avatar = buildAvatar(this.game.materials, info.color);
      this.game.scene.add(avatar.root);
      const tag = document.createElement('div');
      tag.className = 'nametag';
      tag.textContent = info.name;
      tag.style.color = COLORS[info.color].css;
      this.tags.appendChild(tag);
      m = { id, info, avatar, tag, pos: null, yaw: 0, pitch: 0, eye: 1.65, phase: 0, stride: 0, net: null };
      this.mates.set(id, m);
    }
    return m;
  }

  removeMate(id) {
    const m = this.mates.get(id);
    if (!m) return;
    m.avatar.dispose();
    m.tag.remove();
    this.mates.delete(id);
  }

  livingMates() {
    return [...this.mates.values()].filter((m) => m.pos && !m.net.out);
  }

  lockerTaken(key) {
    return this.livingMates().some((m) => m.net.locker === key);
  }

  hasCompany(range = 7) {
    const p = this.game.player.pos;
    return this.livingMates().some((m) => Math.hypot(m.pos.x - p.x, m.pos.z - p.z) < range);
  }

  teamList() {
    const p = this.game.player.pos;
    return [...this.mates.values()].filter((m) => m.pos).map((m) => ({
      name: m.info.name,
      color: COLORS[m.info.color].css,
      out: m.net.out,
      distance: Math.hypot(m.pos.x - p.x, m.pos.z - p.z),
    }));
  }

  // The next living teammate to watch.
  cycleWatch(step = 1) {
    const living = this.livingMates();
    if (!living.length) {
      this.watching = null;
      return null;
    }
    const at = living.findIndex((m) => m.id === this.watching);
    const next = living[(Math.max(0, at) + (at < 0 ? 0 : step) + living.length) % living.length];
    this.watching = next.id;
    return next;
  }

  receive(msg) {
    const g = this.game;
    const inGame = g.inWorld();
    const live = inGame && g.mode !== 'cards';
    switch (msg.t) {
      case 'roster':
        this.roster = msg.roster;
        this.phase = msg.phase;
        for (const id of [...this.mates.keys()]) if (!this.info(id)) this.removeMate(id);
        if (g.mode === 'lobby') g.ui.lobby(this.roster, this.id, this.phase);
        break;
      case 'joined':
        g.ui.toast(`${msg.name} joined the survey.`, 3);
        break;
      case 'left':
        this.removeMate(msg.id);
        g.ui.toast(`${msg.name} is gone.`, 3);
        break;
      case 'chat':
        g.ui.chatLine(msg.from, COLORS[msg.color]?.css, msg.text);
        break;
      case 'begin':
        g.beginMultiplayer(msg);
        break;
      case 'tick': {
        if (!inGame) break;
        g.state.playtime = msg.time;
        for (const net of msg.players) {
          if (net.id === this.id) continue;
          const m = this.mate(net.id);
          if (m) m.net = net;
        }
        // While being measured, keep the last sight of it frozen on screen.
        if (g.mode !== 'measured') g.entity.setRemote(msg.entity);
        break;
      }
      case 'event':
        if (live || (inGame && msg.plan.name === 'phone')) g.director.perform(msg.plan);
        break;
      case 'target':
        if (!inGame) break;
        g.applyTarget(msg.target);
        if (live && g.state.stage > 0) g.ui.toast(msg.target.type === 'exit' ? 'The recorder is screaming.' : 'The recorder is picking something up.', 4);
        break;
      case 'targetGone':
        if (inGame) g.story.removeTarget();
        break;
      case 'pageTaken':
        if (inGame) g.onPageTaken(msg);
        break;
      case 'taken':
        if (inGame) g.onItemTaken(msg);
        break;
      case 'chalk':
        if (inGame) g.addChalk(msg.mark);
        break;
      case 'phoneAnswered':
        if (!inGame) break;
        if (msg.by === this.id) g.director.takeCall(msg.index);
        else {
          if (g.director.phone) g.director.phone.answered = true;
          g.ui.toast(`${msg.name} picked up the phone.`, 3);
        }
        break;
      case 'phoneGone':
        if (inGame) g.director.removePhone();
        break;
      case 'carbon':
        if (inGame) g.onCarbon(msg);
        break;
      case 'silenceBroken':
        if (live) g.director.silenceBroken(msg.by === this.id, msg.name);
        break;
      case 'sfx':
        if (live) g.entity.sound(msg.kind, msg.at, msg.arg);
        break;
      case 'vanish':
        if (live) {
          g.entity.setRemote(null);
          g.entityGone(msg.was, msg.reason, { x: msg.x, z: msg.z });
        }
        break;
      case 'measured':
        if (inGame) g.takeMeasurement(msg);
        break;
      case 'mateMeasured':
        if (live) {
          g.audio.tapeSnap({ x: msg.x, y: 2, z: msg.z });
          g.ui.toast(msg.out ? `${msg.name}'s drawing is complete.` : `A tape snaps shut. ${msg.name} has been measured.`, 5);
        }
        break;
      case 'dark':
        if (live) {
          g.lights.dim({ x: msg.x, z: msg.z, radius: 8, level: 0.03, duration: 40 });
          g.audio.thud({ x: msg.x, y: 2.8, z: msg.z }, 0.7);
        }
        break;
      case 'votes':
        if (msg.by !== this.id) g.ui.toast(`${msg.name} votes to ${CHOICE_LABELS[msg.choice]}. (${msg.cast}/${msg.needed}) Meet at the door.`, 7);
        break;
      case 'ending':
        g.serverEnding(msg.key);
        break;
      default:
        break;
    }
  }

  sendState() {
    const g = this.game;
    const v = g.localView();
    let status = g.mode === 'cards' ? 'wake' : g.mode;
    if (document.hidden) status = 'paused';
    this.send({
      t: 'state', status, x: v.x, z: v.z, yaw: v.yaw, pitch: v.pitch, eye: v.eye, fov: v.fov, aspect: v.aspect,
      hidden: v.hidden, flashOn: v.flashOn, crouching: v.crouching, sprinting: v.sprinting, light: v.light,
      speed: g.mode === 'play' ? g.player.speed : 0,
      locker: g.player.hidden ? `${g.player.hidden.prop.cx},${g.player.hidden.prop.cz}` : null,
    });
  }

  update(dt) {
    const g = this.game;
    this.sendTimer -= dt;
    if (this.sendTimer <= 0) {
      this.sendTimer = 1 / TICK_HZ;
      if (g.inWorld()) this.sendState();
    }

    const k = 1 - Math.exp(-dt * 12);
    const me = g.camera.position;
    const torches = [];
    const proj = new THREE.Vector3();
    for (const m of this.mates.values()) {
      const n = m.net;
      if (!n) continue;
      if (!m.pos || Math.hypot(n.x - m.pos.x, n.z - m.pos.z) > 6) {
        m.pos = new THREE.Vector3(n.x, 0, n.z);
        m.yaw = n.yaw;
      }
      const bx = m.pos.x;
      const bz = m.pos.z;
      m.pos.x += (n.x - m.pos.x) * k;
      m.pos.z += (n.z - m.pos.z) * k;
      m.yaw = lerpAngle(m.yaw, n.yaw, k);
      m.pitch += (n.pitch - m.pitch) * k;
      m.eye += (n.eye - m.eye) * k;
      const moved = Math.hypot(m.pos.x - bx, m.pos.z - bz);
      const moving = n.speed > 0.35;
      const dist = Math.hypot(m.pos.x - me.x, m.pos.z - me.z);
      if (moving) {
        m.phase += moved * 3.9;
        m.stride += moved;
        if (m.stride > 0.85) {
          m.stride = 0;
          if (dist < 28) g.audio.footstep(g.gen.zoneAt(m.pos.x, m.pos.z).step, n.crouch ? 0.3 : n.speed > 3 ? 1.25 : 0.75, { x: m.pos.x, y: 0.1, z: m.pos.z });
        }
      }
      const watched = g.mode === 'spectate' && this.watching === m.id;
      const visible = !n.hidden && !n.out && !watched;
      m.avatar.root.visible = visible && dist < 60;
      m.avatar.root.position.set(m.pos.x, 0, m.pos.z);
      // Avatars are built facing +z; a camera at yaw 0 looks toward -z.
      m.avatar.root.rotation.y = m.yaw + Math.PI;
      if (m.avatar.root.visible) m.avatar.pose({ phase: m.phase, moving, running: n.speed > 3, crouch: n.crouch, pitch: m.pitch, torch: n.torch, time: g.time, dt });

      if (n.torch && !n.hidden && !n.out && !watched && dist < 34) torches.push({ m, dist });

      // Name tags only when close and actually in sight.
      proj.set(m.pos.x, m.eye + 0.45, m.pos.z).project(g.camera);
      const show = visible && dist < 16 && proj.z < 1 && Math.abs(proj.x) < 1 && Math.abs(proj.y) < 1
        && g.mode !== 'cards' && g.gen.lineOfSight(me.x, me.z, m.pos.x, m.pos.z);
      m.tag.style.display = show ? 'block' : 'none';
      if (show) {
        m.tag.style.left = `${(proj.x * 0.5 + 0.5) * innerWidth}px`;
        m.tag.style.top = `${(-proj.y * 0.5 + 0.5) * innerHeight}px`;
        m.tag.style.opacity = String(Math.min(1, (16 - dist) / 6));
      }
    }

    // The shader draws the three nearest teammate torches.
    torches.sort((a, b) => a.dist - b.dist);
    const u = g.materials.shared;
    for (let i = 0; i < 3; i++) {
      const t = torches[i];
      u.uMatePower.value[i] = t ? 1 : 0;
      if (!t) continue;
      const { m } = t;
      const cp = Math.cos(m.pitch);
      const dir = u.uMateDir.value[i].set(-Math.sin(m.yaw) * cp, Math.sin(m.pitch), -Math.cos(m.yaw) * cp);
      // Kept inside the player's radius so the light never starts on the far side of a wall.
      u.uMatePos.value[i].set(
        m.pos.x + dir.x * 0.18 + Math.cos(m.yaw) * 0.1,
        Math.max(0.5, m.eye - 0.4),
        m.pos.z + dir.z * 0.18 - Math.sin(m.yaw) * 0.1,
      );
    }
  }

  hideTags() {
    for (const m of this.mates.values()) m.tag.style.display = 'none';
  }
}
