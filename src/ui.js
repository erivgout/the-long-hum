// Thin wrapper over the DOM: screens, HUD, notes and settings.
import { MEASUREMENT_NAMES } from './config.js';
import { COLORS, MAX_PLAYERS } from './net/protocol.js';

const $ = (id) => document.getElementById(id);

const SCREENS = ['loading', 'title', 'mp', 'lobby', 'help', 'settings', 'pause', 'reader', 'journal', 'choice', 'cards', 'ending'];

export class UI {
  constructor() {
    this.toastTimer = 0;
    this.subTimer = 0;
    const bars = document.querySelector('#signal .bars');
    this.bars = Array.from({ length: 14 }, (_, i) => {
      const s = document.createElement('span');
      s.style.height = `${22 + (i / 13) * 78}%`;
      bars.appendChild(s);
      return s;
    });
    this.lastPrompt = '';
    for (const b of document.querySelectorAll('[data-open]')) b.addEventListener('click', () => $(b.dataset.open).classList.remove('hidden'));
    for (const b of document.querySelectorAll('[data-close]')) b.addEventListener('click', () => b.closest('.screen').classList.add('hidden'));
  }

  show(...names) {
    for (const s of SCREENS) $(s).classList.toggle('hidden', !names.includes(s));
  }

  hud(visible) {
    $('hud').classList.toggle('hidden', !visible);
  }

  locker(visible) {
    $('locker').classList.toggle('hidden', !visible);
  }

  on(id, fn) {
    $(id).addEventListener('click', fn);
  }

  bindSettings(settings, onChange) {
    for (const el of document.querySelectorAll('[data-setting]')) {
      const key = el.dataset.setting;
      if (el.type === 'checkbox') el.checked = settings[key];
      else el.value = settings[key];
      el.addEventListener('input', () => {
        settings[key] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
        onChange(key);
      });
    }
  }

  syncSetting(key, value) {
    const el = document.querySelector(`[data-setting="${key}"]`);
    if (el) el.value = value;
  }

  toast(text, seconds = 4) {
    const el = $('toast');
    el.textContent = text;
    el.classList.add('show');
    this.toastTimer = seconds;
  }

  subtitle(text, seconds = 4) {
    const el = $('subtitle');
    el.textContent = text;
    el.classList.add('show');
    this.subTimer = seconds;
  }

  clearText() {
    this.toastTimer = this.subTimer = 0;
    $('toast').classList.remove('show');
    $('subtitle').classList.remove('show');
  }

  update(dt) {
    if (this.toastTimer > 0 && (this.toastTimer -= dt) <= 0) $('toast').classList.remove('show');
    if (this.subTimer > 0 && (this.subTimer -= dt) <= 0) $('subtitle').classList.remove('show');
  }

  prompt(text) {
    if (text === this.lastPrompt) return;
    this.lastPrompt = text;
    $('prompt').textContent = text;
    $('reticle').classList.toggle('active', !!text);
  }

  meters(battery, torchOn, stamina) {
    const set = (id, value, show, low) => {
      const el = $(id);
      el.classList.toggle('show', show);
      el.classList.toggle('low', low);
      el.querySelector('b').style.width = `${Math.round(value * 100)}%`;
    };
    set('m-battery', battery, torchOn || battery < 0.2, battery < 0.2);
    set('m-stamina', stamina, stamina < 0.98, stamina < 0.3);
  }

  signal(visible, strength, hasTarget) {
    $('signal').classList.toggle('hidden', !visible);
    if (!visible) return;
    const flutter = hasTarget ? strength + (Math.random() - 0.5) * 0.07 : Math.random() * 0.12;
    const lit = Math.round(flutter * this.bars.length);
    this.bars.forEach((b, i) => b.classList.toggle('on', i < lit));
    $('signal-label').textContent = hasTarget ? 'SIGNAL' : 'NO SIGNAL — KEEP WALKING';
  }

  rec(playtime, stage, glitching) {
    const pad = (n) => String(Math.floor(n)).padStart(2, '0');
    $('rec-tape').textContent = `SP ${Math.floor(playtime / 3600)}:${pad((playtime / 60) % 60)}:${pad(playtime % 60)}`;
    // The camera clock stops making sense later on.
    let minutes = 23 * 60 + 52 + playtime / 60;
    const wrong = stage >= 6 && (glitching || Math.sin(playtime * 0.21) > 0.985);
    if (wrong) minutes = 4 * 60 + 12;
    const h24 = Math.floor(minutes / 60) % 24;
    $('rec-time').textContent = `${h24 % 12 || 12}:${pad(minutes % 60)} ${h24 < 12 ? 'AM' : 'PM'}`;
    $('rec-date').textContent = wrong ? 'NOV. 21 1996' : minutes >= 24 * 60 ? 'NOV. 15 1996' : 'NOV. 14 1996';
  }

  reader({ title, text = '', scrawl = '', style = '' }) {
    $('sheet').className = style;
    $('reader-title').textContent = title;
    $('reader-body').textContent = text;
    $('reader-scrawl').textContent = scrawl;
    $('sheet').scrollTop = 0;
  }

  readerLine(line) {
    const p = document.createElement('p');
    p.textContent = line;
    $('reader-body').appendChild(p);
    $('sheet').scrollTop = $('sheet').scrollHeight;
  }

