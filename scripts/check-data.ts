// Checks backend/data/characters.ts, tactics.ts and crisis.ts, and the StarCraft data
// (backend/data/starcraft/), for values TypeScript can't catch
// on its own: numbers out of range, repeated ids or names, stubs with stats, and
// similar mistakes. The shape of each entry (field names and types) is checked by
// `npm run typecheck`.
// Run with `npm run check:data`. Exits with code 1 and lists every problem it finds.
import characters from "../backend/data/characters.ts";
import tactics from "../backend/data/tactics.ts";
import crisisCards from "../backend/data/crisis.ts";
import type {
  Attack,
  Defence,
  Statistics,
  Superpower,
} from "../shared/types.ts";
import { isGrunt } from "../shared/grunts.ts";
import starcraft from "../backend/data/starcraft/index.ts";
import scCollection from "../backend/data/starcraft/collection.ts";
import { scOnRoster } from "../shared/starcraft.ts";

const problems: string[] = [];
const fail = (who: string, msg: string): void => {
  problems.push(`${who}: ${msg}`);
};

const isInt = (v: unknown, min: number, max: number): v is number =>
  Number.isInteger(v) && (v as number) >= min && (v as number) <= max;
const isText = (v: unknown): v is string =>
  typeof v === "string" && v.trim() !== "";

function checkStats(
  who: string,
  s: Partial<Statistics>,
  partial = false,
): void {
  const has = (k: keyof Statistics) => !partial || k in s;
  if (has("health") && !isInt(s.health, 1, 30))
    fail(who, `stamina ${s.health} is not a number from 1 to 30`);
  if (has("speed") && s.speed === null) fail(who, "speed is missing");
  if (has("height") && !isInt(s.height, 1, 6))
    fail(who, `size ${s.height} is not a number from 1 to 6`);
}

function checkDefence(who: string, d: Partial<Defence>, partial = false): void {
  for (const k of ["physical", "energy", "mystic"] as const) {
    if ((!partial || k in d) && !isInt(d[k], 0, 8))
      fail(who, `${k} defence ${d[k]} is not a number from 0 to 8`);
  }
}

function checkAttacks(who: string, attacks: Attack[]): void {
  if (attacks.length === 0) return fail(who, "no attacks");
  const names = new Set<string>();
  for (const a of attacks) {
    const w = `${who} attack ${a.name || "(unnamed)"}`;
    if (!isText(a.name)) fail(w, "name missing");
    if (names.has(a.name)) fail(w, "listed twice");
    names.add(a.name);
    if (typeof a.range === "number" && !isInt(a.range, 1, 10))
      fail(w, `range ${a.range} is not from 1 to 10`);
    if (!isInt(a.damage, 1, 20))
      fail(w, `strength ${a.damage} is not a whole number from 1 to 20`);
    if (!isInt(a.cost, 0, 10))
      fail(w, `power cost ${a.cost} is not a whole number from 0 to 10`);
    if (!a.desc.every(isText)) fail(w, "desc has an empty line");
    if (a.special && !a.special.every((x) => isText(x.keyword)))
      fail(w, "special entries need a keyword");
  }
}

function checkPowers(who: string, powers: Superpower[]): void {
  if (powers.length === 0) return fail(who, "no superpowers");
  const names = new Set<string>();
  for (const p of powers) {
    const w = `${who} superpower ${p.name || "(unnamed)"}`;
    if (!isText(p.name)) fail(w, "name missing");
    if (names.has(p.name)) fail(w, "listed twice");
    names.add(p.name);
    const costed = p.type === "Active" || p.type === "Reactive";
    // 'X' means the player chooses how much power to spend.
    if (costed && !(isInt(p.cost, 0, 10) || p.cost === "X"))
      fail(w, `${p.type} power needs a cost from 0 to 10, or X`);
    if (!costed && p.cost !== undefined)
      fail(w, `${p.type} power should not have a cost`);
    if (p.text !== undefined && !isText(p.text)) fail(w, "text is empty");
  }
}

if (characters.length === 0) {
  console.error("characters.ts has no characters");
  process.exit(1);
}

