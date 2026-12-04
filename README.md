[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/tanakatsu33/space-exploration-game/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/tanakatsu33/space-exploration-game/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

# DEEP SURVEY — The Quiet Atlas

Pilot the survey vessel **Petrel** across forty seeded systems. Find three ancient memories at the gold diamond signals, then return to **Hearth** to awaken the Atlas.

## Play

Open `game/index.html` in a static HTTP server. With Node 22.18+: `node serve.ts`, then visit http://localhost:8080. No build, dependencies, downloads, or network assets are needed by the game.

- **Enter / click:** begin; Enter restarts after completion or rescue.
- **Click a star:** select a destination. **J / Enter:** jump there. The bottom panel previews fuel cost; the circle shows drive range.
- **WASD / arrows:** thrust in the orbital flight window. Momentum carries the ship after release.
- **Hold Space near the planet:** scan and land. Each unique survey earns 35 credits; memories earn an additional 45 and extend range.
- **Escape / click the surface:** return to orbit.
- **R:** buy 40 fuel, costing 15 credits at a supply colony or 30 elsewhere. Ice worlds restore 30 fuel on first survey.
- **U:** buy a one-time +55 range upgrade for 60 credits.
- **P:** pause/resume. Losing window focus automatically pauses.
- **X:** call rescue and end the expedition if stranded.

Jump costs grow with distance. Survey nearby worlds to finance longer routes; revisit colonies for cheaper fuel. Memories are at Stillwater, Lumen, and Elsewhere. You can finish without surveying every world, or chart as much of the Atlas as you like before coming home.

## Entry and verification

`MAKEFUN_OUTPUT_DIR=out node main.ts` copies the static game and four real browser captures, then writes the kit-compatible `dossier.json`. The vendored dossier library is unchanged.

`shots.json` lists title, exploration, completion, and surface views. `capture.cjs` replays ordinary simulation actions in a local Playwright browser; `test.cjs` exercises real mouse and keyboard gameplay. These optional development scripts expect the workspace Playwright installation; neither ships inside or is required by the static game or entrypoint.

Original procedural canvas art, fiction, and game code. MIT license.
