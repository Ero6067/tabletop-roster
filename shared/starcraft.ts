// StarCraft: The Miniatures Game (Archon Studio): the shape of a unit and a card, and the import that
// turns the official StarCraft TMG Command Center data (backend/data/starcraft/source/) into them.
// Used by the backend, the data checks and the frontend.

export type ScFaction = "Terran" | "Zerg" | "Protoss";
export type ScSlot = "Hero" | "Core" | "Elite" | "Support" | "Air" | "Other";
export type ScTiming = "Active" | "Passive" | "Reaction";

/** Extra minerals an upgrade costs, for the small and (when the unit has one) large squad. */
export interface ScUpgradeCost {
  small: number;
  large?: number;
}

export interface ScWeapon {
  name: string;
  /** "Assault Phase" for ranged weapons, "Combat Phase" for close combat. */
  phase: string;
  /** In inches, or "E" for engaged (close combat). */
  range: string;
  /** "Ground", "Air" or "All". */
  target: string;
  /** Rate of Attack: dice rolled. */
  roa: string;
  /** Roll needed to hit, like "3+". */
  hit: string;
  /** Surge type, like "Light" or "Armoured", and its dice, like "D3". */
  surge: string | null;
  surgeDice: string | null;
  damage: string;
  /** Weapon keywords, like "LONG RANGE (18")" or "SPECIALIST". */
  keywords: string[];
  /** The weapon this one replaces when taken as an upgrade. */
  replaces: string | null;
  /** Set when the weapon is an upgrade; missing for the weapons a unit always has. */
  upgrade?: ScUpgradeCost;
}

export interface ScAbility {
  name: string;
  phase: string;
  timing: ScTiming | null;
  /** What it costs to use, like "1 Command Point", "1 Biomass" or "1 Psionic Energy". */
  cost: string | null;
  text: string;
  upgrade?: ScUpgradeCost;
}

/** A squad size the unit can be fielded at: models, mineral cost and starting supply. */
export interface ScSquad {
  models: number;
  minerals: number;
  supply: number;
}

export interface ScUnit {
  index: string;
  name: string;
  faction: ScFaction;
  /** Army slot. "Other" is a token another unit summons or a Faction Card grants. */
  slot: ScSlot;
  unique: boolean;
  /** Like "Biological", "Light", "Ground". */
  tags: string[];
  /** Faction Cards (sub-factions) the unit can only be taken with, like "Stukov's Forces". */
  subFactions: string[];
  stats: {
    /** Movement in inches, like "4/7" (move / dash) or "7"; "-" for units that don't move. */
    speed: string;
    armour: string;
    evade: string;
    hp: number;
    /** Base size; null for units that have none on their card, like the Raven. */
    size: number | null;
    /** Shield points, for units that have them (mostly Protoss). */
    shield: number | null;
  };
  /** Combat range in inches, if the card gives one. */
  combatRange: number | null;
  /** The squad sizes it can be fielded at: one, or a small and a large one. */
  squads: ScSquad[];
  /** Supply the unit is worth as it loses models, like 7–9 models → 2. */
  supplyChart: { models: string; supply: number }[];
  weapons: ScWeapon[];
  abilities: ScAbility[];
  /** Ids of the units that summon this token, like the Raven for the Auto-Turret. */
  summonedBy: string[];
  /** Faction Cards that give this token for free, like "Khalai" for the Pylon. */
  grantedBy: string[];
  /** Ids of units that can't be in the same army, like Nova's two modes. */
  excludes: string[];
  /** For a unit card that uses another unit's models, like "Raptor (Zergling)": that unit's id. */
  variantOf: string | null;
  /** A photo of the miniatures from Archon, if there is one (for a variant card, its base unit's). */
  photo?: ScPhoto;
  /** Ids of the boxes this unit's models come in (for a variant card, its base unit's boxes). */
  boxes: string[];
  /** Models I own, counted from the boxes I own. For a variant card, the models I built as it. */
  owned: number;
  /** Of those, models in boxes I've finished painting. */
  painted: number;
  /** Models in boxes I've preordered but don't have yet. Not counted as owned. Always 0 for a
   * variant card. */
  preordered: number;
  /** For a unit with variant cards: how many of its models I built as each variant. The rest are
   * built as the unit itself. */
  builtAs: ScBuild[];
}

