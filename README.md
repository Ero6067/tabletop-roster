# Tabletop Roster

[![Check](https://github.com/Ero6067/tabletop-roster/actions/workflows/check.yml/badge.svg)](https://github.com/Ero6067/tabletop-roster/actions/workflows/check.yml)
[![Deploy](https://github.com/Ero6067/tabletop-roster/actions/workflows/pages.yml/badge.svg)](https://github.com/Ero6067/tabletop-roster/actions/workflows/pages.yml)

**Live site: https://ero6067.github.io/tabletop-roster/**

A collection tracker for the tabletop miniatures games I play. The home page has a tile for each game with what I own and have painted.

- **Marvel: Crisis Protocol** (Atomic Mass Games): a full character reference, at `/mcp`.
- **StarCraft: The Miniatures Game** (Archon Studio): a unit roster and card reference, at `/starcraft`.

Links from before the move, like `/character/storm`, still work and open the same page under `/mcp`.

In both games, hovering a rules term on a card with a mouse, or tapping it on a touch screen, shows a short summary of the rule and the rulebook page. Crisis Protocol card text shows the dice faces, like Crit and Wildcard, as icons drawn for this project.

### StarCraft: The Miniatures Game

It lists every Terran, Zerg and Protoss unit (34 so far) with its stats, squad sizes, minerals and supply, weapons and abilities, and tracks how many of each box I own and have painted, and which I have on preorder. From what's in each box, it works out how many models of each unit I have and how many squads they make, including how many I built as each variant card. Variant cards that use another unit's models, like Raptor (Zergling), and tokens a unit summons, like the Raven's Auto-Turret, are shown on that unit's page, with a photo of the miniatures from Archon's shop. It also has every Faction Card, Tactical Card, Mission and Deployment, with each Deployment's map redrawn from the card. Hovering a rules keyword, like PRECISION or HIDDEN, with a mouse, or tapping it on a touch screen, shows what it does.

### Marvel: Crisis Protocol

It lists every released character (241 so far) with its pack, photo, stats, affiliations, attacks and superpowers, and tracks which miniatures I own and have painted. Grunt units, alternate forms like Wasp (Tiny), and Iron Man (Hulkbuster), whom the Hulkbuster places into play, are shown on the page of the character they belong to. It also tracks which Team Tactic and Crisis cards I own, and draws every Crisis Card's map.

## Features

**Home page**

- A showcase tile per game, in that game's own look. Crisis Protocol's shows a banner of my most recently painted minis, and StarCraft's Archon's key art of its three heroes, Jim Raynor, Artanis and Kerrigan. Each shows how many characters or units there are, how many I own and how many of those are painted.
- Inside a game, the header shows that game's tabs. The Tabletop Roster logo goes back to the home page.
- Every page shares one layout, but each game has its own look: Crisis Protocol's red comic-panel style, StarCraft's blue command-console style, and a hex-grid play mat for the home page, which borrows the games' red and blue. Each works in light and dark.

**Roster**

- Search by name, alias, pack code or superpower. Searching "leadership" lists every character with a Leadership ability, and searching "grunt" lists the characters that bring grunt units. Grunts (Hydra Troopers, Hand Ninjas and the like) aren't on the roster; their stat cards appear in a Grunts section on their owner's page. Alternate forms (Wasp (Tiny), Ant-Man (Tiny), Ms. Marvel (Embiggened), Hood (Possessed)) appear in an Alternate Form section on their main form's page, and searching a form's name finds it. Apocalypse's page also lists his Horsemen Cards, and searching a Horsemen power finds him.
- Filter by affiliation or collection status, and sort by release order, name or Threat.
- Switch between photo tiles and a compact list. The app remembers your choice.
- Filters are kept in the address bar, so a filtered view can be bookmarked, and "Back to roster" returns to the same list.
- A header tab jumps straight to **My Collection**. The Collection filter can also show owned models that aren't painted yet, or characters I don't own yet.

**StarCraft cards, scenarios and army builder**

- **Faction Cards** (12) and **Tactical Cards** (47): each card's faction, Vespene Gas cost, the army slots it adds and its effects, colour-coded by timing like unit abilities. Search, filter by faction or by the Faction Card a Tactical Card is limited to, and sort by gas.
- A Faction Card's page lists the units, free tokens and Tactical Cards only its army can take.
- **Scenarios**: every Mission (8) with its Standard Engagement and Skirmish Level sides next to each other, and every Deployment Card (7, each with a 54×36″ and a 36×36″ map). Each map is drawn to scale with both deployment zones and the numbered Mission Markers, plus a table of where each marker goes.
- **Army Builder**: build an army by the rulebook's steps. Choose an Engagement Scale and a Faction Card, buy Tactical Cards with Vespene Gas, then add units at their small or large squad size with upgrades. It counts Minerals, Gas and each type of Army Slot, and lists anything that makes the army illegal. Each card shows its effects' text. The army is saved in your browser.

**Everywhere**

- Light and dark themes: the sun / moon button in the header switches them. The site remembers your choice, and until you pick one it follows your device's setting.

**Character page**

- Laid out like a stat card: Threat, stamina, speed, size and the three defences.
- A **Healthy / Injured** switch for the 117 characters whose card changes when injured. Stats that change are outlined in orange.
- Attacks are colour-coded by type (Physical, Energy, Mystic), with range, strength and power cost in one strip.
- Superpowers are colour-coded by type, so they're easy to scan: **Active** red ▶, **Reactive** teal ↺, **Leadership** gold ★ and **Passive** grey ●. Each power's cost sits in a box on the right.
- Affiliation tags link to the roster filtered by that affiliation, and Previous / Next buttons step through the roster in release order.

**Team Tactics**

- Every Team Tactic card (418), with whether I own it and whether it's legal in the **Standard** format or has rotated out to **Extended** only.
- Each card's affiliation or the characters it's for, Active or Reactive timing, pack and effect, where known.
- Search by name, affiliation, character or effect, filter by owned status and format, and switch between card tiles and a compact list.
- Click a card for its own page with the full effect, and Previous / Next to step through the cards.

**Crisis Cards**

- Every Crisis Card legal in the **Standard** format (43), plus 2 older cards legal in **Extended** only, with whether I own it.
- Each card's type (**Extract** in red, **Secure** in blue, as printed), Threat, pack, setup, scoring and rules, and which map card it uses, where known.
- Search by name, token, rule, pack or format ("Extended"), filter by type and owned status, and switch between card tiles and a compact list.
- Click a card for its own page, and Previous / Next to step through the cards.
- Every card shows its map, whether a lettered map card (A to L) or printed on the card, redrawn to scale with the map card's range rulers and numbered tokens, and a table of where each token goes.

**List Builder**

- Build a Roster by AMG's rules: 10 characters, 10 Team Tactic cards, and 5 Secure plus 5 Extract Crisis Cards, in the Standard or Extended format.
- Or use Beer and Pretzel, a casual house format: characters up to a chosen Threat value, 5 Team Tactic cards and no Crisis Cards.
- It flags what's missing, duplicate characters, cards not legal in Standard, more than 2 Restricted cards, and tactics whose affiliation isn't on the Roster.
- A squad preview adds up Threat against a chosen Maximum Threat, catches two versions of the same Alter Ego, shows which Squad Affiliation is available, and whose Leadership is active.
- The list is saved in the browser.

## Built with

TypeScript throughout.

- **Frontend:** React 19 and React Router 8, built with [Vite](https://vite.dev/).
- **Backend:** a small Node.js / Express API that serves the data while developing.
- **Hosting:** GitHub Pages. The live site is static: the build includes the data as JSON files, so it needs no server.
- **Checks:** [Vitest](https://vitest.dev/) for tests, and a GitHub Actions workflow that runs every check on each push.

## Run it locally

You need [Node.js](https://nodejs.org/) 22.18 or newer, which runs the TypeScript backend directly.

```bash
npm install
npm install --prefix frontend
npm run dev
```

The site opens at http://localhost:3000, and the API runs at http://localhost:5000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the API and the site together |
| `npm run server` | Starts only the API, restarting it when the data or backend changes |
| `npm run client` | Starts only the site |
| `npm run check` | Type-check, lint, data check and tests: run this before committing |
| `npm test` | Runs only the tests |
| `npm run build --prefix frontend` | Builds the static site into `frontend/dist`, with the data as `data/characters.json` and `data/tactics.json` |
| `npm run preview --prefix frontend` | Serves that build at http://localhost:4173/tabletop-roster/, as it will look on GitHub Pages |

## Publishing

Every push to `main` runs the checks first and, only if they pass, builds the site and publishes it to GitHub Pages (`.github/workflows/pages.yml`, which runs `check.yml` as its first job). The repository's **Settings → Pages → Source** must be set to **GitHub Actions**. The site lives under `/tabletop-roster/`, which `frontend/vite.config.ts` sets as the base path, and a copy of `index.html` saved as `404.html` lets links straight to a character or card page open the app.

While developing, the site reads from the API, which has three routes: `/api/characters` returns every character, `/api/characters/:id` returns one (or a 404 if the id is unknown), `/api/tactics` returns every Team Tactic card, and `/api/crisis` returns every Crisis Card.

## Project layout

```
backend/
  server.ts            the Express API
  data/characters.ts   every character's card data
  data/tactics.ts      every Team Tactic card
  data/crisis.ts       every Crisis Card
  data/crisisMaps.ts   where the tokens go on Crisis Maps A to L, measured from the map cards
  data/crisisPrintedMaps.ts  the same for the maps printed on the newer Crisis Cards
  data/collection/     which characters I own and have painted, and which Team Tactic and Crisis Cards I own; each data file above joins its own on
  data/starcraft/      StarCraft: the official data (source/), what's in each box (boxes.ts), a photo of each unit (photos.ts), how many boxes I own and have painted, and what I built the models as (collection.ts), the Mission and Deployment cards (scenarios.ts), and all of it put together (index.ts)
shared/types.ts        the shape of a character, a tactic card and a crisis card, used by both backend and frontend
shared/grunts.ts       how the app tells a grunt unit from a character (its "Grunts [...]" ability) and finds who it belongs to
shared/forms.ts        how the app spots alternate forms (like Wasp (Tiny)) and reserves (Iron Man (Hulkbuster)), and who they belong to
shared/crisisMap.ts    the shape of a Crisis Card map and how its range rulers measure
shared/starcraft.ts    the shape of a StarCraft unit, card, Mission and Deployment, the import from the official data, and how variants and tokens link to their unit
frontend/src/
  games.ts             the games the app tracks: name, where their pages live, and their header tabs
  index.css            the shared layout, with each game's look (colours, font, texture, slant) near the top
  screens/             the home page, StarCraft's units, unit, Tactical and Faction Card, Scenario and Army Builder pages, and Crisis Protocol's roster, character, Team Tactics, tactic card, Crisis Cards, crisis card and List Builder pages
  components/          header, footer, tiles, list and character art
  roster.ts            roster search, filter and sort logic
  tactics.ts           Team Tactics search and filters
  crisis.ts            Crisis Cards search and filters, and where a map's tokens go, in words
  builder.ts           List Builder roster and squad rules
  scBuilder.ts         StarCraft Army Builder rules
  scRoster.ts          StarCraft roster search, filters and sorting
  scCards.ts           StarCraft card search and filters, effect text and map positions
  cardSide.ts          merges a card's injured side over its healthy side
scripts/check-data.ts  data checks TypeScript can't do
docs/TESTING.md        a beginner's guide to the tests
```

## About the data

The data was gathered from the [Atomic Mass Games product gallery](https://www.atomicmassgames.com/mcp-gallery/), AMG's Affiliation List (effective 1 December 2026), the [Marvel: Crisis Protocol Wiki](https://marvelcrisisprotocol.fandom.com/wiki/Releases), stat cards from packs I own, AMG's published stat card PDFs (August 2026 updates), and the stat card images in AMG's product pages and Panel to Play articles (April to November 2026). Only unique characters are listed, not re-release bundles.

- 245 characters have full stats, attacks and superpowers. The other 3, marked `dataStatus: 'stub'`, are waiting for AMG to publish their stat cards and show a "Stats pending" tag.
- The rules term tooltips (special conditions like Bleed and Stun, Dazed and KO'd, movement like Push, Throw and Place, and keyword superpowers like Flight and Stealth) summarise, in my own words, AMG's Revised Core Set rulebook (August 2026, from AMG's [Rules page](https://www.atomicmassgames.com/mcp-rules/)), checked against the FAQ of 12 November 2026.
- Photos are linked from AMG's image server (and, for a few characters, the Asmodee US web store), not copied into the repo. An optional `imageFocus` setting frames one figure in a shared pack photo.
- Only what changes on a card's injured side is stored, in each character's `injured` block.
- Team Tactic card names come from AMG's Formats document (effective 1 December 2026), which lists the 371 cards legal in Standard. The 47 older cards marked Extended only come from the wiki and the [Cerebro](https://cerebromcp.com/) fan builder. 37 cards have their affiliation, Active or Reactive timing and effect text from AMG's own documents (2022 to August 2026). 374 more have them read from the card images in Cerebro, with characters and pack from Cerebro's list. The 8 cards Cerebro doesn't list still have no text.
- Crisis Card names come from the same Formats document, which lists the 43 cards legal in Standard. All 45 have their type, Threat, setup, scoring and rules: 22 from AMG's Crisis Cards 2022 print-and-play document (the CA09 pack), 10 read from the card images on AMG's Operation: Zero Tolerance (CA23) page, and 2 from AMG's War of Kings (CA13) preview article. The other 9 were read from the card images in the [Cerebro](https://cerebromcp.com/) fan builder, which also supplied the 2 Extended-only Daily Bugle cards. Every card's type and Threat were checked against Cerebro. Maps D to L are measured from the map cards in that same Crisis Cards 2022 document, and Maps A, B and C, from the original Core Set, from Cerebro's map card images; all are redrawn (`backend/data/crisisMaps.ts`). The maps printed on the newer cards are measured from the card images in Cerebro (`backend/data/crisisPrintedMaps.ts`).

StarCraft's units and cards come from Archon Studio's official [StarCraft TMG Command Center](https://sc.starcraft-tmg.com) app, saved to `backend/data/starcraft/source/command-center.json` and turned into the app's own shape by `shared/starcraft.ts`. To update it after Archon changes the data, save a fresh copy of that file and run `npm run check`. What's in each box comes from the contents list on each product page of [Archon's shop](https://starcraft-tmg.com/shop/products), and for the Founders Edition sets, which are no longer sold, from Archon's assembly manuals. The Purification set isn't in the shop yet, so its contents come from retailer and news listings. Unit photos are linked from the same shop pages (the shop's own gallery size), not copied into the repo. The home page's StarCraft banner links the key art from the cover of Archon's [home page](https://starcraft-tmg.com) in the same way, shown whole with its copyright notices. The Purification units' photos are the battlefield scenes from Archon's preview articles, framed on the unit where a scene shows more than one. The Mission and Deployment cards aren't in the Command Center data, so they're typed in from the print-and-play card sheets on [Archon's Downloads page](https://starcraft-tmg.com/downloads), and each map is redrawn from its measurements rather than copied. The keyword tooltips summarise, in my own words, the Keyword Glossary in Archon's official rulebook (`StarCraft-TMG_EN.pdf`, from the same Downloads page), with the page of each full rule. The Army Builder follows that rulebook's Army Building rules (Part 9.1, pp. 73–76) and the Faction Cards' own rules. The race colours (Terran blue, Zerg purple, Protoss gold) are taken from the frames of Archon's print-and-play cards.

`npm run check` type-checks the whole project, which catches wrong or missing fields such as an unknown speed or a misspelt attack type. It lints the code with [Oxlint](https://oxc.rs) for likely bugs such as a misplaced React hook. It also checks values TypeScript can't, such as stats out of range or a character id used twice, and runs the tests.

## Tests

Automated tests cover the roster search, filters and sorting, the healthy / injured stat card merge, the Team Tactics search and filters, the Crisis Cards search and filters and map descriptions, the List Builder's roster and squad rules, and the StarCraft data import, roster filters, card filters, Scenario Cards and Army Builder rules. Run them with `npm test`. GitHub also runs `npm run check` and a production build on every push; the badge at the top shows whether the latest run passed. See [docs/TESTING.md](docs/TESTING.md) for how they work and how to add your own.

## Changes

See [CHANGELOG.md](CHANGELOG.md) for the version history.

## Disclaimer

This is an unofficial fan project and isn't affiliated with or endorsed by Marvel or Atomic Mass Games. Marvel: Crisis Protocol, its characters and its artwork belong to their respective owners.

## License

The code is released under the [MIT License](LICENSE). It covers this project's own code only: Marvel: Crisis Protocol's characters, names, stat card text and artwork belong to their respective owners and aren't covered.
