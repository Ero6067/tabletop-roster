# Changelog

All notable changes to this project are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/):

- **Major** (X.0.0): redesigns or changes to how the app is built or run
- **Minor** (0.X.0): new features, pages or batches of characters
- **Patch** (0.0.X): fixes, data corrections and small tweaks

## [4.19.4] - 2026-12-22

### Changed
- **Crisis Card pages**: the Card facts and the Setup text sit side by side, as tall as each other, from 576px up, instead of two short full-width panels with empty space beside them. They stack on phones. A card without details shows its "not on AMG's website yet" note beside the facts instead. The drawn map is centred in its panel instead of sitting at the left.

## [4.19.3] - 2026-12-22

### Changed
- **Home page layout**: the game tiles sit in one column on phones and never more than two columns from 768px up, so four games make two even rows instead of three and one. Every banner is now 16:9, the shape of StarCraft's key art, so the tiles in a row always line up however wide they get. Crisis Protocol's banner fills its taller frame with two rows of five recently painted minis instead of one.

## [4.19.2] - 2026-12-22

### Security
- **No more audit warnings**: `npm audit` flagged two moderate advisories in `minimatch` 10, which nodemon (the tool that restarted the API when its code changed) depends on, and no nodemon release uses a fixed version yet. The API now uses Node's built-in watch mode instead (`node --watch-path=backend --watch-path=shared`), which watches the same folders nodemon did, so nodemon and `nodemon.json` are gone and `npm audit` finds nothing. `npm run dev` works as before.

## [4.19.1] - 2026-12-22

### Added
- **A linter**: `npm run lint` runs [Oxlint](https://oxc.rs), and `npm run check` (so GitHub Actions too) now runs it before the data checks and tests. It catches likely bugs that types and tests miss, such as a React hook after an early `return`. ESLint's TypeScript plugin doesn't support TypeScript 7 yet; Oxlint reads TypeScript itself. The rules, and why a few are off, are in `.oxlintrc.json`. Warnings fail the check too, so they can't pile up.

### Fixed
- **What the linter found**: the character and unit photos no longer reset their "failed to load" state in an effect. Each remembers which photo failed, so the next one gets its own try without an extra render. A character page goes back to the healthy side for each new character during render rather than in an effect, so it no longer draws the new character on the old side first. The rest tidies up names that hid another of the same name (the home page's StarCraft counts, a list on the character page, a few tests) and simplifies a test and a string check.

## [4.19.0] - 2026-12-22

### Added
- **StarCraft hero banner on the home page**: the StarCraft tile's banner, which showed only the three races' names, now shows Archon's key art of Jim Raynor, Artanis and Kerrigan (the cover image on the game's official home page, starcraft-tmg.com). It's linked from Archon's site, not copied, at its 676px size (about 70 KB). The banner takes the art's 16:9 shape, so the whole picture shows at any width, including its Archon and Blizzard copyright notices. If the image can't be loaded, the banner falls back to the three races' names.

## [4.18.1] - 2026-12-22

### Changed
- **The Pages deploy now waits for the checks to pass.** Before, a push to `main` started the checks and the deploy side by side, so a commit with a failing test would still go live. The deploy workflow now runs the Check workflow as its first job (`check.yml` is a reusable workflow) and only builds and publishes once it succeeds. Pushes to `main` no longer start a separate Check run, because the deploy's own check covers them; other branches and pull requests are checked as before.

## [4.18.0] - 2026-12-22

### Added
- **Slot filter in the Army Builder's Units picker** ("Fills a slot"): the same row of buttons as the Tactical Cards tab, with a count on each, showing only the units that fill that Army Slot.

### Changed
- **One way of filtering on both picker tabs**: each tab has a search box, then the slot filter, in the same place and working the same way, and keeps its own search and slot choice when you switch tabs and back. Before, one search box was shared, so a Tactical Card's name carried over to Units and found nothing.
- **"Only units I own"** moved from the top toolbar into the Units tab, beside the other unit filters. The toolbar now holds only the army's own settings.
- **Faction Card panel**: the "Gives 1 × Hero, 3 × Core…" line is gone, since the slot counters in the panel's header show the same thing. The four Faction Cards that need exactly one Creep or Virus Card (Kerrigan's Swarm, Zagara's Swarm, Zerg Swarm and Stukov's Forces) show that rule as a note instead. It's amber while the card is still needed, green and naming the card once one is taken, and red if there are too many.

## [4.17.0] - 2026-12-21

### Added
- **Slot filter in the Army Builder's Tactical Cards picker**: a row of buttons (All, Hero, Core, Elite, Support, Air, No slot) shows only the cards that add that Army Slot, each with how many cards it finds. Only the slots your faction's cards (and your search) offer get a button. "No slot" finds the Creep and Virus Cards and the cards bought only for their effects. If a search leaves the chosen slot empty, the list falls back to All.

### Changed
- **Army list sections and order**: the army list and the picker both follow the rulebook's Army Building order (Tactical Cards, which add Army Slots, then the units that fill them). The picker's Tactical Cards tab now comes first and is the one it opens on. A gap and a divider line separate the two sections. Each has a header strip edged in what it's paid with (mineral blue for Units, gas green for Tactical Cards), a counter of how many it holds, and its Minerals or Gas total.

## [4.16.1] - 2026-12-21

### Changed
- **Army Builder typography**: the Minerals and Vespene Gas readouts now show a small capitals label over the total in the StarCraft display font, with the limit quieter beside it and fixed-width digits. Each card effect has its name and a timing tag (coloured by timing) on one line and its text below.
- **Army Builder Faction Card panel**: the chosen Faction Card now sits in its own card, tinted and edged in its race's colour (Terran red, Zerg violet, Protoss gold). A header strip holds the race, the faction's name and a counter for each Army Slot. Below it come the slots it gives, then its effects in a recessed panel.
- **Terran is blue**, not red, across the StarCraft pages (unit tiles and pages, lists, the Faction Card panel and the home page's StarCraft tile), matching the colour on Archon's printed cards. Zerg violet and Protoss gold already matched.

### Fixed
- The Army Builder no longer runs wider than a phone screen when a unit's squad sizes make a long line (Zerglings, for example). The narrow layout's column can now shrink, so the line is cut short with "…".

## [4.16.0] - 2026-12-21

### Added
- **StarCraft Army Builder** (`/starcraft/builder`, a new header tab), following the Army Building rules in Archon's rulebook (Part 9.1, pp. 73–76):
  - Choose an Engagement Scale: Skirmish (1,000 Minerals), Standard (2,000) or Grand Offensive (2,001+, any agreed figure). Vespene Gas is 10% of the Minerals.
  - Choose a Faction Card. Only the units and Tactical Cards it can take are offered: every Faction Tag must match, and Stukov's Forces can also take Terran Ground Mechanical units ("Ashes of the UED").
  - Buy Tactical Cards for more Army Slots. A Unique card can be taken once; others more than once. Faction Cards with "Zerg Creep" need exactly one Creep Card, and Stukov's Forces one Virus Card. Only those factions are offered them.
  - Add units at their small or large squad size, which sets the Army Slots they take, and buy upgrades. An upgrade's large-squad price applies to a large squad.
  - Totals for Minerals, Gas and each type of Army Slot, and a list of anything that makes the army illegal: over a limit, too many slots, a second Unique unit or card, a unit the faction can't take, a missing Creep or Virus Card, or both of Nova's modes.
  - The army is saved in your browser. Changing the Faction Card removes what the new one can't take, after asking.
  - Each Tactical Card, in the picker and in the army, shows its effects' text under its name, edged in its timing's colour, and so does the chosen Faction Card. No need to open the card to see what it does.
- A data check that every Zerg Tactical Card giving no Army Slots is a known Creep or Virus Card, and tests for the builder's rules.

## [4.15.0] - 2026-12-21

### Added
- **Tooltips for Crisis Protocol keyword superpowers:** Flight, Wall Crawler, Stealth, Immunity, Healing Factor, Peerless, Gem Bearer, Grunts and Reserve. Stat Cards name these Passive powers without their rules, so hovering or tapping one now shows them, with the rulebook page (Appendix E, p. 21).
  - They work in a superpower's name, where a list like "Flight, Immunity [Bleed, Poison]" gets a tooltip for each keyword, and in card text, like "ignores the Stealth superpower".
  - Superpower names only mark these nine keywords, so a power named "Shield Throw" isn't taken for a Throw.
  - Two characters' data spell them "Wallcrawler" and "Immune", which match too.
- A data check makes sure every Passive superpower with no text is made of keyword superpowers that have a tooltip.

### Changed
- A rules term followed by "superpower" now gets its tooltip ("the Stealth superpower"). Only a term followed by "attack" is skipped, as the end of an attack's name.

## [4.14.0] - 2026-12-21

### Added
- **Dice icons in Crisis Protocol card text.** The dice faces written in brackets, like "[Wildcard] Bleed:", now show as icons: an explosion for Hit, "!" for Crit, a swirl for Wildcard, a shield for Block and a skull for Failure. They're in character attacks and superpowers, Team Tactic Cards and Crisis Cards, and replace about 1,300 bracketed words.
  - The icons are drawn for this project (`frontend/src/components/DieIcon.tsx`), not copied from AMG's cards. They take the text's colour, so they work in dark and light mode, and each one has its name for screen readers and as a hover label.
  - The card data is unchanged: the brackets are swapped for icons only when the page shows them (`shared/mcpDice.ts`).
- A data check flags misspelt dice names like "[Wild]" or "[Critical]", which would otherwise stay as text, and tests cover how the faces are found.

## [4.13.1] - 2026-12-21

### Removed
- The Crisis Protocol tooltip on the words "special condition". It's on almost every card and only repeated what the condition's own tooltip says, so it was mostly noise. Each condition, like Bleed or Stun, still has its own tooltip, and so does Shake. That leaves 18 Crisis Protocol terms.

## [4.13.0] - 2026-12-21

### Added
- **Rules term tooltips for Crisis Protocol.** Hovering a term with a mouse, or tapping it, shows a short summary and the rulebook page, as on the StarCraft side. They work in character attacks and superpowers (grunt and alternate-form cards included), Team Tactic Cards and Crisis Cards. The 19 terms are:
  - **The special conditions** Bleed, Hex, Incinerate, Judgment, Poison, Root, Shock, Slow, Stagger and Stun, plus "special condition" itself and the Shake action that removes one.
  - **Dazed and KO'd.**
  - **How characters move:** Advance, Climb, Throw, Push and Place.
  - They also match other spellings like Pushed, Thrown, Stunned and KO's.
- The summaries are written in our own words from AMG's Revised Core Set rulebook (August 2026), in `shared/mcpKeywords.ts`. AMG's FAQ of 12 November 2026 doesn't change any of these rules.
- Crisis Protocol writes these terms in ordinary Title Case, so only the exact capitalised words match, and a few uses that mean something else are skipped: "Place 4 tokens" on a Crisis Card, attacks named after a condition like "Shock Batons", and a term that ends an attack or superpower's name, like "Shield Throw attack".
- A data check makes sure every special condition the cards name has a summary. It found two cards that write "Staggered" and "Stunned", which now match too.

### Changed
- Both games' glossaries now share one keyword matcher (`shared/keywords.ts`).

## [4.12.0] - 2026-12-21

### Added
- **Keyword tooltips on touch screens.** Tapping a StarCraft keyword opens its tooltip, and tapping it again, tapping anywhere else, or scrolling closes it. Keywords are underlined on touch screens too, so it's clear they can be tapped. A scrolling swipe never opens one, since the browser doesn't treat a swipe as a tap. A mouse still opens them by hovering, and Escape closes an open one.

## [4.11.0] - 2026-12-21

### Added
- **Keyword tooltips on StarCraft rules text.** Hovering a keyword like PRECISION, HIDDEN or SIEGE MODE with a mouse shows a short summary of what it does and the rulebook page with the full rule. They work in unit abilities and weapon keywords, Faction and Tactical Card effects, and Mission text: 36 keywords in all, plus other spellings like SUMMONED and DEBUFFS.
  - The summaries are written in our own words from Part 11, "Keyword Glossary and Definitions", of Archon's official rulebook (`StarCraft-TMG_EN.pdf`, 9 June 2026 version, from Archon's Downloads page), in `shared/scKeywords.ts`. INFESTATION isn't in that rulebook, so its summary comes from Stukov's Unit Card.
  - Keywords only match in capitals, as the cards print them, so ordinary words like "Place" or "hits" aren't marked.
  - Touch screens show plain text with no underline: they can't hover, and a tap would be easy to set off by accident while scrolling.
  - The tooltip is drawn on top of the page, kept inside the window, and goes below the word when there's no room above. Scrolling closes it.
