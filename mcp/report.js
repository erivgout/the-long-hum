// What the agent is told: only what this body can see, hear or read off its own kit.
import { CELL, EDGE, STORY_PAGES, MAX_MEASUREMENTS } from '../src/config.js';
import { cellOf, cellKey } from '../src/world/generator.js';
import { PAGES, CARBONS } from '../src/story/script.js';
import { COLORS } from '../src/net/protocol.js';
import { bearingOf, headingBearing, vectorFor, compass, whereSeen, COMPASS } from './words.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const EIGHT = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];

function position(bot) {
  const p = bot.player.pos;
  const east = Math.round(p.x - bot.origin.x);
  const north = Math.round(bot.origin.z - p.z);
  return `${Math.abs(east)} m ${east < 0 ? 'west' : 'east'}, ${Math.abs(north)} m ${north < 0 ? 'south' : 'north'} of where the survey began`;
}

function doing(bot) {
  const o = bot.order;
  if (bot.escape && bot.hunting) return 'survival reflex is in control';
  if (!o) return 'standing still, no standing order';
  if (o.kind === 'follow') {
    const m = bot.mates.get(o.mate);
    const note = m?.sawHide ? ' (waiting outside their locker)' : m?.visible ? '' : ' (not in sight: searching)';
    return `following ${m?.name ?? 'a teammate'}${note} [continues until you give another movement order]`;
  }
  return o.label ?? o.kind;
}

function teammate(bot, m) {
  const n = m.net;
  if (!n) return `${m.name} (${m.color}): no sign of them yet`;
  if (n.out) return `${m.name} (${m.color}): out of the survey, watching`;
  const readout = `${Math.round(dist(bot.player.pos, n))} m away by the team readout`;
  if (m.sawHide) return `${m.name} (${m.color}): HIDING in a locker (you saw them climb in), ${m.known ? whereSeen(bot.myView(), m.known) : readout}`;
  if (m.visible) {
    const how = [n.crouch ? 'crouching' : n.speed > 3 ? 'running' : n.speed > 0.35 ? 'walking' : 'standing', n.torch ? 'torch on' : null].filter(Boolean).join(', ');
    return `${m.name} (${m.color}): IN SIGHT ${whereSeen(bot.myView(), n)}, ${how}`;
  }
  const k = m.known;
  const last = k ? `; last ${k.how} ${Math.round(bot.time - k.at)}s ago, ${whereSeen(bot.myView(), k)}` : '';
  return `${m.name} (${m.color}): not in sight, ${readout}${last}`;
}

export function status(bot) {
  if (!bot.connected) return 'Not connected. Use join_game.';
  if (bot.mode === 'lobby' || bot.mode === 'ended') {
    const team = bot.roster.map((r) => `${r.name}${r.id === bot.id ? ' (you)' : ''}${r.leader ? ' [leader]' : ''}`).join(', ');
    const leader = bot.roster.find((r) => r.leader);
    return `In the lobby with: ${team}. ${leader?.id === bot.id ? 'You are the leader: start_survey begins (check your teammates are ready first).' : `${leader?.name} starts the survey; use wait.`}`;
  }
  const lines = [`Pages ${bot.stage}/${STORY_PAGES} · carbons ${bot.carbons}/3 · your measurements ${bot.measurements}/${MAX_MEASUREMENTS}`];
  if (bot.mode === 'spectate') lines.push('You are OUT of the survey: you can only watch and chat.');
  else if (bot.mode === 'measured') lines.push('You are blacked out after a measurement. Wait a few seconds.');
  else if (bot.mode === 'wake') lines.push('You are still waking up (a few seconds).');
  else {
    const p = bot.player;
    const light = bot.light > 0.3 ? 'well lit' : bot.light > 0.12 ? 'dim' : 'dark';
    const body = p.hidden ? 'HIDDEN in a locker' : p.crouching ? 'crouching' : p.speed > 3 ? 'running' : p.speed > 0.35 ? 'walking' : 'standing';
    lines.push(`You: ${body} · torch ${p.flashOn ? 'ON' : 'off'}, battery ${Math.round(p.battery * 100)}%${p.exhausted ? ' · out of breath' : ''} · ${bot.gen.zoneAt(p.pos.x, p.pos.z).name}, ${light} · facing ${compass(headingBearing(p.yaw))} · ${position(bot)}`);
    lines.push(`Doing: ${doing(bot)}`);
  }
  for (const m of bot.mates.values()) lines.push(teammate(bot, m));
  if (bot.silence) lines.push('!! THE HUM IS STOPPED. HOLD STILL !!');
  if (bot.hunting) lines.push('!! IT IS HUNTING !!');
  if (bot.sight?.visible && bot.entity) lines.push(`!! IN SIGHT: ${bot.describeSurveyor()} !!`);
  return lines.join('\n');
}

