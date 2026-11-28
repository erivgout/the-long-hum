// THE LONG HUM multiplayer server: serves the game and runs the shared world.
//   node server/server.js [--port 7777] [--lan] [--anyone]
// By default only this computer and your Tailscale network can connect.
import http from 'node:http';
import os from 'node:os';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { WebSocketServer } from 'ws';
import { Room } from './room.js';
import { PROTOCOL, DEFAULT_PORT, MAX_PLAYERS, TICK_HZ } from '../src/net/protocol.js';

const ROOT = new URL('../', import.meta.url);

// Only these files are ever served.
const FILES = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
  ['/dist/game.js', ['dist/game.js', 'text/javascript; charset=utf-8']],
  ['/assets/icon.svg', ['assets/icon.svg', 'image/svg+xml']],
]);

export function classifyAddress(address = '') {
  const ip = address.replace(/^::ffff:/, '').toLowerCase();
  if (ip === '::1' || ip.startsWith('127.')) return 'local';
  const octets = ip.split('.').map(Number);
  if (octets.length === 4) {
    // Tailscale hands out 100.64.0.0/10.
    if (octets[0] === 100 && octets[1] >= 64 && octets[1] <= 127) return 'tailscale';
    if (octets[0] === 10 || (octets[0] === 192 && octets[1] === 168) || (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31)) return 'lan';
    return 'public';
  }
  if (ip.startsWith('fd7a:115c:a1e0:')) return 'tailscale';
  if (ip.startsWith('fe80:') || /^f[cd]/.test(ip)) return 'lan';
  return 'public';
}

export function startServer({ port = DEFAULT_PORT, lan = false, anyone = false, log = console.log } = {}) {
  const room = new Room(log);
  const allowed = (address) => {
    const kind = classifyAddress(address);
    return anyone || kind === 'local' || kind === 'tailscale' || (lan && kind === 'lan');
  };

  const server = http.createServer(async (req, res) => {
    if (!allowed(req.socket.remoteAddress)) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('This server only accepts Tailscale connections. Start it with --lan to allow your local network.');
      return;
    }
    const entry = FILES.get((req.url ?? '/').split('?')[0]);
    if (!entry || (req.method !== 'GET' && req.method !== 'HEAD')) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }
    try {
      const body = await readFile(fileURLToPath(new URL(entry[0], ROOT)));
      res.writeHead(200, { 'Content-Type': entry[1], 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Missing file. Run "npm run build" first.');
    }
  });

  const wss = new WebSocketServer({ noServer: true, maxPayload: 4096 });

  server.on('upgrade', (req, socket, head) => {
    const origin = req.headers.origin;
    let originOk = !origin || origin === 'null' || origin.startsWith('file:');
    try { originOk ||= new URL(origin).host === req.headers.host; } catch { /* not a URL */ }
    if (req.url !== '/ws' || !originOk || !allowed(req.socket.remoteAddress)) {
      socket.end('HTTP/1.1 403 Forbidden\r\n\r\n');
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req));
  });

  wss.on('connection', (ws) => {
    let player = null;
    let windowStart = Date.now();
    let count = 0;
    ws.alive = true;
    ws.on('pong', () => { ws.alive = true; });
    ws.on('error', () => {});
    const send = (msg) => {
      // Drop frames for a stalled connection instead of queueing them forever.
      if (ws.readyState !== ws.OPEN || (msg.t === 'tick' && ws.bufferedAmount > 64_000)) return;
      ws.send(JSON.stringify(msg));
    };
    ws.on('message', (data) => {
      const now = Date.now();
      if (now - windowStart > 1000) { windowStart = now; count = 0; }
      if (++count > 90) return;
      try {
        const msg = JSON.parse(data.toString());
        if (!player) {
          if (msg?.t !== 'hello') return;
          if (msg.v !== PROTOCOL) {
            send({ t: 'refused', reason: 'Your game is a different version from the server. Open the game from the server\'s web address.' });
            ws.close();
            return;
          }
          player = room.join(send, msg);
          if (!player) {
            send({ t: 'refused', reason: `The survey team is full (${MAX_PLAYERS}).` });
            ws.close();
          }
          return;
        }
        room.handle(player, msg);
      } catch (err) {
        log(`bad message: ${err.message}`);
      }
    });
    ws.on('close', () => { if (player) room.leave(player); });
  });

  let last = performance.now();
  const loop = setInterval(() => {
    const now = performance.now();
    const dt = Math.min(0.2, (now - last) / 1000);
    last = now;
    try {
      room.tick(dt);
    } catch (err) {
      log(`simulation error: ${err.stack}`);
    }
  }, 1000 / TICK_HZ);

  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.alive) ws.terminate();
      else { ws.alive = false; ws.ping(); }
    }
  }, 10_000);

  const close = () => new Promise((resolve) => {
    clearInterval(loop);
    clearInterval(heartbeat);
    for (const ws of wss.clients) ws.terminate();
    server.close(() => resolve());
  });

  const ready = new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, () => resolve(server.address().port));
  });

  return { room, server, ready, close };
}

export function addresses(port, kinds) {
  return Object.values(os.networkInterfaces()).flat()
    .filter((i) => i && i.family === 'IPv4' && kinds.includes(classifyAddress(i.address)))
    .map((i) => `http://${i.address}:${port}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const at = args.indexOf('--port');
  const port = at >= 0 ? Number(args[at + 1]) : Number(process.env.PORT) || DEFAULT_PORT;
  const lan = args.includes('--lan');
  const anyone = args.includes('--anyone');
  const time = () => new Date().toLocaleTimeString();
  const app = startServer({ port, lan, anyone, log: (m) => console.log(`[${time()}] ${m}`) });
  app.ready.then(() => {
    const tailnet = addresses(port, ['tailscale']);
    console.log('\n  THE LONG HUM — multiplayer server is running\n');
    console.log(`  You (this computer):   http://localhost:${port}`);
    if (tailnet.length) for (const a of tailnet) console.log(`  Send friends this:     ${a}`);
    else console.log('  No Tailscale address found. Is Tailscale running and signed in?');
    if (lan) for (const a of addresses(port, ['lan'])) console.log(`  Local network:         ${a}`);
    console.log('\n  Keep this window open while you play. Press Ctrl+C to stop.\n');
  }).catch((err) => {
    console.error(err.code === 'EADDRINUSE'
      ? `Port ${port} is already in use. Is the server already running? Or use: node server/server.js --port ${port + 1}`
      : err.message);
    process.exit(1);
  });
}