- A data check makes sure every weapon keyword has a summary, and tests cover how keywords are found in text.

## [4.10.1] - 2026-12-21

### Added
- **Project instructions** (`CLAUDE.md`), which Claude Code reads at the start of every session here: how to run and check the project, the changelog and version rules, where data comes from and how it's credited, and the git and publishing steps. Personal instructions, such as how to explain changes, give feedback and research, go in `CLAUDE.local.md`, which `.gitignore` keeps out of the repo.

## [4.10.0] - 2026-12-21

### Changed
- **Infested Troopers are now a variant card of the Infested Marine**, like Raptor (Zergling), so they show the Infested Marines' photo and the Purification set they come in. Archon's Purification preview describes them as "the same infested soldiers with a different job", an alternative build of the Infested Marine models, but the Command Center data doesn't name them "(Infested Marine)" the way it does other variants, so the app had listed them as a separate unit with no box. They're named as an exception in `shared/starcraft.ts`, and models built as Troopers can be recorded in `collection.ts` like any other variant.
  - The Infested Trooper now appears on the Infested Marine's page instead of its own roster tile, so the roster has 34 units, 33 of them with photos. Its old link opens the Infested Marine page at the Trooper's card.
- Only the Infested Siege Tank still has no photo: Archon hasn't shown or announced a miniature for it yet.

## [4.9.0] - 2026-12-21

### Added
- **Photos for the Purification units.** Stukov, Alarak, the Reaver, the Infested Marines and the Infested Goliath now have photos, as does the Tal'darim Pylon on Alarak's page, so 33 of the 35 roster units have one. The Purification Two-Player Starter Set isn't in Archon's shop yet, so these are the painted battlefield scenes from Archon's own preview articles, linked at the only size the site offers (1920 × 1080, about 190 to 460 KB each).
  - A scene fills its frame instead of being fitted in on white, and where it has other miniatures in it, a `focus` point and zoom frame the unit, as `imageFocus` does for Crisis Protocol (Stukov stands among his Infested Marines, and the Infested Goliath beside a Terran one).
  - Only the two units with no box yet (Infested Siege Tank and Infested Trooper) keep the placeholder. The Infested Missile Turret token isn't in any of Archon's photos.
- The photo data check also makes sure a focus point is inside the photo.

## [4.8.0] - 2026-12-21

### Added
- **StarCraft unit photos.** 28 of the 35 units on the roster now show a photo of their painted miniatures, on their roster tile and their page, picked from the galleries in Archon's own shop (`backend/data/starcraft/photos.ts`). They're linked from the shop at its 736px gallery size (about 35 to 105 KB each) rather than copied into the repo, like the Crisis Protocol photos. The shop's photos are square on white, so the frame turns white and fits the whole photo in, rather than cropping the miniatures to the wide tile.
  - A token or second miniature that comes with a hero, like the Pylon with Artanis or the Omega Worm with Kerrigan, uses its box's photo, which shows both, and a variant card like Raptor (Zergling) uses its base unit's.
  - The 7 without one are the units only in the Purification Two-Player Starter Set (which isn't in Archon's shop yet) and the two with no box yet. They keep the faction-coloured placeholder, which also stands in if a photo ever fails to load.
- A data check that each photo belongs to a real unit (not a variant card) and links to Archon's shop. The check's summary says how many roster units have photos.

## [4.7.0] - 2026-12-21

### Added
- **Crisis Card maps.** Every Crisis Card now shows its map on its page: the 25 that use a lettered map card (Maps A to L) and the 20 newer ones that print their own map: the 36″ battlefield, the coloured strip along each player's edge, the map card's orange range rulers and numbered objective tokens, drawn to scale and coloured red for Extract or blue for Secure. A table under the map says where each token goes, in the card's own terms ("Range 5 + 4 from the top edge, Range 3 from the right edge"). The maps follow the light and dark themes.
  - Maps D to L are measured from AMG's Crisis Cards 2022 print-and-play PDF, and Maps A, B and C, which came with the original Core Set and aren't in any AMG document, from the map card images in the Cerebro fan builder (`backend/data/crisisMaps.ts`). All are redrawn rather than copied. Tokens the card doesn't measure sit opposite a measured one through the centre; the table says when a position comes from the picture rather than a ruler.
  - The 20 printed maps are measured from the card images in Cerebro (`backend/data/crisisPrintedMaps.ts`). Where a printed map is the same as a lettered map card, the page says so (Scientific Samples is Map D, for example). Rulers the card lays along a centre line are drawn there, and the table shows what's printed beside a token when the rules use it: the die results on Lockdown's Prison Blocks, and the X-Men Grids' Arcs facing the centre.
- Data checks for the maps: every ruler lands exactly on its token, tokens are on the battlefield and in reading order, each unmeasured token has a partner opposite it, each lettered map is used by a card, and every card without one has a printed map. Tests cover the ruler maths and the token descriptions.

## [4.6.1] - 2026-12-21

### Fixed
- On a StarCraft unit page, a two-faction box only mentions that unit's army. The Two-Player Starter Set (Founders Edition) had one note covering both halves, so the Zergling page talked about Marines and Jim Raynor, and the Marine page about Zerglings and Roaches. Its note is now split by faction (`factionNotes` in `boxes.ts`), and the data check makes sure only two-faction boxes split their notes, and only for an army that's in the box.

## [4.6.0] - 2026-12-21

### Added
- **StarCraft Tactical Cards** (`/starcraft/tactical`): all 47, with each card's faction, Vespene Gas cost, the army slots it adds and its effects. Search by name, slot or effect, filter by faction or by the Faction Card a card is limited to (or cards open to every army), sort by gas, and switch between tiles and a list. Each card has its own page, with Previous / Next.
- **StarCraft Faction Cards** (`/starcraft/factions`): all 12, with their army slots and effects. A Faction Card's page also lists the units, free tokens and Tactical Cards only its army can take, linked to their pages.
- Card effects are split into name, timing and phase, and colour-coded like unit abilities (Active ▶, Reaction ↺, Passive ●).
- **StarCraft Scenarios** (`/starcraft/scenarios`): the 8 Mission Cards and 7 Deployment Cards from waves 1 to 4, typed in from Archon's print-and-play card sheets (`backend/data/starcraft/scenarios.ts`).
  - A Mission's page shows its Standard Engagement and Skirmish Level sides next to each other: starting Supply, Supply per round, game length, and the parameters, scoring and extra rules. It also links to the Deployments for each side.
  - Each Deployment map (7 Standard 54×36″, 7 Skirmish 36×36″) is redrawn to scale from the card's measurements, with a 6″ grid, both deployment zones and the numbered Mission Markers. A table says where each marker goes, and the page links to the map on the back of the card. The maps follow the light and dark themes.
- Three new header tabs in StarCraft: Faction Cards, Tactical Cards and Scenarios.
- Data checks for the new cards: each Deployment map's size and markers, zones and markers on the table, every card's two sides paired, sensible Mission numbers, and Tactical Cards limited to real Faction Cards of the same faction. Tests cover the card filters, effect reading, mission text and marker positions.

### Fixed
- A Faction Card no longer counts as "limited to" itself. Archon's data tags each Faction Card with its own name.

## [4.5.6] - 2026-12-21

### Changed
- **Updated every package to its latest version.** The app looks and works the same.
  - **Major versions:** React Router 7 → 8 (moves between pages), Express 4 → 5 (the dev API server), and dotenv 15 → 18 (reads an optional `.env` file). This app doesn't use any of the features these versions removed. dotenv now prints a line on every start, so the server asks it to stay quiet.
  - **Smaller updates:** Vite 8.4.5, TypeScript 7.1.2, `@types/express` 5, `@types/node` and `@types/react`.
- The update also clears 12 known security issues (one critical) in Express 4's older dependencies. These only affected the dev server, not the live site. Two moderate ones remain in `minimatch`, a file-matching helper that `nodemon` uses. No newer `nodemon` fixes them yet, and they only affect the file patterns in our own `nodemon.json`.

## [4.5.5] - 2026-12-21

### Changed
- **Updated the dev tools** that `npm run dev` uses: `concurrently` 7.0.0 → 10.1.0 (runs the server and the client side by side) and `nodemon` 2.0.15 → 3.1.14 (restarts the server when backend files change). The old `concurrently` launched programs through `spawn-command`, which uses a Node feature that's being removed (`util._extend`), so every dev start printed a deprecation warning. The new version no longer uses it. The app itself is unchanged.

## [4.5.4] - 2026-12-21

### Fixed
- On wide screens, a Team Tactic or Crisis Card's own page, including its back link, sits in the middle of the page instead of hugging the left edge.

## [4.5.3] - 2026-12-21

### Changed
- **The repository is now `tabletop-roster`**, to match the app's name and its focus on more than one game. The live site moved with it, to https://ero6067.github.io/tabletop-roster/, and the old address, ero6067.github.io/crisis-protocol/, no longer works. The base path, links and badges point at the new name.

## [4.5.2] - 2026-12-21

### Changed
- **The Crisis Protocol collection has its own files**, in `backend/data/collection/`, the way StarCraft's collection already works:
  - `characters.ts`: whether I own and have painted each character, moved out of the card data in `backend/data/characters.ts`.
  - `tactics.ts` and `crisis.ts`: which Team Tactic and Crisis Cards I own, moved out of `backend/data/tactics.ts` and `crisis.ts`.

  Each data file joins its collection on by id, so the app shows exactly the same data. Updating card data can't touch the collection now, and a server could later store just these lists.
- The data check makes sure each collection file lists every card once, with the same name (and alias and pack, where copied) as the card data.

## [4.5.1] - 2026-12-21