/** A unit's photo from Archon's site. */
export interface ScPhoto {
  src: string;
  /** A painted battlefield scene (from one of Archon's news articles) rather than a shop photo on
   * white: it fills its frame instead of being fitted in on white. */
  scene?: boolean;
  /** For a scene with more than this unit in it: the unit's centre, in % of the photo, and how
   * far to zoom in on it (1 = the whole photo). */
  focus?: { x: number; y: number; zoom: number };
}

/** Models of a unit built as one of its variant cards, like 12 Zerglings built as Raptors. */
export interface ScBuild {
  unit: string;
  models: number;
  painted: number;
}

/** A box Archon sells and the unit models in it. */
export interface ScBox {
  index: string;
  name: string;
  /** "Mixed" for a box with more than one faction, like the Two-Player Starter Set. */
  faction: ScFaction | "Mixed";
  kind: "unit" | "hero" | "starter";
  /** Unit models in the box, by unit id. Tokens such as the Roachlings count too. */
  contents: { unit: string; models: number }[];
  /** Anything else worth knowing about the box, like extra sculpts or templates. */
  note?: string;
  /** For a "Mixed" box: notes about one faction's half, shown only on that faction's unit pages,
   * so a Zerg page never talks about Marines. */
  factionNotes?: Partial<Record<ScFaction, string>>;
  /** How many of this box I own, and how many of those are fully painted. */
  owned: number;
  painted: number;
  /** How many of this box I've preordered and don't have yet. */
  preordered: number;
  /** Models I built as a variant card, by the variant's id, across every copy I own: like
   * { "raptor-zergling": 12 }. Models not listed are built as the unit itself. */
  built: Record<string, number>;
}

/** Faction Cards with "Zerg Creep" take exactly one Creep Card in Army Building, and Stukov's
 * Forces exactly one Virus Card ("Infestation"). Both are Tactical Cards paid for with Vespene Gas;
 * the rulebook lists the Creep Cards on p. 107. The data doesn't mark them, so they're listed here. */
export const SC_CREEP_CARDS = ["accelerating-creep", "malignant-creep", "reactive-creep"];
export const SC_VIRUS_CARDS = ["healing-pathogen", "hungering-infestation", "weighted-pustule"];

/** A Faction Card (the army's sub-faction) or a Tactical Card (bought with Vespene Gas). */
export interface ScCard {
  index: string;
  name: string;
  faction: ScFaction;
  kind: "faction" | "tactical";
  /** Vespene Gas cost; 0 for Faction Cards. */
  gas: number;
  unique: boolean;
  /** Faction Cards a Tactical Card is limited to. Always empty for a Faction Card. */
  subFactions: string[];
  /** Army slots the card adds, like a Faction Card's 3 Core and 1 Hero. */
  slots: Partial<Record<ScSlot, number>>;
  /** The card's effects. */
  effects: { name: string; text: string }[];
}

/** A Scenario Card's two sides: Standard Engagement (54×36″ table) and Skirmish Level (36×36″). */
export type ScLevel = "standard" | "skirmish";

/** One side of a Mission Card. Each text list is the card's paragraphs in order. A paragraph can
 * start with a heading like "START OF THE ROUND 5:", and one starting "• " is a bullet point. */
export interface ScMissionSide {
  /** The Supply each player starts with, and how much it grows each round. */
  supply: number;
  perRound: number;
  /** Rounds in the game. */
  gameLength: number;
  parameters: string[];
  scoring: string[];
  additional: string[];
}

/** A Mission Card: how you score, with a Standard Engagement and a Skirmish Level side. */
export interface ScMission {
  index: string;
  name: string;
  /** The wave of releases it came out in: 1 is the original Starter Sets. */
  wave: number;
  standard: ScMissionSide;
  skirmish: ScMissionSide;
}

export type ScTeam = "red" | "blue";

/** A rectangle of a deployment zone, in inches from the table's top-left corner. Zones shaped
 * like an L are two rectangles of the same team. */