  journal({ objective, entries, measurements, carbons, onOpen }) {
    $('journal-objective').textContent = objective;
    const fill = (id, rows) => {
      const ul = $(id);
      ul.replaceChildren(...rows);
    };
    const li = (text, cls = '') => {
      const el = document.createElement('li');
      el.textContent = text;
      el.className = cls;
      return el;
    };
    const link = (label, entry) => {
      const el = document.createElement('li');
      const b = document.createElement('button');
      b.textContent = label;
      b.addEventListener('click', () => onOpen(entry));
      el.appendChild(b);
      return el;
    };
    fill('journal-pages', entries.length ? entries.map((e) => link(e.title, e)) : [li('Nothing yet.')]);
    fill('journal-file', MEASUREMENT_NAMES.map((n, i) => li(`${n.padEnd(8, '.')} ${i < measurements ? 'ON FILE' : '—'}`, i < measurements ? 'taken' : '')));
    fill('journal-carbons', carbons.length ? carbons.map((e) => link(e.title, e)) : [li('None found.')]);
  }

  choice(carbons, multiplayer = false) {
    $('choice-vote').classList.toggle('hidden', !multiplayer);
    const b = $('btn-falsify');
    b.disabled = carbons < 3;
    b.textContent = carbons < 3 ? `?????????  (carbon copies: ${carbons}/3)` : 'Falsify the measurements. Fourteen inches off.';
  }

  card(text, visible) {
    const el = $('card-text');
    if (text !== null) el.textContent = text;
    el.style.opacity = visible ? 1 : 0;
  }

  cardSkip(visible) {
    $('card-skip').style.visibility = visible ? 'visible' : 'hidden';
  }

  endingStart() {
    $('ending-lines').replaceChildren();
    $('ending-footer').classList.add('hidden');
  }

  endingLine(text) {
    const p = document.createElement('p');
    p.textContent = text;
    $('ending-lines').appendChild(p);
    $('ending-lines').scrollTop = $('ending-lines').scrollHeight;
  }

  endingFooter(title, stats) {
    $('ending-title').textContent = title;
    $('ending-stats').textContent = stats;
    $('ending-footer').classList.remove('hidden');
  }

  // ---------- multiplayer ----------

  bindMultiplayer(onSubmit, onChat) {
    for (const id of ['mp-name', 'mp-address']) {
      $(id).addEventListener('keydown', (e) => { if (e.key === 'Enter') onSubmit(); });
    }
    const input = $('chat-input');
    input.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        const text = input.value.trim();
        if (text) onChat(text);
        this.closeChat();
      } else if (e.key === 'Escape') this.closeChat();
    });
  }

  multiplayerForm(name, address) {
    $('mp-name').value = name;
    $('mp-address').value = address;
    this.multiplayerStatus('');
    $('mp').classList.remove('hidden');
  }

  multiplayerValues() {
    return { name: $('mp-name').value.trim().slice(0, 16), address: $('mp-address').value.trim() };
  }

  multiplayerStatus(text, isError = false) {
    $('mp-status').textContent = text;
    $('mp-status').classList.toggle('error', isError);
  }

  lobby(roster, myId, phase) {
    $('lobby-players').replaceChildren(...roster.map((p) => {
      const li = document.createElement('li');
      li.textContent = `${p.name}${p.id === myId ? ' (you)' : ''}${p.leader ? ' — lead surveyor' : ''}`;
      li.style.color = COLORS[p.color]?.css ?? '';
      return li;
    }));
    const leader = roster.find((p) => p.leader);
    const mine = leader?.id === myId;
    $('lobby-start').classList.toggle('hidden', !mine || phase !== 'lobby');
    $('lobby-note').textContent = phase !== 'lobby'
      ? 'A survey is in progress. You will drop in shortly.'
      : mine ? `Start when everyone is in. Up to ${MAX_PLAYERS} players. Friends can also join later.` : `Waiting for ${leader?.name ?? 'the lead surveyor'} to start.`;
  }

  get chatOpen() {
    return !$('chat-input').classList.contains('hidden');
  }

  openChat() {
    const input = $('chat-input');
    input.classList.remove('hidden');
    $('chat').classList.add('open');
    input.value = '';
    // Focus after this frame so the key that opened chat is not typed into it.
    setTimeout(() => input.focus(), 0);
  }

  closeChat() {
    const input = $('chat-input');
    input.classList.add('hidden');
    $('chat').classList.remove('open');
    input.blur();
  }

  chatLine(from, color, text) {
    const line = document.createElement('div');
    const who = document.createElement('b');
    who.textContent = `${from}: `;
    who.style.color = color ?? '';
    line.append(who, document.createTextNode(text));
    const log = $('chat-log');
    log.appendChild(line);
    while (log.children.length > 8) log.firstChild.remove();
    setTimeout(() => line.classList.add('old'), 12000);
  }

  clearChat() {
    $('chat-log').replaceChildren();
  }

  team(list) {
    const box = $('team');
    if (!list) {
      box.replaceChildren();
      return;
    }
    box.replaceChildren(...list.map((m) => {
      const row = document.createElement('div');
      row.textContent = `${m.name}  ${m.out ? 'on file' : `${Math.round(m.distance)} m`}`;
      row.style.color = m.color;
      return row;
    }));
  }

  spectate(text) {
    $('spectate').textContent = text ?? '';
  }

  pauseNote(multiplayer) {
    $('pause-note').textContent = multiplayer
      ? 'The shared world keeps going. While this menu is open, the Surveyor leaves you alone.'
      : 'Progress is saved after every page.';
    $('btn-quit').textContent = multiplayer ? 'Leave the server' : 'Quit to title';
  }

  endingButton(label) {
    $('btn-ending').textContent = label;
  }

  canContinue(yes) {
    $('btn-continue').classList.toggle('hidden', !yes);
  }
}