### Changed
- **Faster StarCraft pages.** Only the Crisis Protocol pages and the home page load the Crisis Protocol character list now. Before, every page downloaded it first, even StarCraft pages that never use it: about 85 KB compressed (650 KB of data) saved on each visit to a StarCraft page.
- **Each page downloads only its own screen.** The app's script is split by page, so the main download is 103 KB compressed instead of 118 KB, and each screen (the List Builder is the biggest, at about 5 KB) loads alongside its page's data.

## [4.5.0] - 2026-12-21

### Added
- **Preorders for StarCraft boxes.** A box in `collection.ts` can be marked `preordered` until it arrives. Its models don't count as owned; instead they get a Preorder tag on roster tiles, "N on preorder" in the list view, a pill and a tag on the box on unit pages, and an "On preorder" collection filter.
- The **Purification Two-Player Starter Set** (Zerg against Protoss): Alarak, a Tal'darim Pylon, a Reaver, 3 Zealots, 4 High Templar, Stukov, 6 Infested Marines, an Infested Missile Turret, an Infested Goliath and a Defiler. Archon's shop doesn't list it yet, so its contents come from retailer and news listings.

### Changed
- Marked the Purification set as preordered.
- Marked 8 StarCraft boxes as owned, all unpainted: the Two-Player Starter Set (Founders Edition), Goliath, Siege Tank, Hydralisk, Ravager, Immortal, Zeratul and Stalker.
- In the Founders Edition set, of its 24 Zerglings, 6 are built as Raptors, 6 as Swarmlings and 12 as plain Zerglings, and of its 3 Roaches, 1 is built as a Corpser.

### Fixed
- In the StarCraft list view, the models tag and squad count line up on the left under the Owned heading in every row, and one model reads "1 model", not "1 models".

## [4.4.0] - 2026-12-21

### Added
- **Builds for StarCraft variant cards.** Each box in `collection.ts` can record how many models I built as each variant card, like `built: { 'raptor-zergling': 12, 'swarmling-zergling': 6 }`. The rest count as the unit itself.
  - A unit's page shows a Built as table: models and painted models for the unit and for each variant it's built as, and the squads each makes.
  - Each variant card on the page shows how many I built as it.
  - Painted builds are worked out from painted boxes, assuming the painted copies were built like the rest. This is exact when none or all of the copies are painted.
- The two **Founders Edition** starter sets, with their contents from Archon's assembly manuals for them:
  - **Two-Player Starter Set:** 12 Marines, 2 Marauders, 3 Medics, Jim Raynor, a Point Defense Drone, 24 Zerglings, 3 Roaches, 3 Roachlings, a Queen, Kerrigan and the Omega Worm.
  - **Protoss Starter Set:** 6 Zealots, 4 Adepts, 2 Sentries, Artanis and a Pylon.
- Box notes for which variants the models build as: Zerglings as Raptors or Swarmlings, Roaches as Roaches, Viles or Corpsers, plus the Founders Edition weapon options.
- Data checks that a box's builds are variants of a unit in it and never use more models than the boxes hold, and tests for splitting models between builds.

### Changed
- A variant card now counts only the models built as it, not all of its base unit's models.
- A box can hold more than one faction (the Two-Player Starter Set is Terran and Zerg).

## [4.3.0] - 2026-12-21

### Added
- **StarCraft boxes.** `boxes.ts` lists the 29 boxes in Archon Studio's shop and the unit models in each, from each product page's contents list: 10 Terran, 9 Zerg and 10 Protoss, including the three starter sets. Some boxes hold more than one unit: Zagara comes with the Bile Launcher, and the Roach box with three Roachlings.
- Each unit page's Collection section shows the models I own and how many are painted, the squads they make (like "2 large or 3 small squads"), and every box the unit comes in with how many I own and have painted.
- The roster tiles show how many models I own and a Painted flag when they're all painted. The list view shows the models and squads.
- The home page's StarCraft tile counts boxes owned and painted.
- Tests for counting models across boxes and working out squads.

### Changed
- StarCraft ownership is now **counted in boxes**. `collection.ts` records how many of each box I own and how many of those are fully painted, instead of yes or no per unit. Each unit's models add up across every box it comes in, like the Zergling box and the Zerg Starter Set, and a variant card counts its base unit's models.
- The Collection filter's painted options now mean all painted, or not all painted.
- The 7 Wave 4 units that aren't in Archon's shop yet (Alarak, Reaver, Stukov and the four Infested units) are marked No box yet.

## [4.2.0] - 2026-12-21

### Added
- The **StarCraft roster** at `/starcraft`, replacing the Coming soon page. Its header has Units and My Collection tabs, like Crisis Protocol's.
  - A tile for each of the 35 units, edged in its faction's colour (Terran red, Zerg violet, Protoss gold), with its minerals, slot, sub-faction, and HP, armour, evade and speed. Photos come later; for now each tile shows the unit's initials.
  - Search by unit, weapon, ability, tag or sub-faction. Searching a variant card or token, like Vileling or Auto-Turret, finds the unit it belongs to.
  - Filters for faction, slot and collection, sorting by faction, name or minerals, and a list view.
- A **page for each unit**: owned and painted status, stats and tags, squad sizes with minerals and supply, the supply chart, weapons, and abilities with what they cost to use. Upgrades show their extra minerals.
  - Variant cards that use the unit's models, like the Zergling's Raptor, Swarmling and Vileling, and the tokens it summons, like the Raven's Auto-Turret, open below as their own folded cards.
  - Links to a variant or token open its unit's page at that card.
  - Previous and Next browse the roster in order.
- The home page's StarCraft tile shows its unit, owned and painted counts.
- Tests for the StarCraft search, filters and sorting.

### Changed
- Variant cards are no longer roster units of their own. They share the owned and painted status of the unit whose models they use, so `collection.ts` now lists 35 units, not 47.
- StarCraft units and cards have readable ids made from their names, like `raynors-raider-marine`, for their page links.
- The import fixes a few typos in the official data: "Cobmbat Phase", ranges written as `8''`, and "Light. Armoured".

## [4.1.0] - 2026-12-21

### Added
- **StarCraft unit data**, saved from Archon Studio's official StarCraft TMG Command Center app (unit data version 100, card data version 88). The StarCraft page doesn't show it yet.
  - 59 units: 47 for the roster (12 Terran, 20 Zerg, 15 Protoss) and 12 tokens, like the Auto-Turret and the Pylon, that another unit summons or a Faction Card grants.
  - Each unit has its slot, tags, stats, squad sizes with minerals and supply, supply chart, weapons and abilities, with the extra cost of each upgrade.
  - Unit cards that use another unit's models, like Raptor (Zergling) and Vile (Roach), are linked to that unit. Tokens are linked to the unit that summons them.
  - 12 Faction Cards with their army slots, and 47 Tactical Cards with their gas cost and effects.
- `collection.ts` tracks which StarCraft units I own and have painted, one entry per unit, since I buy them in full boxes. Tokens aren't listed: they come with their unit. Everything starts unowned.
- The API serves it at `/api/starcraft`, and the built site includes it as `data/starcraft.json`.
- Data checks for the StarCraft units and cards, including that `collection.ts` matches the roster, and 10 tests for the import and the links between units.

## [4.0.0] - 2026-12-20

### Added
- A new **home page**, the start of support for more than one game. Each game gets a showcase tile in its own look. Marvel: Crisis Protocol's shows a banner of your most recently painted minis over halftone dots, with its character, owned and painted counts. StarCraft: The Miniatures Game's shows its three factions over scanlines and is marked Coming soon.
- A placeholder **StarCraft** page at `/starcraft`, ready for its unit data.
- **A look for each game.** Every page shares one layout, but each game brings its own colours, heading font, background texture, slant and corner size, in both light and dark.
  - Crisis Protocol keeps its comic-panel look: red and blue, Bebas Neue, halftone dots, slanted tabs.
  - StarCraft gets a command-console look: deep blue with a cyan accent, the angular Chakra Petch font, faint scanlines, upright tabs and bigger cut corners.
  - The home page borrows its games' colours instead of having its own: Crisis Protocol red flowing into StarCraft blue on the logo and the header line, over a hex-grid play mat.

### Changed
- The site is now **Tabletop Roster**. All the Crisis Protocol pages moved under `/mcp`: the roster is `/mcp`, a character is `/mcp/character/…`, and so on.
- Old links and bookmarks, like `/character/storm`, `/tactics` or `/?collection=owned`, open the same page at its new address.
- The header shows the current game's tabs and badge. On the home page it lists the games instead.
- The footer also credits Blizzard Entertainment and Archon Studio.
- Tests for which game a page belongs to.

## [3.19.0] - 2026-12-20

### Added
- A **Beer and Pretzel** format in the List Builder, a house format for casual games. Pick a Threat value (10 to 30), add characters up to it and choose 5 Team Tactic cards. There are no Crisis Cards.
  - The whole list is the squad, so the squad check covers everyone on it: total Threat, shared Alter Egos, Squad Affiliation and Leadership.
  - Every Team Tactic card is allowed, including rotated-out ones, with no limit on Restricted cards.
- Tests for the new format.

## [3.18.5] - 2026-12-18

### Changed
- The List Builder's character lists no longer show the pack code (like CP01). The picker shows affiliations and Owned; the Roster shows the alias.

## [3.18.4] - 2026-12-16

### Changed
- The List Builder is merged into main and live on the site, no longer experimental. The `list-builder` branch is kept for future work.

## [3.18.3] - 2026-12-16

### Removed
- Brought in main's 3.17.10: the **Wishlist** header tab is gone here too. The Collection filter's "Don't own yet" option still shows characters you don't own.

## [3.18.2] - 2026-12-14

### Changed
- Brought in main's 3.17.9 changes. The List Builder's picker now leaves out alternate forms (like Wasp (Tiny)) and Iron Man (Hulkbuster), which come with another character, as well as grunts.

## [3.18.1] - 2026-12-14

### Added
- Leadership checks in the List Builder's squad preview.
  - Leaders are marked with a ★ in the squad picker.
  - For each available Squad Affiliation it says whose Leadership is active, that none is when no leader of that affiliation is in the squad, or that one must be picked when there are several.
  - Leaders whose affiliation the squad can't use are listed as inactive.
  - Dormammu and Onslaught, whose Leadership says the Squad must use their affiliation, set the Squad Affiliation themselves.

## [3.18.0] - 2026-12-14

### Added
- A **List Builder** tab (experimental, on the `list-builder` branch). It builds a Roster by AMG's Core Rules: 10 characters, 10 Team Tactic cards, and 5 Secure plus 5 Extract Crisis Cards.
  - Standard or Extended format. Standard hides rotated-out cards and allows at most 2 Restricted Team Tactics (Brace for Impact, Fall Back, Indomitable, Patch Up, Sacrifice), per AMG's Formats document effective 12/1/2026.
  - Flags missing cards, two characters with the same name and Alter Ego, and Team Tactics whose affiliation nobody on the Roster has.
  - An "Only what I own" filter for the picker.
  - A squad preview: pick Roster characters, choose a Maximum Threat (15 to 20), and see the total Threat, shared Alter Egos and which Squad Affiliation (more than half the squad) is available.
  - The list is saved in the browser. Grunts and characters without a stat card yet can't be added.