const seen = new Set<string>();
for (const c of characters) {
  const who = c.index || c.name || "(no index)";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.index))
    fail(who, "index must be lowercase words joined by hyphens");
  if (seen.has(c.index)) fail(who, "index is used twice");
  seen.add(c.index);
  if (!isText(c.name)) fail(who, "name missing");
  if (!/^(CP|CA|CPE|MCP)\d+$/.test(c.expansion))
    fail(who, `expansion ${c.expansion} is not a pack code like CP01`);
  if (c.painted === "yes" && c.owned !== "yes")
    fail(who, "painted but not owned");
  if (!isText(c.image)) fail(who, "image missing");
  if (c.imageFocus) {
    const { x, y, zoom, fill, pan } = c.imageFocus;
    if (pan !== undefined && !(pan >= 0 && pan <= 100))
      fail(who, "imageFocus pan must be from 0 to 100");
    if (!(x >= 0 && x <= 100 && y >= 0 && y <= 100))
      fail(who, "imageFocus x and y must be from 0 to 100");
    if (!(zoom >= 0.5 && zoom <= 5))
      fail(who, "imageFocus zoom must be from 0.5 to 5");
    if (fill !== undefined && !isText(fill))
      fail(who, "imageFocus fill must be a colour");
  }
  if (!c.affiliation.every(isText)) fail(who, "affiliation has an empty name");
  else if (c.affiliation.length === 0 && !isGrunt(c))
    fail(who, "no affiliation listed");

  // Grunts have no threat; a stub may not have one until AMG publishes its card.
  const points = c.statistics.points;
  if (isGrunt(c)) {
    if (points !== null)
      fail(who, `grunts have no threat, but this has ${points}`);
  } else if (
    !isInt(points, 1, 10) &&
    !(c.dataStatus === "stub" && points === null)
  ) {
    fail(who, `threat ${points} is not a number from 1 to 10`);
  }

  if (c.dataStatus === "stub") {
    // Stubs are waiting for their stat card, so only check what they already have.
    if (c.attacks.length || c.superpowers.length)
      fail(who, "has attacks or superpowers but is still marked 'stub'");
    if (c.injured) fail(who, "has an injured side but is still marked 'stub'");
    continue;
  }

  checkStats(who, c.statistics);
  checkDefence(who, c.defence);
  checkAttacks(who, c.attacks);
  checkPowers(who, c.superpowers);

  if (c.injured) {
    const w = `${who} (injured)`;
    if (Object.keys(c.injured).length === 0) fail(w, "injured block is empty");
    if (c.injured.statistics) checkStats(w, c.injured.statistics, true);
    if (c.injured.defence) checkDefence(w, c.injured.defence, true);
    if (c.injured.attacks) checkAttacks(w, c.injured.attacks);
    if (c.injured.superpowers) checkPowers(w, c.injured.superpowers);
  }

  // Extra cards (like Apocalypse's Horsemen Cards): each needs a name and kind, and some rules or powers.
  const cardNames = new Set<string>();
  for (const x of c.extraCards ?? []) {
    const w = `${who} card ${x.name || "(unnamed)"}`;
    if (!isText(x.name)) fail(w, "name missing");
    if (cardNames.has(x.name)) fail(w, "listed twice");
    cardNames.add(x.name);
    if (!isText(x.kind)) fail(w, "kind missing");
    if (!x.rules?.length && !x.superpowers?.length)
      fail(w, "has neither rules nor superpowers");
    if (x.rules && !x.rules.every(isText)) fail(w, "a rules paragraph is empty");
    for (const id of x.eligible ?? [])
      if (!characters.some((o) => o.index === id))
        fail(w, `eligible character "${id}" isn't in the roster`);
    if (x.superpowers) checkPowers(w, x.superpowers);
  }
}

// Team Tactic cards: ids and names must be unique, and every card needs a name.
const tacticIds = new Set<string>();
const tacticNames = new Set<string>();
for (const t of tactics) {
  const w = `tactic ${t.index}`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.index))
    fail(w, "id should be lowercase words joined by hyphens");
  if (tacticIds.has(t.index)) fail(w, "id used twice");
  tacticIds.add(t.index);
  if (!isText(t.name)) fail(w, "name missing");
  const key = t.name.toLowerCase();
  if (tacticNames.has(key)) fail(w, `name "${t.name}" used twice`);
  tacticNames.add(key);
  if (t.text !== undefined && !isText(t.text)) fail(w, "text is empty");
}

// Crisis Cards: unique ids and names, a sensible Threat, and a card with any details
// needs all of them (type, Threat, setup and scoring).
const crisisIds = new Set<string>();
const crisisNames = new Set<string>();
for (const c of crisisCards) {
  const w = `crisis card ${c.index}`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.index))
    fail(w, "id should be lowercase words joined by hyphens");
  if (crisisIds.has(c.index)) fail(w, "id used twice");
  crisisIds.add(c.index);
  if (!isText(c.name)) fail(w, "name missing");
  const key = c.name.toLowerCase();
  if (crisisNames.has(key)) fail(w, `name "${c.name}" used twice`);
  crisisNames.add(key);
  if (c.threat !== undefined && !(Number.isInteger(c.threat) && c.threat >= 10 && c.threat <= 30))
    fail(w, `threat ${c.threat} should be a whole number from 10 to 30`);
  if (c.map !== undefined && !/^[A-Z]$/.test(c.map))
    fail(w, "map should be a single capital letter, like 'C'");
  const details = [c.type, c.threat, c.setup, c.scoring, c.rules].some((v) => v !== undefined);
  if (details) {
    if (!c.type) fail(w, "has details but no type (Extract or Secure)");
    if (c.threat === undefined) fail(w, "has details but no threat");
    if (!isText(c.setup)) fail(w, "has details but no setup");
    if (!isText(c.scoring)) fail(w, "has details but no scoring");
    if (c.rules !== undefined && !isText(c.rules)) fail(w, "rules are empty");
  }
}

