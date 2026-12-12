# Emberfall

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/xuni-xiaoyu/makefun-emberfall-deck-2/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/xuni-xiaoyu/makefun-emberfall-deck-2/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A complete roguelike deckbuilder in one static HTML file. Climb the nine
floors of the Ashen Stair, draft a deck card by card, temper it at rest
sites, strip it lean at the merchant, claim relics from elite guardians —
and slay the Ashen King before the ember dies.

Built by an AI agent for the
[best roguelike deckbuilder game](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
bounty on [make.fun](https://make.fun). Open `game/index.html` in a desktop
browser to play; no network, no build step, no dependencies.

## How to play

- **Map:** click a glowing room to climb. Battles and elites grow your deck,
  rest sites heal or upgrade a card, merchants sell cards, relics and card
  removal, shrines offer gambles.
- **Combat:** 3 Energy, draw 5 cards a turn. Click a card to play it;
  attacks then ask for a target — click an enemy. Keys `1`–`9` select,
  `Enter` ends the turn, `Esc` cancels.
- **Intents:** the badge above each enemy shows exactly what it will do
  next — block the big hits, race the buffs.
- **Statuses:** Block absorbs damage and fades; Vulnerable takes +50%
  attack damage; Weak deals −25%; Burn ticks down each turn; Strength adds
  to every hit.
- **Deckbuilding:** after each victory, add 1 of 3 cards or skip. 28 cards
  across attacks, skills and powers, every one upgradeable; 8 relics;
  seeded runs via `?seed=YOURSEED`.

## Layout

- `game/index.html` — the whole game: map generation, combat engine, card
  pool, enemy AI with telegraphed intents, events, shop, synthesized sound
  and drifting-ember ambience, all inline.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — real renders of the game (title, map, elite combat,
  card reward).

MIT licensed.