- Tests for the roster and squad rules.

## [3.17.10] - 2026-12-16

### Removed
- The **Wishlist** header tab. Characters you don't own yet are still one click away with the Collection filter's "Don't own yet" option.

## [3.17.9] - 2026-12-14

### Changed
- Grunt units are no longer on the roster. Each grunt's stat card (stats, defences, attacks and superpowers) now appears in a **Grunts** section on the page of the character that brings it: S.H.I.E.L.D. Agents on Nick Fury, Hydra Troopers on Red Skull (Hydra), Hand Ninjas on both Elektra and Shadowland Daredevil, Ultron Drones on Ultron, Metal Tyrant, and Sand Construct on Sandman.
- A grunt's old page link now opens its owner's page, scrolled to the grunt. Previous / Next skip grunts.
- Searching "grunt" lists the characters that bring grunts.
- Alternate forms are folded in the same way. Wasp (Tiny), Ant-Man (Tiny), Ms. Marvel (Embiggened) and Hood (Possessed) are no longer on the roster; each appears in an **Alternate Form** section on its main form's page, and their old links open that page. Searching a form's name (e.g. "embiggened") finds the main form.
- Iron Man (Hulkbuster), whom the Hulkbuster places into play when it's injured, is folded in too: he's in a **Reserve** section on the Hulkbuster's page instead of on the roster.
- The roster count is now 241.
- Wasp, Ant-Man and Hood drop "(Normal)" from their names on the roster. Their own pages, and Ms. Marvel's, still title them "(Normal)" to pair with the alternate form shown below.

## [3.17.8] - 2026-12-14

### Changed
- Character tiles no longer show a Painted badge; the Painted and Unpainted filters cover it.

## [3.17.7] - 2026-12-14

### Changed
- Tiles in My Collection, Painted and Unpainted no longer show the Owned badge, since everything in those views is owned.

## [3.17.6] - 2026-12-14

### Fixed
- Black Panther (CP07) is zoomed out a little so the top of his head is no longer cut off.
- Hood (Possessed) uses AMG's product photo, zoomed in on him, front-facing with his whole base in view. Hulkbuster keeps its street-scene photo, recentered on the Hulkbuster's body, and Iron Man (Hulkbuster) now uses the same scene zoomed in on the Iron Man suit instead of a card image showing both minis.
- Mysterio is recentered on his head and torso, Doctor Strange (Sorcerer Supreme) is raised, zoomed in a little and centered on his head, Nick Fury is zoomed out so his base is in view and centered on his head, and Sin is zoomed in closer and centered.

## [3.17.5] - 2026-12-14

### Fixed
- Reframed 98 tiles before CP74 so each miniature's body sits in the middle of the tile with the whole mini in frame, zooming in on small or distant minis and keeping busy backdrops such as Kingpin's warehouse and Moon Knight's moon in view.
- Green Goblin is zoomed in, and Doctor Strange is centered on Strange with his own head in frame, with Wong pushed to the edge of the shared photo.
- Baron Zemo (CP01) is zoomed back in so he fills his tile, with his head and base in view.

## [3.17.4] - 2026-12-14

### Fixed
- Vulture, Shocker, Electro and Sandman (CP156) use AMG's solo gallery photos instead of crops of the box photo, each centered with their whole base in view.
- 23 more characters use AMG's solo gallery photos instead of a box or group photo that showed other units' bases, each centered in their tile: Mighty Thor, Lady Sif, Thor (Hero of Midgard) and Loki (Prince of Lies) (CP91), Shang-Chi and Silver Sable (CP69), Weapon X and Maverick (CP109), Bishop and Nightcrawler (CP112), Professor X and Shadow King (CP151), Angel and Archangel (CP152), Sunspot and Warlock (CP153), Gwenom and Scarlet Spider (CP155), Black Panther (Chosen of Bast) and Namor (CP158), Wrecking Crew (CP162), Ronin (CP168) and Dracula (CP245).
- Reframed 125 tiles from CP74 onward so each miniature's body (not just its base) sits in the middle of the tile, with the whole mini in frame. Small or distant minis are zoomed in to cut empty space above and below, while busy backdrops such as Spider-Woman's rooftop and King T'Challa's waterfall stay in view.
- Fine-tuned 10 of those tiles: Hydra Troopers are centered on the troopers, Loki, Bishop, Skurge (on his head) and Psylocke (on her body, not her sword) shift left, Nightcrawler and Sunspot shift right, Warriors Three show their whole bases, and Heimdall, Skurge, Psylocke, Sunspot and Archangel are zoomed in a little, with Archangel raised.
- Loki, God of Mischief (CP12) is zoomed in and centered so Thor, who shares his photo, is cropped out except for a sliver of cape. AMG no longer has a solo photo of this sculpt.

## [3.17.3] - 2026-12-14

### Fixed
- Carnage (CP50) is centered in his tile, with his tendrils and whole base in view.
- Magik (CP57) is zoomed in a little and centered on her figure, with her whole base in view.
- Recentered 18 tiles after CP57 whose figures sat off to one side: Gambit, Sin, Viper, both Ms. Marvels, Scarlet Witch, Quicksilver, Hood, Hydra Troopers, Baron Strucker, Elektra, Black Swan, Crimson Dynamo, Warriors Three, Psylocke, Invincible Iron Man, Captain America (First Avenger) and Exodus. Gambit is also zoomed in a little.
- Ms. Marvel (Embiggened) now shows her big figure instead of being cut off at the tile's edge.
- Warriors Three and Hydra Troopers no longer show a blank strip at one edge of their tiles.
- Iceman and Shadowcat (CP96) use AMG's solo gallery photos of them on a city street instead of crops of the box photo, centered with their whole bases in view.
- Nova (CP126) uses AMG's solo gallery photo of him on a rooftop instead of a crop of the box photo, centered with his whole base in view.

## [3.17.2] - 2026-12-13

### Fixed
- Medusa (CP34) is centered in her tile, with her whole base in view.
- Lockjaw (CP35) is centered in his tile.
- Amazing Spider-Man and Black Cat (CP37) and War Machine (CP38) are centered in their tiles, with their whole bases in view.
- Cable and Domino (CP47) are centered in their tiles and zoomed in a little, with their whole bases in view. Domino sits low enough that the Owned and Painted badges don't cover her.
- Luke Cage and Iron Fist (CP49) are centered in their tiles and zoomed in, with their whole figures and bases in view.
- Storm (CP41) is moved down in her tile, so her whole base is in view.
- Mysterio (CP50) is centered in his tile, with his whole cape and base in view.

## [3.17.1] - 2026-12-11

### Changed
- 17 more characters use AMG's own photos instead of the box photos saved in the app, each framed on its figure. Every photo was checked against the box photo to make sure it shows the same sculpt.
  - From the Avengers and Cabal affiliation packs, which reprint the core set figures: Black Widow, Captain America, Captain Marvel, Iron Man, Red Skull, Baron Zemo, Ultron and Crossbones (CP01).
  - From other packs that reprint the same figure: Doctor Octopus (CP01) from Spider-Foes; Rocket Raccoon and Groot (CP17) from Guardians of the Galaxy; Gamora, Nebula (CP16), Drax and Ronan (CP20) from Galaxy's Deadliest; Ghost Rider (CP27) from Midnight Sons.
  - Loki, God of Mischief (CP12), from AMG's scene photo of him with Thor, framed to show his whole base.
  - 30 characters keep their box photos. Mystique (CP43) and Sabretooth (CP40) keep theirs, since AMG's Brotherhood of Mutants photos show them overlapping the figures around them. Daredevil (CP30) keeps his, which shows him on his own. Hawkeye and Black Widow, Agent of S.H.I.E.L.D. (CP24) keep theirs, which show each of them on their own. Proxima Midnight, Corvus Glaive (CP15), Black Dwarf and Ebony Maw (CP19) keep theirs, since the Black Order photo packs the four of them close together. Spider-Man (CP01) keeps his, since the Web Warriors photo is AMG's only photo of his figure and it shows Venom and Ghost-Spider beside him. Okoye and Shuri (CP08) keep theirs, since the Wakanda photo crowds them with the figures around them. Venom (CP09) keeps his, since the Web Warriors photo crowds him with the other three figures. Valkyrie (CP11) keeps hers, since AMG's only photo of her is small and shared with Thor. Ghost-Spider and Spider-Man (Miles Morales) (CP10) keep theirs, which show each of them on their own: in the Web Warriors photo they stand behind Venom and beside each other, and AMG's other photo of them is a crowded scene shot. AMG no longer has a photo of the figure online for Hela (CP12), Vision and Winter Soldier (CP13), Ant-Man and Wasp, normal and tiny (CP26), Enchantress and Angela (CP28), Bullseye (CP30), and Taskmaster and Punisher (CP32). AMG's photos for Iron Man (Hulkbuster) (CP52) and Hood (Possessed) (CP65) show a different figure.
- Honey Badger (CP71) has her own photo: AMG's scene shot of her on a street, to match the one X-23 already uses. Before, she showed the X-23 & Honey Badger box photo, with X-23 beside her.

### Fixed
- Thor (CP11) is zoomed in a little, so he fills more of his tile, with his raised hammer and base still in full.
- Killmonger (CP07) is zoomed in, so he fills more of his tile, with his sword, spear and panther base still in view.
- Star-Lord (CP18) is zoomed in, so he fills more of his tile, with his raised blasters and flight base still in full.
- Magneto (CP42) is centered in his tile, with his whole base in view.

### Removed
- The X-23 & Honey Badger box photo, which nothing uses any more.
- The 17 box photos of the characters that now use AMG's photos: Black Widow, Captain America, Captain Marvel, Iron Man, Red Skull, Baron Zemo, Ultron, Crossbones and Doctor Octopus (CP01), Loki, God of Mischief (CP12), Gamora and Nebula (CP16), Rocket Raccoon and Groot (CP17), Drax and Ronan (CP20), and Ghost Rider (CP27).

## [3.17.0] - 2026-12-11

### Fixed
- Apocalypse (CP107) is centred in his tile, with his head and base in full. He now uses AMG's scene photo of him in his temple, instead of the studio photo of his pack, where he sat left of centre with the top of his head cut off and the pack's unpainted figures beside him.
- 16 characters were missing the Servants of the Apocalypse affiliation, so filtering the roster by it showed only Apocalypse. They now list it: Archangel, Beast, Cable, Cassandra Nova, Colossus, Deadpool, Gambit, Honey Badger, Iceman, Magik, Mister Sinister, Psylocke, Sabretooth, The Blob, Toad and Wolverine.

### Added
- Apocalypse's page has a Horsemen Cards section, entered from the cards in the box, since AMG doesn't publish them online. His Apocalypse's Horsemen Leadership hands these cards out.
  - Master of the Horsemen, the card Apocalypse takes: its Evolution token rules, in full.
  - Death, Famine, Pestilence and War, each with the two superpowers it gives the character it's assigned to, shown with the same type colours and power cost as any other superpower.
  - Each of the four Horsemen Cards lists the eight characters it can be assigned to, linked to their pages. Each eligible character can take two of the four (e.g. Wolverine can be Death or War). The list comes from the Servants of the Apocalypse affiliation, as listed on Jarvis' Protocol, since the cards themselves don't print it.
