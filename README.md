<img src="assets/icon.svg" width="64" height="64" alt="">

# THE LONG HUM

A slow-burn, infinite backrooms horror game in three.js, solo or co-op. Created in [T3 Code](https://t3.codes).

## Play solo

Double-click **`PLAY.bat`** (or open `index.html` in Edge, Chrome or Firefox).
No server, install or internet connection is needed. Wear headphones.

A first playthrough is meant to be slow: roughly 25–45 minutes (an estimate from the pacing timers).
Progress saves automatically after each page.

## Play together over Tailscale (up to 6)

**Host**

1. Make sure Tailscale is connected, then double-click **`HOST.bat`** (needs [Node.js](https://nodejs.org)).
2. If Windows Firewall asks about Node.js, allow it.
3. Keep the window open. It shows two addresses:
   - `http://localhost:7777` is for you.
   - `http://100.x.y.z:7777` is for your friends.
4. Open your address, choose **Multiplayer**, enter a name and **Join**. The first player to join starts the survey.

**Friends**

They install nothing for the game. With Tailscale connected, they open your `100.x.y.z` link,
choose **Multiplayer** and **Join**. Joining mid-game is fine.

Friends need Tailscale access to your computer. Either invite them to your tailnet, or in the
Tailscale admin console choose **Machines → ⋯ → Share** on the hosting computer and send them the invite.

**If a friend can't connect:** check that the server window is still open, that both of you are connected
in Tailscale, that they typed `http://` (not `https://`) and the port, and that Windows Firewall isn't blocking Node.js.

**How co-op works**

- Everyone shares one world: pages, journal, carbon copies, chalk (in your colour), items, phones and the Surveyor.
- Each player has their own battery, composure and measurement file. At five measurements you can only watch.
- The Surveyor only creeps forward when **nobody** is looking at it.
- When the hum stops, **everyone** has to hold still. One person moving affects the whole team.
- Some sounds and sights happen to only one of you.
- A locker holds one person. Other people's flashlights light the walls and cast shadows.
- Hold **Q** to see how far away your teammates are. Press **T** to chat. There is no built-in voice chat.
- At the end, everyone still standing votes at the door. Majority wins; a tie goes to the first vote.
  If someone doesn't vote, the votes cast are counted after two minutes.
- The pause menu can't freeze a shared world, but the Surveyor leaves a paused player alone.
- If you drop out, rejoin from the same browser and your measurements are kept.
- Multiplayer progress lives in the server's memory. Closing the server ends the survey.
  If everyone leaves, it waits 10 minutes before resetting; restart the server for a fresh start sooner.

**Server options:** `node server/server.js --port 8000`, or `--lan` to also accept your local network.
By default it only accepts this computer and Tailscale addresses. It also runs on other systems with Node.js:
copy the folder, then `npm install` and `npm run server`.

## Play with an AI teammate (MCP)

`mcp/server.js` is an [MCP](https://modelcontextprotocol.io) server that lets an AI agent join
a multiplayer game as one of the surveyors. It shows up as an ordinary teammate: it walks,
hides, chalks walls, reads pages, votes and talks to you in chat.

1. Run `npm install` once in this folder.
2. Start the game server (`HOST.bat`), join it yourself, and leave it running.
3. Add the MCP server to your agent. In Claude Code:

   ```sh
   claude mcp add --scope user long-hum -- node "C:\path\to\this\folder\mcp\server.js"
   ```

   For other MCP clients, add a local (stdio) server:

   ```json
   { "mcpServers": { "long-hum": { "command": "node", "args": ["C:/path/to/this/folder/mcp/server.js"] } } }
   ```

4. Start a new agent session and say something like:
   *"Join my game of THE LONG HUM at localhost:7777 as Claude and play with me until we finish or I say bye."*

Join first if you want to be the one who presses **Start survey**. A friend can run their own agent
from their own computer by giving it your `100.x.y.z:7777` address. Each AI takes one of the 6 places.

**How it plays**

- It only knows what its character could see, hear or read off the survey recorder. The server sends
  every client everyone's positions; the MCP filters that by walls, distance, darkness and view direction.
  Its map holds only places it has had a clear line to.
- It moves with the same physics and collision code as your browser.
- An agent takes seconds to decide, so its body has **reflexes**: freezing when the hum stops, looking at
  the Surveyor when it notices it, hiding or running during a hunt, and managing the torch.
  In testing these make it much harder to catch than a slow agent would otherwise be.
  Ask it to turn them off (`set_reflexes`) if you want it to be more vulnerable.
- It keeps playing only while its agent keeps calling tools. After 150 seconds with no call, the game
  treats it as paused.
- An AI teammate uses your AI provider's usage for as long as it plays.

**Safety:** anything teammates type in chat is shown to your agent. The server tells it to treat chat as
in-game talk, but that is not a guarantee. If your agent can also run commands or edit files, only play
with people you trust, or start it with just the game's tools.

**Tools:** `join_game` `start_survey` `look` `wait` `say` `follow` `move` `seek_signal` `use` `hide`
`leave_locker` `watch` `stop` `listen_recorder` `map` `journal` `chalk` `torch` `set_reflexes` `vote` `leave_game`

## Controls

| Key | Action |
| --- | --- |
| W A S D / mouse | Move / look |
| Shift | Run (loud) |
| C | Crouch (quiet, harder to see) |
| E | Use, read, hide, climb out |
| F | Flashlight |
| Q (hold) | Survey recorder: clicks faster when you face the next page |
| R / right click | Chalk a wall (hold W, A or D for an arrow) |
| J / Tab | Journal |
| T / Enter | Chat (multiplayer) |
| Esc / P | Pause |

If it runs poorly, set **Settings → Graphics quality → Low**.
**Reduce flashing** is in Settings too.

## What's in it

- An endless, seeded floor with eight kinds of region. Every area stays reachable.
- A custom lighting shader: thousands of ceiling panels, wall shadows, doorway light shafts, flicker and blackouts.
- The Surveyor, who glimpses, stalks while you aren't looking, and eventually hunts.
- A pacing "director" that starts almost silent and escalates as you progress.
- 10 story pages and tapes, 3 hidden carbon copies, 4 endings.
- All textures and sound are generated in code. Tapes are read aloud by your system's voice, if it has an offline English one.

## Changing the game

```sh
npm install
npm run build     # rebuilds dist/game.js, which index.html loads
npm run watch     # rebuilds on every save
```

After changing game code, rebuild, restart the server and have everyone refresh.

| Want to change… | Look in |
| --- | --- |
| Story text and endings | `src/story/script.js` |
| How often things happen, how far pages are | `src/sim/events.js` |
| Regions, light colours, furniture | `src/world/zones.js` |
| Monster behaviour / shape | `src/entity/brain.js`, `src/entity/model.js` |
| Multiplayer rules | `server/room.js` |
| What an AI teammate can do and perceive | `mcp/` (`server.js` tools, `bot.js` body, `report.js` senses) |

`src/sim` and `src/entity/brain.js` run in both the browser and the server (and the AI teammate), so keep
them free of three.js and DOM code. The AI teammate also reuses `src/player.js` and
`src/render/lightfield.js`, so those must keep loading in Node. Adding `#debug` to the page address exposes `window.__game` in the browser console.

## License

Original work in this repository is licensed under the
[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE).
Third-party components and assets retain their own licenses.