// How far you can go in each direction before a wall.
function openings(bot) {
  const p = bot.player.pos;
  const cx = cellOf(p.x);
  const cz = cellOf(p.z);
  return EIGHT.map((name) => {
    const v = vectorFor(COMPASS[name]);
    let open = 0;
    while (open < 24 && bot.gen.lineOfSight(p.x, p.z, p.x + v.x * (open + 0.75), p.z + v.z * (open + 0.75), 1.6)) open += 0.75;
    let note = '';
    if (v.x === 0 || Math.abs(v.z) < 0.01) {
      const type = bot.gen.edgeBetween(cx, cz, Math.round(v.x), Math.round(v.z));
      if (type === EDGE.DOOR) note = ' (doorway next to you)';
    }
    return `${name} ${open >= 24 ? '24+' : Math.round(open)} m${note}`;
  }).join(' · ');
}

function things(bot) {
  const me = bot.myView();
  const here = [];
  const remembered = [];
  const t = bot.target;
  if (t && bot.targetSeen) {
    const label = t.type === 'exit' ? '"door": THE DOOR' : `"page": the ${PAGES[bot.stage]?.kind === 'tape' ? 'cassette' : 'page'} on a small table`;
    here.push(`${label}, ${whereSeen(me, t)}`);
  }
  if (bot.phone && !bot.phone.answered && bot.canSee(bot.phone, { y: 1 })) here.push(`"phone": a ringing telephone, ${whereSeen(me, bot.phone)}`);
  const taken = new Set([...bot.mates.values()].map((m) => m.net?.locker).filter(Boolean));
  const names = { locker: 'locker (hiding place)', vending: 'vending machine', phone: 'old desk phone', battery: 'batteries', water: 'bottle of almond water' };
  for (const thing of bot.memory.things.values()) {
    const d = dist(bot.player.pos, thing);
    if (d > 45) continue;
    if (thing.kind === 'vending' && bot.collected.has(`v:${cellKey(thing.cx, thing.cz)}`)) continue;
    const visible = bot.canSee(thing, { y: 1.2, range: 22 });
    const full = thing.kind === 'locker' && taken.has(cellKey(thing.cx, thing.cz)) ? ' (someone is inside)' : '';
    (visible ? here : remembered).push({ d, text: `"${thing.id}": ${names[thing.kind]}, ${whereSeen(me, thing)}${full}` });
  }
  const texts = here.map((x) => (typeof x === 'string' ? x : x.text)).slice(0, 12);
  const old = remembered.sort((a, b) => a.d - b.d).slice(0, 6).map((x) => x.text);
  return { texts, old };
}

function walls(bot) {
  const me = bot.myView();
  const found = [];
  const readable = (face) => {
    const point = { x: face.x + face.nx * 0.15, z: face.z + face.nz * 0.15 };
    // You must be on the painted side, close enough to make it out.
    return (me.x - face.x) * face.nx + (me.z - face.z) * face.nz > 0 && bot.canSee(point, { y: 1.4, range: 11, torchRange: 11 });
  };
  for (const mark of bot.chalk) {
    if (!readable(mark)) continue;
    const author = bot.roster.find((r) => r.color === mark.color);
    const who = author?.id === bot.id ? 'You' : author?.name ?? `Someone with ${COLORS[mark.color]?.name ?? 'unknown'} chalk`;
    let what = mark.kind === 'cross' ? 'a cross' : `an arrow pointing ${mark.kind}`;
    if (mark.kind === 'left' || mark.kind === 'right') {
      const sign = mark.kind === 'right' ? 1 : -1;
      what = `an arrow pointing ${compass(bearingOf(mark.nz * sign, -mark.nx * sign))}`;
    }
    found.push(`${who} chalked ${what}, ${whereSeen(me, mark)}`);
  }
  for (const mark of bot.marks) if (readable(mark)) found.push(`${mark.text}, ${whereSeen(me, mark)}`);
  const cx = cellOf(me.x);
  const cz = cellOf(me.z);
  for (let dz = -3; dz <= 3; dz++) {
    for (let dx = -3; dx <= 3; dx++) {
      const gx = cx + dx;
      const gz = cz + dz;
      const chunk = bot.gen.chunk(Math.floor(gx / 8), Math.floor(gz / 8));
      for (const w of chunk.writings) {
        if (w.cx !== gx || w.cz !== gz) continue;
        const face = [
          { x: gx * CELL + 0.1, z: (gz + 0.5) * CELL, nx: 1, nz: 0 }, { x: (gx + 0.5) * CELL, z: gz * CELL + 0.1, nx: 0, nz: 1 },
          { x: (gx + 1) * CELL - 0.1, z: (gz + 0.5) * CELL, nx: -1, nz: 0 }, { x: (gx + 0.5) * CELL, z: (gz + 1) * CELL - 0.1, nx: 0, nz: -1 },
        ][w.side];
        if (readable(face)) found.push(`old writing on a wall: "${w.text}", ${whereSeen(me, face)}`);
      }
    }
  }
  return [...new Set(found)].slice(0, 8);
}