- Searching for a Horsemen Card or one of its powers (e.g. "horsemen card" or "Consuming Blight") finds Apocalypse.
- A character can now carry extra cards besides its stat card. The data check makes sure each one has a name, a kind and some rules or superpowers, and that every character it can be assigned to is in the roster.

## [3.16.0] - 2026-12-11

### Fixed
- Crossbones, Merciless Merc (CP143) sits in the middle of his tile again. 3.15.4 framed him well to the right of his figure, leaving him off-centre to the left. He is now framed on his figure and base.
- Hydra Troopers no longer show a cut-off edge in light mode. Their black-background photo was framed past its left edge, which showed as a light strip in light mode. They now use AMG's transparent version of the same studio photo, which sits on the tile's own background in both modes and is framed on the three troopers in full.
- Ultron, Metal Tyrant (CP143) is centred in his tile, with his head and base in full. He stands near the right edge of AMG's wide photo, outside the middle part a square tile shows, so the photo used to be zoomed in hard and cut him off.

### Added
- Three grunt units, entered from the stat cards in the box, since AMG doesn't publish these cards online. Like Hydra Troopers and Hand Ninjas, they have no threat or affiliation, and each is marked as owned, unpainted. The roster now has 251 characters.
  - Ultron Drones (CP143), which Ultron, Metal Tyrant places into play. Its photo is the drone group from Ultron's CP143 photo.
  - S.H.I.E.L.D. Agents (CP55), Nick Fury's grunts. Its photo is the three agents from AMG's studio shot of the pack.
  - Sand Construct (CP156), Sandman's grunts. Its photo is a construct from AMG's photo of the pack.
- Searching "grunt" or "grunts" on the roster lists only the grunt units: Hydra Troopers, Hand Ninjas, Ultron Drones, S.H.I.E.L.D. Agents and Sand Construct.
- Grunt units show a steel-grey squad badge where a character's threat badge goes, on their tile, in the list view and on their character page. Before, the list view showed them as "threat not published yet" and the character page showed a blank threat.
- A character's photo framing can pan across a wide photo, choosing which part fills the square tile before it is zoomed. A figure near the side of a wide photo can now be framed without being cut off.

### Changed
- The app now recognises a grunt from its "Grunts [...]" ability, rather than from a hand-kept list in the data check, so a new grunt card is picked up as soon as it's entered.
- Baron Helmut Zemo (CP143) uses AMG's street-scene photo of his figure, like the rest of the CP143 characters, instead of the 2019-vs-2023 comparison photo.

## [3.15.4] - 2026-12-11

### Fixed
- Re-centred 74 character photos so the figure sits in the middle of its tile and character page, checked against every one of the 248 photos.
  - In shared pack photos, each figure is now framed on itself, measured from the photo rather than estimated. The figure's own effects (lightning, flames, smoke) count as part of it. Most of these photos have a transparent background, so a figure near the edge of the photo can still be centred.
  - Photos with a solid background that were moved past their edge, leaving an empty strip down one side, now stop at the edge (e.g. Ultron, Metal Tyrant, Crossbones, Merciless Merc and Spectacular Spider-Man).
  - Apocalypse is now framed on Apocalypse rather than the whole pack photo.
  - Shadowcat is framed on Kitty and Lockheed together, rather than on Lockheed alone.
- The scenery photos were already centred and are unchanged.

### Removed
- The 61 stored card-art photos those characters used to have (3.6 MB). Nothing in the app uses them any more.

### Changed
- 63 characters now use a photo of their own model from AMG's product pages, instead of the old pack-card art (with its logo and name banner) stored in the app. Examples include Colossus, Magik, Hulk, Black Panther, Thor, Kingpin, the Inhumans, Spider-Man, Cyclops, Wolverine, Deadpool, Blade, Gambit, Rogue, Ms. Marvel and the Mystic Arts characters. Where AMG's photo shows the figure off to one side, it is framed on that character. Where a photo shows two characters, such as Ms. Marvel, each is framed on its own figure. Green Goblin uses AMG's square studio shot, because the tall photo of him on the bridge cut off his head in the square tile. In the studio shot he fills the top-left corner, under the threat badge, so his photo is shrunk slightly inside its black background. He now sits clear of the badge, with nothing cut off.
- Doctor Strange (CP23) uses AMG's transparent studio shot of him and Wong, shown in full and centred, so nothing in the photo is cut off and the two figures keep their true size relative to each other. AMG has no photo of this Strange without Wong, and its street photo had him at the far left edge, where he couldn't be centred.
- A character's photo framing can now shrink a photo. A transparent photo shows the tile's own background around it. A photo with a plain background gets a fill in its own background colour, so no border shows in light or dark mode, and an edge line hides the faint grey fringe that compression leaves on such photos.
- 67 characters still use the stored card art or the Asmodee store photo, because AMG's site has no photo of that model on its own. This includes the original core set, the retired packs whose pages are gone (e.g. CP08–CP32), Iron Man (Hulkbuster), Hood (Possessed), Honey Badger, Valkyrie, and the Black Order, Rocket and Groot sculpts.

## [3.15.3] - 2026-12-10

### Fixed
- The Extract / Secure badges in the Crisis Cards list and the Active / Reactive badges in the Team Tactics list still sat about 1px high. 3.15.2 was measured on a zoomed-in copy, which rounds differently from the page itself. These are now measured on the real list rows at actual size, and the letters sit centred.
- The Injured tag on character pages is back to its earlier padding. It uses the heading font, which the 3.15.2 test copy did not, so that change had moved it off centre.

## [3.15.2] - 2026-12-10

### Fixed
- Centred the letters in more badges, measured from the rendered pixels:
  - The Active / Reactive badge on Team Tactics and the power type label on character pages (Active, Reactive, Innate…) sat about half a pixel high.
  - The Injured tag on character pages sat about 1.5px low.
  - The Extract / Secure badge and Extended only tag from 3.15.1 had moved a little too far down.
- The flags (Owned, Painted, pending), the Owned pill, the buttons, chips and the MCP logo were already centred and are unchanged.

## [3.15.1] - 2026-12-10

### Fixed
- In the Crisis Cards list, the "Extended only" tag was taller than the Extract / Secure badge beside it and sat a little lower, and on long names it wrapped onto a line of its own. It's now the badge's size, lines up with it, and the two wrap together.
- The Extract / Secure badge and the Extended only tag on Crisis Cards had less space above their letters than below. The letters are now centred, with the boxes the same size as before.

## [3.15.0] - 2026-12-10

### Fixed
- Valkyrie, Hela, Groot, Honey Badger and X-23 showed initials instead of their picture on the live site. Their image paths differed from the file names only in capital letters, which Windows ignores but GitHub Pages doesn't. X-23 now shares Honey Badger's pack photo, as the two files were identical.

### Changed
- Faster pages:
  - Removed the Font Awesome script. No page used its icons, and it held up the first paint and fetched three more stylesheets.
  - Replaced the 174KB Bootswatch theme with the few base styles and container rules the site uses (`frontend/src/base.css`), and dropped the `react-bootstrap` package. Every page was checked against the full theme and renders identically. The site stylesheet goes from 28KB to about 7KB compressed, and the unused Nunito Sans font is no longer downloaded.
  - Google Fonts now load from a `<link>` with preconnect instead of a CSS `@import`, and the unused Barlow 500 weight is gone.
  - Re-saved the 107 stored character photos as quality 85 JPEGs (the PNGs had no transparency). They went from 35MB to 6MB, about 56KB each instead of 330KB, at the same size.
  - Deleted the unused `logo.png` (781KB).

## [3.14.3] - 2026-12-10

### Changed
- On Crisis Card tiles, the "Extended only" tag now sits at the top between the type and the Threat, so the two Extended-only cards show it alongside their pack at the bottom. It's the same size as the Extract / Secure badge beside it.

## [3.14.2] - 2026-12-10

### Fixed
- The last 3 Crisis Cards with no pack now have one, from the Jarvis' Protocol card reference: Terrigen Clouds Sweep Over City (CP34, Black Bolt & Medusa), Mystic Wakandan Herbs: Fact or Fiction? (CP07, Black Panther & Killmonger) and Panic Grips City as Evacuation Efforts Continue! (CP18, Star-Lord). All three packs are owned, so the cards are now marked owned too.

## [3.14.1] - 2026-12-10

### Fixed
- 8 Crisis Cards filled in from Cerebro had no pack. They come in War of Kings (CA13), so it now has all 10 of its cards (5 Extract, 5 Secure): Deadline to Destruction, Inhumans Deploy Advanced Weaponry, M'Kraan Crystal Gets Heroes Home!, Scientific Samples Found in Discovered Universe, Strike Team Secures Shield Relay!, Terrigen Canisters Fuel Doomsday Device, Unexpected Guests Crash Royal Wedding and Wedding Party Targeted in Terrible Attack!

## [3.14.0] - 2026-12-10

### Changed
- 340 of the 418 Team Tactic cards are now marked owned: every card that comes in a pack I own characters from.
- The 22 Crisis Cards from the CA09 Crisis Card pack are now marked owned. The CA13 and CA23 cards stay unowned, and the 11 cards filled in from Cerebro have no pack recorded.

## [3.13.1] - 2026-12-10

### Removed
- The line under each Team Tactic and Crisis Card saying where its details were copied from. The sources are still recorded in the data files.

## [3.13.0] - 2026-12-10

### Added
- Details for the 9 Crisis Cards that only had names: type, Threat, setup, scoring and rules, read from the card images in the Cerebro fan builder. Every Crisis Card now has its details.
- 2 older Daily Bugle Crisis Cards that are legal in Extended only: Mystic Wakandan Herbs: Fact or Fiction? and Panic Grips City as Evacuation Efforts Continue! They show an "Extended only" tag, and searching for "Extended" finds them.

### Changed
- Crisis Card tiles no longer repeat the Threat as text under the name; it's only in the ring at the top right. The pack (e.g. CA09) moved down to the bottom left, and "Details pending" (for a card with no details yet) moved up under the name.
- M'Kraan Crystal Gets Heroes Home! and Strike Team Secures Shield Relay! now end with "!", as printed on the cards.

### Fixed
- Guardians Save Shi'ar Empress in Style said "one or more" where the card says "1 or more".

### Notes
- Cross-checked against Cerebro: every card's type and Threat agree. Cerebro words a few names differently from AMG (for example "Deadly Meteors Mutate Citizens" and "Assault Ships Makes Sweeping Search"); the app keeps AMG's names. Cerebro marks 5 cards as leaving Standard on 12 June 2026, but AMG's Formats document (effective 1 December 2026) still lists them, so they stay Standard.

## [3.12.3] - 2026-12-10

### Fixed
- On narrow Crisis Card tiles, "Details pending" and "Not owned" each wrapped onto two lines. They now stay on one line each.

## [3.12.2] - 2026-12-10

### Fixed
- Crisis Card tiles with no details yet showed "Details pending" as a large boxed note that squeezed "Not owned" beside it. It's now the small "pending" tag the roster uses for characters waiting for stats.

## [3.12.1] - 2026-12-10

