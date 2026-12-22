// Checks backend/data/characters.ts, tactics.ts and crisis.ts (and the collection/ files they join
// on), and the StarCraft data
// (backend/data/starcraft/), for values TypeScript can't catch
// on its own: numbers out of range, repeated ids or names, stubs with stats, and
// similar mistakes. The shape of each entry (field names and types) is checked by
// `npm run typecheck`.
// Run with `npm run check:data`. Exits with code 1 and lists every problem it finds.
import characters from "../backend/data/characters.ts";
import characterCollection from "../backend/data/collection/characters.ts";
import tacticCollection from "../backend/data/collection/tactics.ts";
import crisisCollection from "../backend/data/collection/crisis.ts";
import tactics from "../backend/data/tactics.ts";
import crisisCards from "../backend/data/crisis.ts";
import crisisMaps from "../backend/data/crisisMaps.ts";
import crisisPrintedMaps from "../backend/data/crisisPrintedMaps.ts";
import { BATTLEFIELD, rulerEnd, type CrisisMap } from "../shared/crisisMap.ts";
import type {
  Attack,
  Defence,
  Statistics,
  Superpower,
} from "../shared/types.ts";
import { isGrunt } from "../shared/grunts.ts";
import starcraft from "../backend/data/starcraft/index.ts";
import scCollection from "../backend/data/starcraft/collection.ts";
import scPhotos from "../backend/data/starcraft/photos.ts";
import { SC_CREEP_CARDS, SC_VIRUS_CARDS, scOnRoster } from "../shared/starcraft.ts";
import { scKeywords, splitKeywords } from "../shared/scKeywords.ts";
import { splitMcpKeywords, splitMcpPowerName } from "../shared/mcpKeywords.ts";
import { DIE_FACES } from "../shared/mcpDice.ts";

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

// Each collection/ file has one entry per card, and its copied fields (name, and so on) match the
// card data.
const checkCollection = <E extends { index: string }>(
  file: string,
  entries: E[],
  cards: (E & Record<string, unknown>)[] | { index: string }[],
  copied: (keyof E & string)[],
): void => {
  const listed = new Set<string>();
  for (const e of entries) {
    const who = `collection/${file} ${e.index}`;
    const card = (cards as Record<string, unknown>[]).find((x) => x.index === e.index);
    if (listed.has(e.index)) fail(who, "is listed twice");
    listed.add(e.index);
    if (!card) fail(who, `isn't in ${file}`);
    else
      for (const key of copied)
        if (e[key] !== card[key]) fail(who, `${key} "${String(e[key])}" should be "${String(card[key])}" as in ${file}`);
  }
  for (const c of cards)
    if (!listed.has(c.index)) fail(c.index, `is missing from collection/${file}`);
};
checkCollection("characters.ts", characterCollection, characters, ["name", "alias", "expansion"]);
checkCollection("tactics.ts", tacticCollection, tactics, ["name", "pack"]);
checkCollection("crisis.ts", crisisCollection, crisisCards, ["name"]);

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

// Crisis maps, lettered map cards and maps printed on a card alike: tokens on the battlefield in
// reading order, every ruler landing exactly on its token (and laid on the battlefield), and every
// token the card doesn't measure having a partner opposite it through the centre (that's how an
// unmeasured token is placed).
const checkMap = (w: string, m: CrisisMap): void => {
  if (!m.tokens.length) fail(w, "has no tokens");
  m.tokens.forEach((t, i) => {
    if (!(t.x > 0 && t.x < BATTLEFIELD && t.y > 0 && t.y < BATTLEFIELD))
      fail(w, `token ${i + 1} is off the battlefield`);
    const prev = m.tokens[i - 1];
    if (prev && (t.y < prev.y || (t.y === prev.y && t.x <= prev.x)))
      fail(w, `token ${i + 1} is out of reading order (top to bottom, then left to right)`);
    const measured = m.rulers.some((r) => r.token === i);
    if (!measured && !m.tokens.some((o) => o.x === BATTLEFIELD - t.x && o.y === BATTLEFIELD - t.y))
      fail(w, `token ${i + 1} has no ruler and no token opposite it through the centre`);
    if (t.note !== undefined && !isText(t.note)) fail(w, `token ${i + 1}'s note is empty`);
  });
  for (const r of m.rulers) {
    const t = m.tokens[r.token];
    if (!t) {
      fail(w, `a ruler measures to token ${r.token + 1}, which doesn't exist`);
      continue;
    }
    if (!r.ranges.length || !r.ranges.every((n) => isInt(n, 1, 5)))
      fail(w, `token ${r.token + 1}'s ${r.from} ruler should be pieces of Range 1 to 5`);
    const at = r.from === "top" || r.from === "bottom" ? t.y : t.x;
    if (rulerEnd(r) !== at)
      fail(w, `token ${r.token + 1}'s ${r.from} ruler (Range ${r.ranges.join(" + ")}) ends at ${rulerEnd(r)}″, not ${at}″`);
    if (r.at !== undefined && !(r.at > 0 && r.at < BATTLEFIELD))
      fail(w, `token ${r.token + 1}'s ${r.from} ruler is drawn off the battlefield`);
  }
  if (!m.rulers.length) fail(w, "has no rulers");
};