export interface ScZone {
  team: ScTeam;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A numbered Mission Marker, in inches from the table's top-left corner. Odd markers (1, 3) are
 * red's, even ones (2, 4) blue's, and 5 is neutral. */
export interface ScMarker {
  n: 1 | 2 | 3 | 4 | 5;
  x: number;
  y: number;
}

/** One side of a Deployment Card: the table, both players' zones and the Mission Markers. */
export interface ScDeployment {
  index: string;
  name: string;
  level: ScLevel;
  wave: number;
  /** The table's size in inches: 54×36 for Standard Engagement, 36×36 for Skirmish Level. */
  width: number;
  height: number;
  zones: ScZone[];
  markers: ScMarker[];
  /** The map on the other side of the same card. */
  otherSide: string;
  /** Who made the map, when it isn't Archon, like "Dark Swarm". */
  credit?: string;
}

/** Which side a Mission Marker belongs to. */
export const markerTeam = (m: Pick<ScMarker, "n">): ScTeam | "neutral" =>
  m.n === 5 ? "neutral" : m.n % 2 ? "red" : "blue";

export interface StarcraftData {
  /** The Command Center's data versions this was imported from. */
  version: { units: string; cards: string; capturedAt: string };
  units: ScUnit[];
  cards: ScCard[];
  boxes: ScBox[];
  /** Scenario Cards, typed in from Archon's print-and-play card sheets. */
  missions: ScMission[];
  deployments: ScDeployment[];
}

// ---------- the official data, as the Command Center stores it ----------

interface RawWeapon {
  name: string;
  phase: string;
  range: string;
  target: string;
  roa: string;
  hit: string;
  surge: string;
  surgeDice: string;
  dmg: string;
  effects: string;
  replaces: string;
  costS: number;
  costL: number;
}
interface RawAbility {
  name: string;
  phase: string;
  state: string;
  energy: string;
  text: string;
  costS: number;
  costL: number;
}
interface RawSize {
  cost: number;
  models: number;
  supply: number;
}
interface RawUnit {
  type: "unit";
  id: string;
  name: string;
  faction: string;
  unitType: string;
  unique: boolean;
  tags: string;
  restrictedTo: string[];
  stats: Record<"speed" | "armor" | "evade" | "hp" | "size" | "shield", string>;
  combatRange: string;
  small: RawSize;
  large?: RawSize;
  squadProfile: { modelCount: string; supply: number; tier: number }[];
  weapons: RawWeapon[];
  abilities: RawAbility[];
  summonedBy: string[];
  grantedBy: string[];
  excludes: string[];
}
interface RawCard {
  type: "card";
  id: string;
  name: string;
  faction: string;
  isFactionCard: boolean;
  isUnique: boolean;
  cost: number;
  factionTags: string[];
  slots: Record<string, number>;
  boosts: { name: string; description: string }[];
}
export interface CommandCenterExport {
  source: string;
  capturedAt: string;
  unitsVersion: string;
  cardsVersion: string;
  entries: (RawUnit | RawCard)[];
}

const FACTIONS: ScFaction[] = ["Terran", "Zerg", "Protoss"];
const SLOTS: ScSlot[] = ["Hero", "Core", "Elite", "Support", "Air", "Other"];
const TIMINGS: ScTiming[] = ["Active", "Passive", "Reaction"];

const text = (v: string | undefined): string | null =>
  v && v.trim() && v.trim() !== "-" ? v.trim() : null;
const list = (v: string): string[] =>
  v
    .split(/,|•/)
    .map((x) => x.trim())
    .filter(Boolean);
// The data spells one tag "Armored" and the rest "Armoured".
const tag = (t: string) => (t === "Armored" ? "Armoured" : t);
const pick = <T extends string>(v: string, allowed: T[], what: string): T => {
  if (!allowed.includes(v as T)) throw new Error(`Unknown ${what} "${v}"`);
  return v as T;
};
const num = (v: string): number | null => (/^\d+$/.test(v.trim()) ? Number(v) : null);
// Typos in the official data: a misspelt phase, ranges written as 8'' and a full stop for a comma.
const phase = (v: string) => v.trim().replace(/^Cobmbat /, "Combat ");
const inches = (v: string) => v.trim().replace(/''$|"$/, "");
const surge = (v: string) => text(v)?.replace(/\.\s*/g, ", ") ?? null;

/** An upgrade's cost, or nothing for the weapons and abilities a unit always has. */
const upgradeCost = (
  r: { costS: number; costL: number },
  hasLarge: boolean,
): ScUpgradeCost | undefined =>
  r.costS || r.costL
    ? hasLarge
      ? { small: r.costS, large: r.costL }
      : { small: r.costS }
    : undefined;

/** A readable id for links, like "raynors-raider-marine" for "Raynor's Raider (Marine)". */
export const scSlug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Variant cards the Command Center doesn't name after their base unit. Archon's Purification
 * preview calls Infested Troopers "the same infested soldiers with a different job": an
 * alternative build of the Infested Marine models. */
const unnamedVariants: Record<string, string> = {
  "Infested Trooper": "Infested Marine",
};

/** "Raptor (Zergling)" uses the Zergling's models; returns "Zergling". */
const variantBase = (name: string): string | null =>
  name.match(/\(([^)]+)\)\s*$/)?.[1] ?? unnamedVariants[name] ?? null;

/** Turns the Command Center's export into this app's units and cards, with everyone unowned.
 * The boxes are added after, from backend/data/starcraft/boxes.ts. */
export const importStarcraft = (raw: CommandCenterExport): StarcraftData => {
  const rawUnits = raw.entries.filter((e): e is RawUnit => e.type === "unit");
  const rawCards = raw.entries.filter((e): e is RawCard => e.type === "card");
  const idOf = (name: string, faction: string): string => {
    const u = rawUnits.find((x) => x.name === name && x.faction === faction);
    if (!u) throw new Error(`No ${faction} unit is called "${name}"`);
    return scSlug(u.name);
  };

  const units = rawUnits.map((u): ScUnit => {
    const hasLarge = !!u.large?.cost;
    const squads = [u.small, ...(hasLarge ? [u.large!] : [])].map((s) => ({
      models: s.models,
      minerals: s.cost,
      supply: s.supply,
    }));
    const base = variantBase(u.name);
    return {
      index: scSlug(u.name),
      name: u.name,
      faction: pick(u.faction, FACTIONS, "faction"),
      slot: pick(u.unitType, SLOTS, "army slot"),
      unique: u.unique,
      tags: list(u.tags).map(tag),
      subFactions: u.restrictedTo,
      stats: {
        speed: u.stats.speed,
        armour: u.stats.armor,
        evade: u.stats.evade,
        hp: Number(u.stats.hp),
        size: num(u.stats.size),
        shield: num(u.stats.shield),
      },
      combatRange: num(u.combatRange),
      squads,
      supplyChart: u.squadProfile
        .slice()
        .sort((a, b) => a.tier - b.tier)
        .map((p) => ({ models: p.modelCount.replace(/\s*-\s*/, "–"), supply: p.supply })),
      weapons: u.weapons.map((w) => ({
        name: w.name,
        phase: phase(w.phase),
        range: inches(w.range),
        target: w.target,
        roa: w.roa,
        hit: w.hit,
        surge: surge(w.surge),
        surgeDice: text(w.surgeDice),
        damage: w.dmg,
        keywords: list(w.effects),
        replaces: text(w.replaces),
        ...(upgradeCost(w, hasLarge) ? { upgrade: upgradeCost(w, hasLarge) } : {}),
      })),
      abilities: u.abilities.map((a) => ({
        name: a.name,
        phase: phase(a.phase),
        timing: a.state ? pick(a.state, TIMINGS, "ability timing") : null,
        cost: text(a.energy),
        text: a.text,
        ...(upgradeCost(a, hasLarge) ? { upgrade: upgradeCost(a, hasLarge) } : {}),
      })),
      summonedBy: u.summonedBy.map((n) => idOf(n, u.faction)),
      grantedBy: u.grantedBy,
      excludes: u.excludes.map((n) => idOf(n, u.faction)),
      variantOf:
        base && rawUnits.some((x) => x.name === base && x.faction === u.faction)
          ? idOf(base, u.faction)
          : null,
      boxes: [],
      owned: 0,
      painted: 0,
      preordered: 0,
      builtAs: [],
    };
  });

  const cards = rawCards.map(
    (c): ScCard => ({
      index: scSlug(c.name),
      name: c.name,
      faction: pick(c.faction, FACTIONS, "faction"),
      kind: c.isFactionCard ? "faction" : "tactical",
      gas: c.cost,
      unique: c.isUnique,
      // A Faction Card is tagged with its own name, which would read as "only with itself".
      subFactions: c.factionTags.filter((t) => t !== c.name),
      slots: Object.fromEntries(
        Object.entries(c.slots).filter(([, n]) => n > 0),
      ) as Partial<Record<ScSlot, number>>,
      // The text repeats the name and timing, as "Mass Recall <Active> <Movement Phase>: ...".
      effects: c.boosts.map((b) => ({ name: b.name, text: b.description })),
    }),
  );

  return {
    version: { units: raw.unitsVersion, cards: raw.cardsVersion, capturedAt: raw.capturedAt },
    units,
    cards,
    boxes: [],
    missions: [],
    deployments: [],
  };
};

// ---------- which units get their own roster entry ----------

/** True for tokens (Auto-Turret, Pylon and the like) that another unit or a Faction Card brings. */
export const isToken = (u: ScUnit): boolean => u.slot === "Other";

/** True for the units listed on the StarCraft roster: everything but tokens and variant cards,
 * which are shown on the page of the unit they belong to. */
export const scOnRoster = (u: ScUnit): boolean => !isToken(u) && !u.variantOf;

/** The units that summon a token. Faction Card tokens have none; see grantedBy. */
export const summonersOf = <U extends ScUnit>(token: U, all: U[]): U[] =>
  all.filter((u) => token.summonedBy.includes(u.index));

/** The tokens a unit summons. */
export const tokensOf = <U extends ScUnit>(unit: U, all: U[]): U[] =>
  all.filter((t) => t.summonedBy.includes(unit.index));

/** Unit cards that use this unit's models, like Raptor and Swarmling for the Zergling. */
export const variantsOf = <U extends ScUnit>(unit: U, all: U[]): U[] =>
  all.filter((v) => v.variantOf === unit.index);

// ---------- what my boxes add up to ----------

/** Painted models among some of a box's models, assuming the painted copies were built like the
 * rest. Exact when none or all of the copies are painted. */
const paintedShare = (b: ScBox, models: number) =>
  b.owned ? Math.round((models * b.painted) / b.owned) : 0;

/** Puts boxes onto the units: which boxes each unit's models come in, how many I own and have
 * painted, and how many of them I built as each variant card. A variant card's models are the ones
 * I built as it, from its base unit's boxes. */
export const withBoxes = (data: StarcraftData, boxes: ScBox[]): StarcraftData => {
  const inBox = (b: ScBox, id: string) => b.contents.find((c) => c.unit === id)?.models ?? 0;
  const builtIn = (b: ScBox, id: string) => b.built[id] ?? 0;
  return {
    ...data,
    boxes,
    units: data.units.map((u) => {
      const base = u.variantOf ?? u.index;
      const mine = boxes.filter((b) => inBox(b, base) > 0);
      if (u.variantOf)
        return {
          ...u,
          boxes: mine.map((b) => b.index),
          owned: mine.reduce((n, b) => n + builtIn(b, u.index), 0),
          painted: mine.reduce((n, b) => n + paintedShare(b, builtIn(b, u.index)), 0),
          preordered: 0,
          builtAs: [],
        };
      const variants = data.units.filter((v) => v.variantOf === u.index);
      return {
        ...u,
        boxes: mine.map((b) => b.index),
        owned: mine.reduce((n, b) => n + inBox(b, u.index) * b.owned, 0),
        painted: mine.reduce((n, b) => n + inBox(b, u.index) * b.painted, 0),
        preordered: mine.reduce((n, b) => n + inBox(b, u.index) * b.preordered, 0),
        builtAs: variants
          .map((v) => ({
            unit: v.index,
            models: mine.reduce((n, b) => n + builtIn(b, v.index), 0),
            painted: mine.reduce((n, b) => n + paintedShare(b, builtIn(b, v.index)), 0),
          }))
          .filter((x) => x.models > 0),
      };
    }),
  };
};

/** A unit's models built as the unit itself: those not built as one of its variants. */
export const builtAsSelf = (u: Pick<ScUnit, "owned" | "painted" | "builtAs">) => ({
  models: u.owned - u.builtAs.reduce((n, x) => n + x.models, 0),
  painted: u.painted - u.builtAs.reduce((n, x) => n + x.painted, 0),
});

/** How many squads a number of models can field: all large, or all small. A unit with one squad
 * size has only "small". Units with no squad sizes (tokens) field none. */
export const squadsFrom = (
  u: Pick<ScUnit, "squads">,
  models: number,
): { small: number; large: number | null } => {
  const [small, large] = u.squads;
  return {
    small: small?.models ? Math.floor(models / small.models) : 0,
    large: large?.models ? Math.floor(models / large.models) : null,
  };
};