### Fixed
- The Crisis Cards tab on the live site showed "Signal lost": the build didn't write `data/crisis.json`, because the build setting that adds it was left out of 3.12.0.

## [3.12.0] - 2026-12-10

### Added
- A **Crisis Cards** tab, laid out like Team Tactics: card tiles or a compact list, search, filters kept in the address bar, and a page for each card with Previous / Next.
  - Lists the 43 Crisis Cards legal in Standard, from AMG's Formats document (effective 1 December 2026).
  - Tiles are red for Extract and blue for Secure, as printed, with the Threat in the corner.
  - Search covers the name, type, setup, scoring, rules and pack. Filters are Type (Extract / Secure) and Collection.
  - Each card's page shows its type, Threat, pack, map card, setup, scoring and rules, and where the details came from.
- Crisis Card data (`backend/data/crisis.ts`), served at `/api/crisis` and written to `data/crisis.json` in the build.
  - 22 cards from AMG's Crisis Cards 2022 print-and-play document (CA09), 10 from the card images on AMG's Operation: Zero Tolerance (CA23) page, and 2 from AMG's War of Kings (CA13) preview article.
  - Icons are written as words, as in the other data. The 2022 document prints icons as letters; they were matched by their meaning on the cards.
  - Names follow the printed cards, so "Gamma Wave Sweeps Across Midwest" and "S.W.O.R.D. Establishes Base on Moon's Blue Area" differ slightly from the Formats list.
- Data checks for Crisis Cards (unique ids and names, Threat from 10 to 30, and a card with details needs its type, Threat, setup and scoring), and tests for the search and filters.

### Known issues
- 9 Crisis Cards have names only, because AMG's site doesn't show them yet: 8 from War of Kings and 1 from elsewhere. Their packs aren't filled in.
- All Crisis Cards are marked not owned.
- Map positions aren't stored yet. The cards from CA09 name their map card (Map B to Map L); newer cards print the map on the card.

## [3.11.1] - 2026-12-10

### Changed
- Leadership is now a search word instead of its own dropdown, which took up a whole toolbar slot for two options. Type "leadership" in the roster search to list every character with a Leadership ability, on either side of the card. It still combines with the affiliation, collection and sort filters.
  - Old `?leadership=yes` links now show the whole roster.

## [3.11.0] - 2026-12-10

### Added
- A Leadership filter on the roster. Choose "Has a Leadership" to show only characters with a Leadership ability (55 of the 248 today). It works with the other filters, is kept in the address bar as `?leadership=yes`, and is reset by Clear filters.
  - A Leadership that appears only on the injured side of a card counts too.
- Tests for the Leadership filter, including a check over the real roster.

## [3.10.0] - 2026-12-10