// Lettered map cards: each measured once, and used by a card.
const mapLetters = new Set<string>();
for (const m of crisisMaps) {
  const w = `crisis map ${m.letter}`;
  if (!m.letter || !/^[A-Z]$/.test(m.letter)) fail(w, "letter should be a single capital letter");
  else {
    if (mapLetters.has(m.letter)) fail(w, "measured twice");
    mapLetters.add(m.letter);
    if (!crisisCards.some((c) => c.map === m.letter)) fail(w, "no Crisis Card uses it");
  }
  checkMap(w, m);
}

// Printed maps: for a real card that has no lettered map card, and every such card has one.
for (const [id, m] of Object.entries(crisisPrintedMaps)) {
  const card = crisisCards.find((c) => c.index === id);
  if (!card) fail(`printed crisis map ${id}`, "no Crisis Card has that id");
  else if (card.map) fail(`printed crisis map ${id}`, `the card uses Map ${card.map}, not a printed map`);
  checkMap(`printed crisis map ${id}`, m);
}
for (const c of crisisCards)
  if (c.setup && !c.map && !crisisPrintedMaps[c.index])
    fail(`crisis card ${c.index}`, "prints its own map, but it isn't in crisisPrintedMaps.ts");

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
  // Photos: one per real unit (a variant card borrows its base unit's), linked from Archon's shop.
  for (const [id, { src: url, focus }] of Object.entries(scPhotos)) {
    const u = units.find((x) => x.index === id);
    if (!u) fail(`StarCraft photo for "${id}"`, "no unit has that id");
    else if (u.variantOf) fail(`StarCraft ${u.name}`, `has its own photo, but a variant card uses ${u.variantOf}'s`);
    if (!url.startsWith("https://starcraft-tmg.com/files/"))
      fail(`StarCraft photo for "${id}"`, "should link to a photo on Archon's site");
    if (focus && !(focus.x >= 0 && focus.x <= 100 && focus.y >= 0 && focus.y <= 100 && focus.zoom >= 1))
      fail(`StarCraft photo for "${id}"`, "focus should be a point in the photo (0 to 100%) and a zoom of 1 or more");
  }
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
    if (c.kind === "faction" && c.subFactions.length) fail(w, "is a Faction Card limited to another Faction Card");
    // A Tactical Card limited to a Faction Card names a real one, of the same faction.
    for (const s of c.subFactions) {
      const f = cards.find((x) => x.kind === "faction" && x.name === s);
      if (!f) fail(w, `is limited to "${s}", which isn't a Faction Card`);
      else if (f.faction !== c.faction) fail(w, `is a ${c.faction} card limited to ${s}, a ${f.faction} Faction Card`);
    }
  }

  // Scenario Cards (scenarios.ts), typed in by hand from the card sheets.
  const { missions, deployments } = starcraft;
  for (const x of [...missions, ...deployments]) {
    if (ids.has(x.index)) fail(`StarCraft ${x.name}`, `id "${x.index}" is used twice`);
    ids.add(x.index);
  }
  for (const m of missions) {
    for (const level of ["standard", "skirmish"] as const) {
      const w = `StarCraft Mission ${m.name} (${level})`;
      const s = m[level];
      if (!isInt(s.supply, 1, 20)) fail(w, `supply ${s.supply} is not a number from 1 to 20`);
      if (!isInt(s.perRound, 0, 10)) fail(w, `per round ${s.perRound} is not a number from 0 to 10`);
      if (!isInt(s.gameLength, 3, 7)) fail(w, `game length ${s.gameLength} is not 3 to 7 rounds`);
      if (!s.parameters.length || !s.scoring.length) fail(w, "is missing its parameters or scoring");
      if (![...s.parameters, ...s.scoring, ...s.additional].every(isText)) fail(w, "has an empty paragraph");
    }
    if (!isInt(m.wave, 1, 9)) fail(`StarCraft Mission ${m.name}`, `wave ${m.wave} is not a number from 1`);
  }
  const SIZES = { standard: [54, 36], skirmish: [36, 36] };
  const MARKERS = { standard: "1,2,3,4,5", skirmish: "1,2,5" };
  for (const d of deployments) {
    const w = `StarCraft Deployment ${d.name}`;
    if (d.width !== SIZES[d.level][0] || d.height !== SIZES[d.level][1])
      fail(w, `a ${d.level} map should be ${SIZES[d.level].join("×")}", not ${d.width}×${d.height}"`);
    const back = deployments.find((x) => x.index === d.otherSide);
    if (!back) fail(w, `its other side "${d.otherSide}" isn't a Deployment`);
    else if (back.otherSide !== d.index) fail(w, `${back.name} doesn't name it as its other side`);
    else if (back.level === d.level) fail(w, `both sides of the card are ${d.level} maps`);
    else if (back.wave !== d.wave) fail(w, `its other side, ${back.name}, is from another wave`);
    const numbers = d.markers.map((m) => m.n).sort().join(",");
    if (numbers !== MARKERS[d.level]) fail(w, `has markers ${numbers}; a ${d.level} map has ${MARKERS[d.level]}`);
    for (const m of d.markers)
      if (!(m.x > 0 && m.x < d.width && m.y > 0 && m.y < d.height)) fail(w, `marker ${m.n} is off the table`);
    for (const z of d.zones)
      if (!(z.w > 0 && z.h > 0 && z.x >= 0 && z.y >= 0 && z.x + z.w <= d.width && z.y + z.h <= d.height))
        fail(w, `a ${z.team} zone at ${z.x},${z.y} (${z.w}×${z.h}) doesn't fit on the table`);
    for (const team of ["red", "blue"])
      if (!d.zones.some((z) => z.team === team)) fail(w, `has no ${team} deployment zone`);
  }
  // Boxes hold real units (not variant cards, which use their base unit's models).
  for (const b of starcraft.boxes) {
    const w = `StarCraft box ${b.name}`;
    if (!b.contents.length) fail(w, "has no models");
    for (const c of b.contents) {
      const u = units.find((x) => x.index === c.unit);
      if (!u) fail(w, `holds a unit "${c.unit}" that doesn't exist`);
      else if (u.variantOf) fail(w, `holds ${u.name}, a variant card: count its base unit instead`);
      else if (b.faction !== "Mixed" && u.faction !== b.faction) fail(w, `holds ${u.name}, a ${u.faction} unit`);
      if (!isInt(c.models, 1, 50)) fail(w, `has ${c.models} ${c.unit} models`);
    }
    // Faction notes are for two-faction boxes, about an army that's in the box.
    for (const f of Object.keys(b.factionNotes ?? {})) {
      if (b.faction !== "Mixed") fail(w, `has a ${f} note, but only "Mixed" boxes split their notes by faction`);
      else if (!b.contents.some((c) => units.find((x) => x.index === c.unit)?.faction === f))
        fail(w, `has a ${f} note, but no ${f} units`);
    }
  }
  // Every weapon keyword has a tooltip: it starts with a keyword from the glossary in scKeywords.ts.
  for (const u of units)
    for (const wp of u.weapons)
      for (const k of wp.keywords) {
        const first = splitKeywords(k)[0];
        // The source data writes "-" for a weapon with no keywords.
        if (k !== "-" && typeof first === "string")
          fail(`StarCraft ${u.name}`, `${wp.name}'s keyword "${k}" isn't in shared/scKeywords.ts`);
      }
  // Each glossary entry says what it does and where the full rule is.
  for (const [key, k] of Object.entries(scKeywords)) {
    if (!k.term.startsWith(key)) fail(`StarCraft keyword ${key}`, `its term "${k.term}" should start with "${key}"`);
    if (!k.text.trim() || !k.source.trim()) fail(`StarCraft keyword ${key}`, "needs a summary and a source");
  }
  // collection.ts lists every box once, with sensible counts.
  for (const b of starcraft.boxes)
    if (!scCollection.some((c) => c.box === b.index)) fail(`StarCraft box ${b.name}`, "is missing from collection.ts");
  for (const c of scCollection) {
    const w = `StarCraft collection ${c.name}`;
    const b = starcraft.boxes.find((x) => x.index === c.box);
    if (!b) fail(w, `"${c.box}" isn't a box in boxes.ts`);
    else if (b.name !== c.name) fail(w, `the box is called "${b.name}"`);
    if (!isInt(c.owned, 0, 99)) fail(w, `owned ${c.owned} should be a whole number from 0`);
    if (!isInt(c.painted, 0, 99)) fail(w, `painted ${c.painted} should be a whole number from 0`);
    else if (c.painted > c.owned) fail(w, `has ${c.painted} painted but only ${c.owned} owned`);
    if (c.preordered !== undefined && !isInt(c.preordered, 1, 99))
      fail(w, `preordered ${c.preordered} should be a whole number from 1, or left out`);
    // Builds are variants of a unit in the box, and never more models than the boxes hold.
    const built = new Map<string, number>();
    for (const [id, n] of Object.entries(c.built ?? {})) {
      const v = units.find((x) => x.index === id);
      const base = v?.variantOf ? b?.contents.find((x) => x.unit === v.variantOf) : undefined;
      if (!v) fail(w, `built "${id}", which isn't a unit`);
      else if (!base) fail(w, `built ${v.name}, but it isn't a variant of a unit in this box`);
      if (!isInt(n, 1, 999)) fail(w, `built ${n} ${id}: should be a whole number from 1`);
      if (v?.variantOf) built.set(v.variantOf, (built.get(v.variantOf) ?? 0) + n);
    }
    for (const [id, n] of built) {
      const have = (b?.contents.find((x) => x.unit === id)?.models ?? 0) * c.owned;
      if (n > have) fail(w, `built ${n} ${id} models as variants, but ${c.owned} box(es) hold ${have}`);
    }
  }
}