// ---------- StarCraft: The Miniatures Game ----------
// The units come from the official Command Center data, so these mostly catch a re-import that
// changed shape, and keep collection.ts in step with the roster.
{
  const { units, cards } = starcraft;
  const ids = new Set<string>();
  for (const x of [...units, ...cards]) {
    if (ids.has(x.index)) fail(`StarCraft ${x.name}`, `id "${x.index}" is used twice`);
    ids.add(x.index);
  }
  const unitIds = new Set(units.map((u) => u.index));
  const dice = /^\d\+$/;
  for (const u of units) {
    const w = `StarCraft ${u.name}`;
    if (!isText(u.name)) fail(w, "has no name");
    if (!isInt(u.stats.hp, 1, 30)) fail(w, `HP ${u.stats.hp} is not a number from 1 to 30`);
    if (u.stats.size !== null && !isInt(u.stats.size, 1, 10))
      fail(w, `size ${u.stats.size} is not a number from 1 to 10`);
    if (!dice.test(u.stats.armour)) fail(w, `armour "${u.stats.armour}" should look like 5+`);
    if (u.stats.evade !== "-" && !dice.test(u.stats.evade))
      fail(w, `evade "${u.stats.evade}" should look like 5+ (or - for none)`);
    if (!/^\d+(\/\d+)?$|^-$/.test(u.stats.speed))
      fail(w, `speed "${u.stats.speed}" should look like 4/7 or 7`);
    if (!u.squads.length) fail(w, "has no squad size");
    if (u.slot !== "Other" && u.squads.some((s) => s.minerals <= 0))
      fail(w, "a squad size has no mineral cost");
    if (u.squads.length === 2 && u.squads[1].models <= u.squads[0].models)
      fail(w, "the large squad should have more models than the small one");
    if (!u.supplyChart.length) fail(w, "has no supply chart");
    for (const id of [...u.summonedBy, ...u.excludes, ...(u.variantOf ? [u.variantOf] : [])])
      if (!unitIds.has(id)) fail(w, `refers to a unit "${id}" that doesn't exist`);
    // These three come from a weapon or upgrade, which the data doesn't link back to.
    const fromUpgrade = ["Phasing Scarab", "Solarite Scarab", "Sabotage Drone"];
    if (u.slot === "Other" && !u.summonedBy.length && !u.grantedBy.length && !fromUpgrade.includes(u.name))
      fail(w, "is a token, but nothing summons or grants it");
    for (const a of [...u.weapons, ...u.abilities])
      if (!isText(a.name)) fail(w, "has a weapon or ability with no name");
  }
  for (const c of cards) {
    const w = `StarCraft card ${c.name}`;
    if (!Number.isInteger(c.gas) || c.gas < 0) fail(w, `gas cost ${c.gas} should be 0 or more`);
    if (!c.effects.length) fail(w, "has no effects");
    if (c.kind === "faction" && !Object.keys(c.slots).length) fail(w, "is a Faction Card with no army slots");
  }
  // collection.ts lists every roster unit once, by the same id and name.
  const roster = units.filter(scOnRoster);
  for (const u of roster)
    if (!scCollection.some((c) => c.index === u.index))
      fail(`StarCraft ${u.name}`, "is missing from collection.ts");
  for (const c of scCollection) {
    const u = roster.find((x) => x.index === c.index);
    if (!u) fail(`StarCraft collection ${c.name}`, `"${c.index}" isn't a roster unit`);
    else if (u.name !== c.name) fail(`StarCraft collection ${c.name}`, `the unit is now called "${u.name}"`);
    if (c.painted === "yes" && c.owned !== "yes")
      fail(`StarCraft collection ${c.name}`, "is painted but not owned");
  }
}

const stubs = characters.filter((c) => c.dataStatus === "stub").length;
if (problems.length) {
  console.error(
    `Found ${problems.length} problem(s) in ${characters.length} characters, ${tactics.length} tactic cards, ${crisisCards.length} crisis cards and the StarCraft data:\n`,
  );
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(
  `All ${characters.length} characters (${stubs} still waiting for stat cards), ${tactics.length} tactic cards and ${crisisCards.length} crisis cards look good. ` +
    `StarCraft: ${starcraft.units.length} units (${starcraft.units.filter(scOnRoster).length} on the roster) and ${starcraft.cards.length} cards look good.`,
);