export function surroundings(bot) {
  const lines = [`Open space around you: ${openings(bot)}`];
  const { texts, old } = things(bot);
  lines.push(texts.length ? `In sight:\n  ${texts.join('\n  ')}` : 'Nothing of note in sight.');
  if (old.length) lines.push(`Remembered (not in sight now):\n  ${old.join('\n  ')}`);
  const marks = walls(bot);
  if (marks.length) lines.push(`On the walls:\n  ${marks.join('\n  ')}`);
  return lines.join('\n');
}

// A sketch of the parts of the floor this player has seen. North is up.
export function map(bot, radius = 6) {
  const px = cellOf(bot.player.pos.x);
  const pz = cellOf(bot.player.pos.z);
  const { memory, gen } = bot;
  const marks = new Map();
  const put = (point, label) => {
    const key = cellKey(cellOf(point.x), cellOf(point.z));
    if (!marks.has(key)) marks.set(key, label);
  };
  put(bot.player.pos, '@@');
  const legend = ['@@ you'];
  let i = 0;
  for (const m of bot.mates.values()) {
    const at = m.visible ? m.net : m.known;
    if (!at) continue;
    const label = `T${++i}`;
    put(at, label);
    legend.push(`${label} ${m.name}${m.visible ? '' : ' (last known)'}`);
  }
  if (bot.target && bot.targetSeen) {
    put(bot.target, bot.target.type === 'exit' ? 'DR' : 'PG');
    legend.push(bot.target.type === 'exit' ? 'DR the door' : 'PG the page');
  }
  if (bot.sight.visible && bot.entity) { put(bot.entity, '!!'); legend.push('!! IT'); }
  for (const t of memory.things.values()) if (t.kind === 'locker') put(t, 'Lk');
  legend.push('Lk locker', '?? not yet seen', ': or .. doorway');

  const wall = (type, vertical) => (type === EDGE.WALL ? (vertical ? '|' : '--') : type === EDGE.DOOR ? (vertical ? ':' : '..') : vertical ? ' ' : '  ');
  const rows = [];
  for (let cz = pz - radius; cz <= pz + radius + 1; cz++) {
    let top = '';
    let middle = '';
    for (let cx = px - radius; cx <= px + radius; cx++) {
      const north = memory.knows(cx, cz) || memory.knows(cx, cz - 1);
      top += `+${north ? wall(gen.north(cx, cz), false) : '  '}`;
      const west = memory.knows(cx, cz) || memory.knows(cx - 1, cz);
      middle += `${west ? wall(gen.west(cx, cz), true) : ' '}${marks.get(cellKey(cx, cz)) ?? (memory.knows(cx, cz) ? '  ' : '??')}`;
    }
    rows.push(`${top}+`);
    if (cz <= pz + radius) rows.push(middle);
  }
  return `North is up; each square is 3 m.\n${rows.join('\n')}\n${legend.join(' · ')}`;
}

export function recorder(bot) {
  const team = bot.teamDistances().map((t) => `${t.name} ${t.metres} m${t.out ? ' (out)' : ''}`).join(', ') || 'nobody else';
  if (!bot.target) return `The recorder is quiet: nothing to find yet (a new signal appears a little while after each page).\nTeam readout: ${team}`;
  const values = EIGHT.map((name) => ({ name, value: Math.round(bot.signal(COMPASS[name]) * 100) }));
  // The summary has to agree with the numbers shown, including when it falls between two.
  const [first, second] = [...values].sort((a, b) => b.value - a.value);
  const apart = Math.abs(EIGHT.indexOf(first.name) - EIGHT.indexOf(second.name));
  const best = first.value - second.value <= 12 && (apart === 1 || apart === 7) ? `between ${first.name} and ${second.name}` : first.name;
  return `Signal strength by direction (0-100): ${values.map((v) => `${v.name} ${v.value}`).join(' · ')}\nStrongest: ${best}; overall ${bot.signalFix().range}. It points straight through walls, so you may need to go around. seek_signal follows it.\nTeam readout: ${team}`;
}

export function pageText(index) {
  const page = PAGES[index];
  return `--- ${page.title} ---\n${page.lines ? page.lines.join('\n') : page.text}${page.scrawl ? `\n(scrawled: ${page.scrawl})` : ''}`;
}

export function journal(bot) {
  if (!bot.inWorld && bot.mode !== 'ended') return 'No survey is running, so the journal is empty.';
  const entries = Array.from({ length: bot.stage }, (_, i) => pageText(i));
  const carbons = CARBONS.slice(0, bot.carbons).map((c) => `--- ${c.title} ---\n${c.text}`);
  const rules = [];
  if (bot.stage >= 2) rules.push('When the hum stops, hold still.');
  if (bot.stage >= 5) rules.push('Hide in lockers, torch off. Some lockers hold carbon copies.');
  return [rules.length ? `Rules learned: ${rules.join(' ')}` : 'No rules learned yet.', ...entries, ...carbons].join('\n\n') || 'The journal is empty.';
}