### Added
- Full stat cards for 15 characters that showed "Stats pending": Prime Sentinels (CA23), Onslaught (MCP07), Mirage, Havok, Jubilee and Multiple Man (MCP08), Bastion, Nimrod and Omega Sentinel (MCP09), The Leader, Red Hulk and Sensational She-Hulk (MCP17), and Blackheart, Jack O'Lantern and The Orb (MCP24). Each has its stamina, speed, size, defences, attacks and superpowers, plus an injured side where the card changes (Onslaught, Havok, Multiple Man, Bastion, Omega Sentinel and Blackheart).
  - Read from the stat card images in AMG's Panel to Play articles (Onslaught, Mirage & Havok, Jubilee & Multiple Man, The Leader / Red Hulk / Sensational She-Hulk, Blackheart / Jack O' Lantern / Orb) and product pages (MCP09, CA23), April to November 2026.
  - Icons are written as words, as elsewhere in the data. Special rules that cost a Failure result (Blackheart's Shock and Stagger) use `skullcost`.
  - Aliases filled in where they were blank: Bastion (Sebastion Gilberti), Omega Sentinel (Karima Shapandar), Jack O'Lantern (Jack) and The Orb (Orb).
- 245 of the 248 characters now have full stats. Hulkling, Speed and Wiccan (MCP25) are still waiting for their cards.

### Known issues
- Multiple Man's Duplicates come with him but have no entry of their own, unlike other Grunts such as Hydra Troopers.

## [3.9.2] - 2026-12-10

### Changed
- 77 more characters marked as owned, from 33 packs: CP82, CP83, CP88, CP90, CP91, CP93, CP96, CP98, CP100, CP102, CP103, CP107, CP109, CP112, CP116, CP126, CP130, CP143, CP144, CP145, CP151, CP152, CP153, CP154, CP155, CP156, CP158, CP162, CP169, CP191, CP245, CPE03 and CPE04. 204 of the 248 characters are now owned.

## [3.9.1] - 2026-12-10

### Fixed
- Light theme: grey labels on tiles (pack, affiliations, STA / PHY / ENG / MYS, Team Tactic labels) were too pale, and card borders were hard to see against the page. Grey text and borders are darker, and the page is a little greyer, so white tiles stand out.
- Light theme: hovering a Team Tactic tile now dims it slightly, since brightening a white tile showed nothing.

## [3.9.0] - 2026-12-10

### Added
- A light / dark mode switch: the sun or moon button at the end of the header. The site remembers your choice in the browser. Until you pick one, it follows your device's light or dark setting.
- A light theme. Its accent colours (defence types, Threat, power costs and superpower types) are darker than the dark theme's, so they stay readable on a pale background.

### Changed
- `index.html` applies the theme before the page first draws, so it never flashes the wrong one, and sets the browser's address-bar colour to match.
- About 15 colours that were written straight into `index.css` are now CSS variables, so both themes can set them. The dark theme looks the same as before.

## [3.8.0] - 2026-12-10

### Added
- Effect text for 374 more Team Tactic cards, read from their card images in the Cerebro list builder. With the 37 from AMG's documents, 410 of the 418 cards now have their text. These cards are marked `source: 'Cerebro card image'`, and their page says the text was read from the card's image.
  - Their affiliation and Active or Reactive timing are now the ones printed on the card, which replace Cerebro's list tags where they differ. Cerebro's image of Mothership shows Reactive, matching AMG's documents, though its list tags it Active.
  - Icons are written as words, as on the AMG cards: power, damage, Range, Short / Medium / Long, the attack types (Physical, Energy, Mystic), the dice results (Critical, Wild, Hit, Block, Failure), Threat Value and Size.
  - Attacks a card grants are summarised like the AMG cards, e.g. Enough! (Mystic, Range –, Strength 3, Power 0), followed by their rules as bullet points. Superpowers and Leadership abilities a card grants are listed the same way, with their type.
  - Cards with two ways to play (e.g. Mission Objective, Trust No One But Yourself) show the second after "Reactive:" or "Active:". Cards played as an action start with "Active: Action."
  - Doomed Prophecy, which had no text because its icons don't survive in AMG's PDF, now has its text from the card image.
- 8 cards still have no text, because Cerebro doesn't list them: Hawkeyes, Nega Wedding Rings, The Next Generation, Overdrive, Primordial Destiny, Secret Origins, Star Portal Combo and Storied Legacy.

### Known issues
- Some card images are small, blurry photos, or have tiny icons. These readings are best guesses and worth checking against a printed card:
  - Doomed Prophecy: the attack type icons are read as Physical.
  - Efficient Machines: Block results are read as counting as Wild results.
  - Lovable Misfits: the third dice icon is read as Hit.
  - Practice Round: a blurry photo; read as "no Critical results" and "including Failure results".
  - Scientific Method, Scrap Metal, Sinister Traps, Service to Anubis, Unfinished Business, The Ultimates and Veterans of the Annihilation War: small dice icons, told apart by shape.

## [3.7.0] - 2026-12-10

### Added
- The site is published on GitHub Pages at https://ero6067.github.io/crisis-protocol/, instead of showing the README. A new workflow (`pages.yml`) builds and publishes it on every push to `main`.
- `npm run preview --prefix frontend` serves the built site at the same `/crisis-protocol/` path, to check it before publishing.

### Changed
- The built site no longer needs the Express API. The build writes the same data to `data/characters.json` and `data/tactics.json`, and the site reads those. While developing, the site still uses the API.
- Production builds use `/crisis-protocol/` as their base path, for page links, local photos and the manifest. The build also saves `index.html` as `404.html`, so a link straight to a character or card page opens the app instead of GitHub's 404 page.
- The README links to the live site, has a Deploy badge and explains publishing. `package.json`'s homepage is the live site.

## [3.6.0] - 2026-12-09

### Added
- A **Team Tactics** tab listing every Team Tactic card: 418 in all. Each card shows whether it's owned and whether it's legal in the Standard format or **Extended only**. Search by name, and filter by owned status and format; filters are kept in the address bar, like the roster.
- A **Tiles / List** switch on Team Tactics, like the roster's. Tiles are cut-corner cards with a blue top edge for Standard or grey for Extended only, and a green edge when owned. The choice is remembered separately from the roster's.
- `backend/data/tactics.ts` holds the cards, served at `/api/tactics`. Names come from AMG's Formats document (effective 1 December 2026), which lists the 371 cards legal in Standard, plus 47 older cards that have rotated out: 26 from the Marvel: Crisis Protocol Wiki and 21 more from the Cerebro builder. Every card starts as not owned.
  - Fixed two names that lost their accent when read from the PDF (Protegé, Séance), and AMG's typo "Unfinished Buisness" is spelt Business.
- Card details for 37 cards: the affiliation printed on the card, whether it's **Active** or **Reactive**, and what it does. They come from every AMG document that reprints tactic cards: the 2022 updated tactics, the 2024 errata, the February, May and November 2025 updates, and the August 2026 updates. Where a card appears more than once, the newest version is used, and each card records which document its details come from.
  - Card icons are written as words, like the character cards: power, Range, damage, and the attack types.
  - Doomed Prophecy has its affiliation and timing but no text, because its attack-type icons don't survive in AMG's 2022 PDF.
  - Attacks granted by cards are summarised in the text, e.g. Magnetic Crush (Physical, Range 4, Strength 6, Power 0).
  - The other cards don't appear in any of AMG's documents.
- Affiliation, required characters, timing and pack for 373 more cards, from the [Cerebro](https://cerebromcp.com/) fan builder (marked `source: 'Cerebro'`). Cerebro doesn't publish card text, so these cards have no effect yet.
  - Cards for named characters show who can play them, e.g. "Doctor Strange or Wong". Generic cards with neither are marked Unaffiliated.
  - Cerebro is only used to fill blanks. It disagrees with AMG on three timings (Asteroid M, Mothership and Pentagram of Farallah are Reactive in AMG's documents, Active in Cerebro); AMG's are kept.
  - 8 cards aren't in Cerebro and are still blank: Hawkeyes, Nega Wedding Rings, The Next Generation, Overdrive, Primordial Destiny, Secret Origins, Star Portal Combo and Storied Legacy. Rhino in a China Shop and Uneasy Allies have no timing.
- Active and Reactive badges on tactic cards, in the same red ▶ and teal ↺ as superpowers.
- Search on Team Tactics also matches a card's affiliation, characters, pack and effect, e.g. "Wakanda" or "objective token".
- A page for each Team Tactic card, opened by clicking its tile or its name in the list, like the character pages. It shows owned status, format, timing, affiliation, the characters it names, pack and the full effect, with where the details came from. Affiliation links back to Team Tactics searched for it, **Back to Team Tactics** keeps your search and filters, and Previous / Next step through the cards in name order.
- Tiles and the list stay short: name, timing, affiliation, characters and pack only. The effect is on the card's page.
- `npm run check:data` now also checks the tactic cards for repeated ids or names.
- The Tiles / List switch is now a shared component (`ViewToggle.tsx`) used by both pages.
- 16 tests for the Team Tactics search, filters and the card page's Previous / Next (59 in all).

### Removed
- The **Paint Queue** header tab. The roster's Collection filter can still show "Owned, not painted", now titled "Unpainted".

## [3.5.1] - 2026-12-09

### Changed
- Base sizes for all 141 characters that showed "TBD", from Atomic Mass Games' official Base Size document (effective 1 December 2026). Every character now has a base size.
- Corrected 15 base sizes, all to match AMG's list except X-23, which matches the model:
  - 35mm: Enchantress, Black Bolt, Medusa, Crystal, Black Cat, Mysterio, Nick Fury, Kraven, Clea, Honey Badger, X-23 (were 50mm)
  - 50mm: Doctor Octopus (was 35mm), Baron Mordo (was 35mm)
  - 65mm: Juggernaut (was 50mm), Hulkbuster (was 50mm)

### Notes
- A few names differ between AMG's list and the roster. For example, AMG lists the CP11 Thor as "Thor, Prince of Asgard" and Sentinel MK IV as "Sentinel MK4". These were matched by hand.
- The readable text of AMG's list stops at Wiccan. Yondu, Winter Soldier, Winter Soldier, Operative, Wong and X-23 are set to 35mm from the models themselves.

## [3.5.0] - 2026-12-09

### Added
- A `LICENSE` file with the MIT License (copyright Ero6067). The README's License section says it covers the project's own code, not Marvel: Crisis Protocol's characters, card text or artwork.

### Changed
- Superpowers on the character page are colour-coded by type, so they are easy to tell apart when scanning: **Active** red ▶, **Reactive** teal ↺, **Leadership** gold ★, and **Passive** an outlined grey ●. Each one has a type badge above its name, a left edge and a faint background in that colour.
- A superpower's cost now shows in a **Power** box on the right instead of a small grey "Cost" label, matching the Power cell on attacks.
- Power costs, on attacks and superpowers, are now an electric blue with their own `--power` colour. They used to share Threat's yellow, which now belongs to Threat and Leadership.
- README brought up to date: a Features section (search, filters, tiles / list view, collection tabs, the healthy / injured switch and the colour-coded attacks and superpowers), the tech versions, a table of npm commands, the API routes, a project layout, and how much of the data is complete (230 characters with full stats, 18 stubs).

## [3.4.0] - 2026-12-08

### Added
- A GitHub Actions workflow (`.github/workflows/check.yml`) that runs on every push and pull request. On a fresh computer, it installs the exact package versions from the lockfiles, runs `npm run check` (type-check, data check and tests), then builds the frontend for production. GitHub shows the result as a ✓ or ✗ next to each commit.
- A status badge at the top of the README showing whether the latest run passed.

## [3.3.0] - 2026-12-08

### Added
- Automated tests with [Vitest](https://vitest.dev/): 43 tests covering the roster filters, search, sorting and URL filter values, and the healthy / injured stat card merge. Run them with `npm test`, or `npm run test:watch` in `frontend/` to rerun on every save.
- `docs/TESTING.md`, a beginner's guide to the tests: how to run them, read a failure and add new ones.
- `npm run check` now runs the tests too.

### Changed
- The roster filter and sort logic moved from `HomeScreen.tsx` to `frontend/src/roster.ts`, and the injured-side merge moved from `CharacterScreen.tsx` to `frontend/src/cardSide.ts`, so both can be tested on their own. The app behaves the same.

## [3.2.0] - 2026-12-08

### Changed
- Upgraded React Router from 6.30 to 7.18. The `react-router-dom` package is replaced by `react-router`.
- Routes now use React Router's data mode (`createBrowserRouter`). A shared loader in `frontend/src/data.ts` fetches the character list once per visit, and every screen reads from it.
  - Before, the roster and character pages each downloaded all 248 characters again whenever you moved between them.
  - Loading and error screens are now handled in one place for the whole app, and keep the header and footer.
- The browser's back and forward buttons now return to where you were on the page, for example your place in a long roster. New pages still start at the top.
- The production JavaScript bundle is about 105 kB gzipped, up from about 88 kB, because React Router's data features add code.

### Removed
- `axios`. The loader uses the browser's built-in `fetch`.

## [3.1.0] - 2026-12-08

### Changed
- Upgraded React and React DOM from 17 to 19.3, with matching TypeScript types.
  - The app now starts with React's `createRoot`, since React 19 removed the older `ReactDOM.render`.
- Updated React Router from 6.2 to 6.30 and React Bootstrap from 2.0 to 2.10, the latest releases within their current major versions. No code changes were needed.
- The production JavaScript bundle is about 88 kB gzipped, up from about 58 kB, mostly because React 19 is larger.

## [3.0.0] - 2026-12-08

The project is now written in TypeScript and the frontend is built with Vite.

### Changed
- **TypeScript.** Every source file is now TypeScript (`.ts` and `.tsx`).
  - `shared/types.ts` defines a character entry: its stats, defences, attacks, superpowers, injured side and collection fields. The backend data, the API and the frontend all use it, so a misspelt field or an invalid value (such as speed `'Q'` or attack type `'Enrgy'`) is now an error before the app runs.
  - The character data is now `backend/data/characters.ts`, checked against those types.
  - The backend runs as TypeScript directly in Node, with no build step. This needs Node.js 22.18 or newer.
  - New `npm run typecheck`, and `npm run check`, which runs the type-check and then the data check.
- **Vite.** The frontend is built with [Vite](https://vite.dev/) instead of Create React App, which is no longer maintained. The dev server starts in under a second, and production builds take about half a second instead of about 20.
  - `npm run dev` still starts both servers, and the site is still at http://localhost:3000. Vite now refuses to start if port 3000 is taken, rather than moving to another port.
  - `index.html` moved from `frontend/public/` to `frontend/`, and the Vite settings, including the `/api` proxy to the Express server, live in `frontend/vite.config.ts`.
  - Production builds go to `frontend/dist/` instead of `frontend/build/`.
- `npm run check:data` now checks only what types can't: number ranges, repeated ids and names, painted-but-not-owned, stubs that already have stats, and photo framing. Field names and types are left to the type-check.
- The API returns a 404 with a message for an unknown character id, instead of an empty response.
- The web app manifest uses the app's own name and colours instead of Create React App's placeholders.

### Fixed
- The API's startup message was printed before the server was ready to accept requests.

### Removed
- `react-scripts` and the unused Testing Library packages (about 1,500 installed packages in all).
- Create React App's `frontend/README.md`, which described setup that no longer applies.
- Support for superpowers stored as plain names; every superpower is now an object with a name and type.

## [2.11.0] - 2026-12-08

### Added
- `npm run check:data` (`scripts/check-data.js`) checks every character for missing or malformed fields and exits with an error if it finds any. It covers:
  - stats, defences and threat
  - attacks: type, range, strength and power cost
  - superpowers: type, and a cost for Active and Reactive ones ("X" is allowed)
  - injured-side blocks
  - pack codes, owned and painted values, base sizes and photo framing

  All 248 characters pass. It needs no extra packages.

### Removed
- Unused packages:
  - root: `react`, `react-dom`, `react-router`, `react-router-dom`, `history`, `scheduler`, `js-tokens`, `loose-envify`, `object-assign` and `regenerator-runtime`. The backend only needs `express` and `dotenv`.
  - frontend: `@fortawesome/fontawesome-svg-core`, `react-router-bootstrap`, `bootstrap` (the app uses its own Bootswatch copy in `src/bootstrap.min.css`), `web-vitals` and `nodemon`.
- Create React App's unused web-vitals reporting (`reportWebVitals.js`).
- `backend/data/attacks.js`, an early placeholder list that nothing read.
- The frontend's broken `dev` script, which pointed at a file that doesn't exist.

### Changed
- The root `package.json` now has an accurate description and points `main` at `backend/server.js`.

## [2.10.2] - 2026-12-08

### Changed
- The range, strength and power strip on each attack has a top border in the attack's type colour (orange Physical, blue Energy, purple Mystic), matching the defence tiles.

## [2.10.1] - 2026-12-08

### Changed
- Attack range, strength and power on the character page now sit in a boxed strip, one cell each with a divider between them, a small label above a large number, and the power cost in yellow.

## [2.10.0] - 2026-12-08

### Added
- Injured-side stats for the 111 characters whose stat card changes when injured. Each entry has an `injured` block that stores only what differs from the healthy side: stamina, speed or size, defences, and the attacks or superpowers when those change.
- A Healthy / Injured switch on the character page. It appears only when the injured side differs. Changed stats are outlined in orange, and the Attacks and Superpowers headings say "Injured" when they show the injured versions.

### Fixed
- Abilities whose type icon is drawn, not printed as a glyph, are no longer skipped. Green Goblin's injured side now lists his Oscorp Weaponry leadership.
- Hidden leftovers in the stat card PDFs no longer leak into the data:
  - placeholder "Xxx" text in Karnak's Pinpoint Weakness
  - duplicate text layers, which made Karnak's Martial Artist appear twice and garbled
  - a duplicate of The Blob's "Ha, Ha, Ha, That Tickles!"
  - stray costs on Crystal's passive superpowers

### Changed
- README: the roster count is now 248, and the summary mentions attacks and the healthy/injured switch.

## [2.9.0] - 2026-12-08

### Changed
- Refreshed the 116 characters that already had stats from AMG's August 2026 stat cards. Every one now has its full attacks and superpowers with type, cost and text, not just superpower names.
- Updated stats to match the current cards:
  - Most characters gain 1 stamina from the August 2026 update.
  - Defence, speed and stamina changes for Baron Zemo, Crossbones, Venom, Thor, Nebula, Wong, Hawkeye, Daredevil, Black Bolt, Magneto, Toad, Mysterio, Omega Red, Nick Fury and Colossus.
- Corrected She-Hulk's stamina from 20 to 10.

### Fixed
- Two titles on the Iron Man (Hulkbuster) card were garbled by a hidden label on the card.

## [2.8.0] - 2026-12-08

### Added
- Full stats for 114 characters that were stubs, from AMG's August 2026 stat card PDFs: stamina, speed, size, defences, every attack (range, strength, power cost and effects) and every superpower (type, cost and text). Their tiles no longer say "Stats pending".
- Hydra Troopers and Hand Ninjas use AMG's grunt cards. They have no threat value.

### Notes
- Each entry uses the card's healthy side. Injured-side changes aren't stored yet.
- Emma Frost and Captain Marvel, Cosmic Avenger use their normal-form cards, not Diamond or Binary.
- Card icons are written out as words: power, damage, Range, Size, and [Crit], [Wildcard], [Hit], [Block] and [Failure] for dice results. Short, Medium and Long stand for the move-distance icons.
- 18 characters are still stubs, because AMG hasn't published their stat cards yet: the Sentinels (Bastion, Nimrod, Omega Sentinel, Prime Sentinels) and the MCP07–MCP25 characters.
- Base sizes aren't on the cards, so new entries keep "TBD".

## [2.7.2] - 2026-12-08

### Changed
- Moved Jack O'Lantern's figure a little to the right in his tile.

## [2.7.1] - 2026-12-08

### Fixed
- Re-centred the photos for the 15 characters added in 2.7.0, most visibly Jack O'Lantern, Sensational She-Hulk, Red Hulk and Speed. Each crop is now worked out from the figure's measured outline in the photo instead of estimated by eye.

## [2.7.0] - 2026-12-08

### Added
- 15 characters that were missing from the roster, bringing it to 248:
  - Gladiator (CA13, War of Kings)
  - Onslaught (MCP07)
  - Mirage, Havok, Jubilee and Multiple Man (MCP08)
  - The Leader, Red Hulk and Sensational She-Hulk (MCP17)
  - Blackheart, Son of Mephisto, Jack O'Lantern and The Orb (MCP24)
  - Hulkling, Speed and Wiccan (MCP25)
- Each new character has photos from the Asmodee US web store and affiliations from AMG's Affiliation List. Threat values come from AMG's stat cards and Panel to Play articles.

### Notes
- Hulkling, Speed and Wiccan have no threat yet, because AMG hasn't published their stat cards.
- America, Kate Bishop (Hawkeye) and Patriot are on AMG's Affiliation List but haven't been released, so they aren't added yet.
- The rest of the new characters' stats are still to come, so they show "Stats pending".

## [2.6.1] - 2026-12-08

### Added
- Threat values for Bastion (4), Nimrod (5) and Omega Sentinel (4), from the MCP09 stat cards on AMG's website. Also Prime Sentinels (3), from the Operation: Zero Tolerance (CA23) stat cards.

### Notes
- Hydra Troopers and Hand Ninjas are grunts. Grunt cards have no threat, because grunts come with the characters who bring them, so these two still show a dash.

## [2.6.0] - 2026-12-08

### Added
- Threat values for 111 more characters, taken from Atomic Mass Games' August 2026 updated character cards. 227 of the 233 characters now show a threat on their tile and in the list view.

### Changed
- Bob, Agent of Hydra's threat is now 2 (was 3) and Clea's is now 3 (was 4), matching AMG's August 2026 cards.

### Notes
- Only threat was added. The rest of these characters' stats are still to come, so they keep the "Stats pending" tag.
- Six characters still have no threat because they aren't in the August 2026 cards. These are the grunts (Hydra Troopers, Hand Ninjas and Prime Sentinels) and the MCP09 pack (Bastion, Nimrod and Omega Sentinel).

## [2.5.0] - 2026-12-08

### Changed
- Affiliations for every character now follow Atomic Mass Games' official Affiliation List (effective 1 December 2026).
  - 123 characters that had no affiliations listed now have them.
  - 44 characters gained affiliations AMG has added since.
  - The Affiliation filter now also offers Hydra, Hellfire Club, Intelligencia, Thunderbolts, Weapon X, New Mutants, Winter Guard, Sentinels, X-Factor, Legion of the Lost, Thralls of Dracula and Servants of the Apocalypse.
- Winter Soldier and Punisher are no longer listed as Unaffiliated, and Doctor Strange, Sorcerer Supreme is no longer in Midnight Sons, matching AMG's current list.

### Notes
- Characters with two forms share the same affiliations: Ant-Man, Wasp, Hood, Ms. Marvel and Hulkbuster.
- Servants of the Apocalypse also includes the characters AMG lists as possible Horsemen.
- Hydra Troopers and Hand Ninjas aren't on AMG's list, so they still have none.

## [2.4.3] - 2026-12-08

### Changed
- Marked 17 characters as owned: Dormammu, Clea, Shang-Chi, Silver Sable, Red Skull (Hydra), Hydra Troopers, Nick Fury Sr. and Howling Commandos, Baron Strucker, Arnim Zola, Steve Rogers, Captain America, The Original Human Torch, Shadowland Daredevil, Elektra, Hand Ninjas, Black Swan, Supergiant and The Blob

## [2.4.2] - 2026-12-08

### Changed
- Marked the 5 Black Order characters as owned: Corvus Glaive, Proxima Midnight, Black Dwarf, Ebony Maw and Thanos, The Mad Titan

## [2.4.1] - 2026-12-08

### Added
- A Threat column in the roster's list view, shown in the same yellow as the threat badge on the tiles. Characters whose stats aren't published yet show a dash. On phones, the threat sits next to the owned status.

## [2.4.0] - 2026-12-08

### Added
- A Tiles / List switch on the roster. The list view shows every character's name, owned status and affiliations in a compact table.
  - Clicking an affiliation tag in the list filters the roster to that affiliation.
  - The app remembers your choice in the browser, so it stays the same between visits and across the roster, My Collection, Paint Queue and Wishlist.
  - On phones, each row stacks the name and owned status above the affiliations.

## [2.3.1] - 2026-12-08

### Changed
- Marked 14 characters as owned: Jean Grey, Cassandra Nova, Omega Red, Nick Fury, Juggernaut, Colossus, Magik, Gambit, Rogue, Baron Mordo, Doctor Voodoo, Hood (Possessed), Mephisto, Lord of Temptation and Doctor Strange, Sorcerer Supreme

## [2.3.0] - 2026-12-08

### Added
- Photos for the 117 characters that had none, so every character on the roster now has a picture. Like the earlier ones, they're linked from Atomic Mass Games' image server, not copied into the repo.
  - Where AMG has a photo of the character on their own, that photo is used.
  - Where a pack only has a group shot, `imageFocus` frames the right figure.

### Notes
- Mostly, the photos are AMG's product shots. The 2023 core set characters use their individual reveal photos.
- Baron Helmut Zemo uses AMG's 2019-vs-2023 comparison image, framed on the 2023 sculpt, because it's the only single photo of him.
- The Rival Panels: Battle for the Throne characters use gallery photos, because the product shot is mostly terrain.
- Bastion, Nimrod and Omega Sentinel (MCP09) use photos from the Asmodee US web store. AMG's gallery has only the box art and a promo graphic for that pack.
- Hand Ninjas use the Asmodee US store photo from the Criminal Underworld pack, which shows them on their own.

## [2.2.0] - 2026-12-08

### Added
- The 11 characters from the Earth's Mightiest Core Set (CP143, 2023): The Black Widow, Invincible Iron Man, Captain America, First Avenger, Spectacular Spider-Man, Winter Soldier, Operative, Captain Marvel, Cosmic Avenger, Doc Ock, Sinister Scientist, Red Skull, Master of the World, Crossbones, Merciless Merc, Baron Helmut Zemo and Ultron, Metal Tyrant. Each has its own name and stat card, so they are new versions, not re-releases. They're added as stubs (name, alias and pack code) until their stat cards are entered.

### Fixed
- The image placeholder skips a leading "The", so The Black Widow shows "BW" instead of "TB"

### Notes
- These were left out in 1.1.0 because core sets were treated as bundles. The starter sets and affiliation packs were checked again, and every character in them is already listed.

## [2.1.1] - 2026-12-08

### Fixed
- The roster's search and filter bar no longer overflows its panel on tablet-sized screens. The search box sits on its own row, the three dropdowns stay together as a group, and on phones everything stacks into one column.
- The pinned filter bar now sits just below the header even when the header's tabs wrap onto a second line. It is only pinned on wide screens (1100px and up).

## [2.1.0] - 2026-12-08

### Added
- Full stats, attacks and superpowers (from the official stat cards) and photos for 5 characters: Blue Marvel, Spectrum, Mephisto, Shang-Chi and Silver Sable
- Characters can use a linked image address (`https://…`) as well as a local file. New photos are loaded from Atomic Mass Games' image server, not copied into the repo.
- An optional `imageFocus: { x, y, zoom }` setting that frames one figure in a shared pack photo
- A shared `CharacterArt` component for the card and detail-page images

### Changed
- Images load with `referrerPolicy="no-referrer"`
- "Mephisto" is renamed to "Mephisto, Lord of Temptation" to match his stat card

### Fixed
- A missing or broken image now shows the character's initials instead of a broken-image icon

## [2.0.0] - 2026-12-08

The site was redesigned with a comic-panel / tabletop stat-card look, and navigation was added.

### Added
- Search on the roster by name, alias, pack code or superpower
- Affiliation and collection filters, and sorting by release order, name or Threat
- Filters are saved in the URL, so "Back to roster" returns to the same filtered list and views can be bookmarked
- Header tabs for Roster, My Collection, Paint Queue (owned but unpainted) and Wishlist (not owned)
- Previous / Next buttons on character pages, in release order
- Affiliation tags on character pages link to the roster filtered by that affiliation
- A "Stats pending" tag and an initials placeholder for characters without stats or art yet
- Loading, error and "not found" messages
- A shared helper module (`frontend/src/utils.js`)

### Changed
- New visual theme: a dark halftone background, Bebas Neue / Barlow fonts, cut-corner panels, and colour-coded Threat and defences (Physical red, Energy cyan, Mystic violet)
- Character cards show art, a Threat badge, Owned / Painted tags and a stamina and defence strip
- The character page is laid out like a stat card, with statistics, defence, affiliations, attacks and full superpower text
- Layout works on phones; on small screens the header scrolls away instead of staying pinned
- Removed the duplicate page container in `App.js`

### Fixed
- Character cards linked to `/character/undefined` (they used `_id`; the data uses `index`)
- The character page crashed while its data was loading
- The Threat column on the character page showed Size instead of Threat
- Header links pointed to pages that don't exist (`/home`, `/characters`, `/login`)

## [1.1.0] - 2026-12-07

### Added
- 111 released characters missing from the list (CP51 – CP245, the Rival Panels characters, CA23 Prime Sentinels and MCP09). They have names, aliases and pack codes; their stats are `null` and they're marked `dataStatus: 'stub'` until the stat cards are entered.
- A full README

### Notes
- Only unique characters are listed. Affiliation packs, starter sets and other bundles that re-release existing characters are left out.

## [1.0.1] - 2026-12-07

### Fixed
- Standardised affiliation names: `Asgard`, `Criminal Syndicate`, `Brotherhood of Mutants`, `X-Force`, `Uncanny X-Men`
- Spelling in superpowers, aliases and rules text (e.g. "Speedster", "Freedom Force", "Felicia Hardy", "followed", "within")
- Character IDs: `drax-the-destroyer`, `sabretooth`, `honey-badger`
- Ronan's `painted` value (`'nyes'` changed to `'yes'`)
- Renamed `CP32_Taskmaser.png` to `CP32_Taskmaster.png` and updated its reference

### Removed
- The unused copy of `characters.js` in the frontend; the site reads data from the backend API

## [1.0.0] - 2022-01-31

The first working version (built December 2021 to January 2022).

### Added
- Character data for packs CP01 – CP71: stats, defences, affiliations, superpowers and collection status
- React frontend with a character list page and a character detail page, plus a header and footer built with React Bootstrap and Font Awesome
- Character images for every pack
- Express backend serving `/api/characters` and `/api/characters/:id`, using ES modules