// Every special condition the cards name has a tooltip in shared/mcpKeywords.ts, so a new one isn't
// left without a summary. Cards write them as "the Bleed special condition" or "Slow and Stun
// special conditions".
{
  const texts = [
    ...characters.flatMap((c) =>
      [c, c.injured ?? {}].flatMap((s) => [
        ...(s.attacks ?? []).flatMap((a) => a.desc),
        ...(s.superpowers ?? []).flatMap((p) => p.text ?? []),
      ]),
    ),
    ...tactics.flatMap((t) => t.text ?? []),
    ...crisisCards.flatMap((c) => [c.setup, c.scoring, c.rules].flatMap((x) => x ?? [])),
  ];
  const named = new Set<string>();
  for (const t of texts)
    for (const m of t.matchAll(/((?:[A-Z][a-z]+(?:, | and | or |, and |, or ))*[A-Z][a-z]+) special conditions?/g))
      for (const w of m[1].split(/, and |, or |, | and | or /)) named.add(w);
  // The army builder's Creep and Virus Cards: each must be a Zerg Tactical Card, and every Zerg
  // Tactical Card that gives no Army Slots must be one of them, so a new one isn't missed.
  for (const id of [...SC_CREEP_CARDS, ...SC_VIRUS_CARDS])
    if (!starcraft.cards.some((c) => c.index === id && c.kind === "tactical" && c.faction === "Zerg"))
      fail(id, "is in SC_CREEP_CARDS or SC_VIRUS_CARDS but isn't a Zerg Tactical Card");
  for (const c of starcraft.cards)
    if (c.kind === "tactical" && c.faction === "Zerg" && !Object.keys(c.slots).length &&
        ![...SC_CREEP_CARDS, ...SC_VIRUS_CARDS].includes(c.index))
      fail(c.name, "gives no Army Slots: add it to SC_CREEP_CARDS or SC_VIRUS_CARDS if it's one of those");
  // A Passive superpower with no text is a list of keyword superpowers, like "Flight, Immunity
  // [Poison]", whose rules are in the rulebook. Each must be in shared/mcpKeywords.ts to get a tooltip.
  for (const c of characters)
    for (const s of [c, c.injured ?? {}])
      for (const p of s.superpowers ?? [])
        if (p.type === "Passive" && !p.text) {
          const rest = splitMcpPowerName(p.name)
            .filter((x) => typeof x === "string")
            .join("")
            .replace(/\[[^\]]*\]/g, "")
            .replace(/[,\s]/g, "");
          if (rest) fail(c.name, `the Passive superpower "${p.name}" has no text and isn't all keyword superpowers`);
        }
  // Dice faces show as icons only when spelled as one of DIE_FACES, so "[Wild]" or "[Critical]"
  // would quietly stay as text.
  const diceLike = /\[(Wild|Wilds|Wildcards|Critical|Criticals|Crits|Hits|Blocks|Failures|Fail|Blank|Blanks)\]/;
  for (const t of texts) {
    const m = t.match(diceLike);
    if (m) fail(`Crisis Protocol text "${t.slice(0, 50)}…"`, `writes ${m[0]}: use one of ${DIE_FACES.join(", ")} in brackets`);
  }
  for (const w of named)
    if (splitMcpKeywords(w).length !== 1 || typeof splitMcpKeywords(w)[0] === "string") fail(`Crisis Protocol special condition ${w}`, "isn't in shared/mcpKeywords.ts");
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
  `All ${characters.length} characters (${stubs} still waiting for stat cards), ${tactics.length} tactic cards, ${crisisCards.length} crisis cards, ${crisisMaps.length} map cards and ${Object.keys(crisisPrintedMaps).length} printed maps look good. ` +
    `StarCraft: ${starcraft.units.length} units (${starcraft.units.filter(scOnRoster).length} on the roster, ${starcraft.units.filter((u) => scOnRoster(u) && u.photo).length} with photos), ${starcraft.cards.length} cards, ` +
    `${starcraft.missions.length} Missions and ${starcraft.deployments.length} Deployment maps look good.`,
);
