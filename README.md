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

`src/sim` and `src/entity/brain.js` run in both the browser and the server, so keep them free of
three.js and DOM code. Adding `#debug` to the page address exposes `window.__game` in the browser console.
