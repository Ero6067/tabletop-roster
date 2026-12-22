// The StarCraft army builder's rules, from Archon's rulebook (StarCraft-TMG_EN.pdf, 9 June 2026),
// Part 9.1 Army Building, pp. 73–76, and the Faction Cards' own Army Building rules.
// Kept apart from the screen so the rules can be tested on their own.
import {
  SC_CREEP_CARDS as CREEP_CARDS,
  SC_VIRUS_CARDS as VIRUS_CARDS,
  type ScCard,
  type ScFaction,
  type ScSlot,
  type ScUnit,
  type StarcraftData,
} from "../../shared/starcraft";

/** The Engagement Scale sets the Mineral limit; Vespene Gas is always 10% of it (p. 73). */
export type ScScale = "skirmish" | "standard" | "grand";

export const SC_SCALES: Record<ScScale, { label: string; minerals: number }> = {
  skirmish: { label: "Skirmish (up to 1,000)", minerals: 1000 },
  standard: { label: "Standard (up to 2,000)", minerals: 2000 },
  // "2,001+": the players agree a figure, so this is only where it starts.
  grand: { label: "Grand Offensive (2,001+)", minerals: 3000 },
};

/** The slots a unit can take. "Other" units are summoned or granted, never bought (p. 76). */
export const ARMY_SLOTS: Exclude<ScSlot, "Other">[] = ["Hero", "Core", "Elite", "Support", "Air"];

const STUKOV = "Stukov's Forces";

/** One unit in the army: which squad size it's fielded at and the upgrades bought for it. */
export interface ArmyUnit {
  /** Tells two units of the same kind apart, like two squads of Marines. */
  key: string;
  unit: string;
  /** Index into the unit's squads: 0 the small one, 1 the large one. */
  squad: number;
  /** Names of the weapons and abilities bought as upgrades. */
  upgrades: string[];
}

export interface Army {
  name: string;
  scale: ScScale;
  /** The Mineral limit; only changeable for a Grand Offensive. */
  minerals: number;
  /** The Faction Card's id. */
  faction: string | null;
  /** Tactical Card ids; a card that isn't Unique can be in more than once. */
  cards: string[];
  units: ArmyUnit[];
}

export const emptyArmy = (): Army => ({
  name: "",
  scale: "standard",
  minerals: SC_SCALES.standard.minerals,
  faction: null,
  cards: [],
  units: [],
});

/** Reads a saved army, keeping only what's well formed, so a broken save starts fresh. */
export const parseArmy = (saved: string | null): Army => {
  const army = emptyArmy();
  try {
    const raw = JSON.parse(saved ?? "null");
    if (!raw || typeof raw !== "object") return army;
    const strings = (x: unknown) =>
      Array.isArray(x) ? x.filter((s): s is string => typeof s === "string") : [];
    if (typeof raw.name === "string") army.name = raw.name;
    if (raw.scale in SC_SCALES) army.scale = raw.scale;
    army.minerals =
      typeof raw.minerals === "number" && raw.minerals > 0 ? raw.minerals : SC_SCALES[army.scale].minerals;
    if (typeof raw.faction === "string") army.faction = raw.faction;
    army.cards = strings(raw.cards);
    if (Array.isArray(raw.units))
      army.units = raw.units
        .filter((u: unknown): u is ArmyUnit => {
          const x = u as ArmyUnit;
          return !!x && typeof x.key === "string" && typeof x.unit === "string" && typeof x.squad === "number";
        })
        .map((u: ArmyUnit) => ({ ...u, upgrades: strings(u.upgrades) }));
  } catch {
    // not JSON: start fresh
  }
  return army;
};

export const gasLimit = (minerals: number) => Math.floor(minerals / 10);

/** The Faction Card's race. */
export const raceOf = (faction: ScCard | undefined): ScFaction | null => faction?.faction ?? null;

/**
 * Whether a unit can be in an army built on this Faction Card (p. 73): every Faction Tag on the
 * unit must be on the card. A unit's sub-faction must be the card's name. Stukov's Forces can also
 * take Terran units that are both Ground and Mechanical ("Ashes of the UED").
 */
export const unitAllowed = (u: ScUnit, faction: ScCard): boolean => {
  if (u.slot === "Other" || u.squads.length === 0) return false;
  if (u.subFactions.length && !u.subFactions.includes(faction.name)) return false;
  if (u.faction === faction.faction) return true;
  return (
    faction.name === STUKOV &&
    u.faction === "Terran" &&
    u.subFactions.length === 0 &&
    u.tags.includes("Ground") &&
    u.tags.includes("Mechanical")
  );
};

/** The same for a Tactical Card. Creep and Virus Cards are only taken through the Faction Card's
 * own rule, so only a Faction Card that asks for one can take them. */
export const cardAllowed = (c: ScCard, faction: ScCard): boolean => {
  if (c.kind !== "tactical" || c.faction !== faction.faction) return false;
  if (c.subFactions.length && !c.subFactions.includes(faction.name)) return false;
  const isPick = CREEP_CARDS.includes(c.index) || VIRUS_CARDS.includes(c.index);
  return !isPick || !!requiredPick(faction)?.ids.includes(c.index);
};

/** The picker's slot filter, the same on both tabs: everything, one Army Slot, or (for Tactical
 * Cards) the cards that add no slot: Creep and Virus Cards, and cards bought only for their effects. */
export type SlotFilter = "all" | (typeof ARMY_SLOTS)[number] | "none";

const addsSlots = (c: ScCard) => ARMY_SLOTS.some((s) => (c.slots[s] ?? 0) > 0);

/** A Tactical Card matches a slot it adds. */
export const cardMatchesSlot = (c: ScCard, filter: SlotFilter): boolean =>
  filter === "all" ? true : filter === "none" ? !addsSlots(c) : (c.slots[filter] ?? 0) > 0;

/** A unit matches the slot it fills. Every unit the builder offers fills one, so "none" finds none. */
export const unitMatchesSlot = (u: ScUnit, filter: SlotFilter): boolean =>
  filter === "all" || u.slot === filter;

/** The filters worth offering for these items, in slot order, each with how many items it shows.
 * A slot nothing matches is left out, so every button finds something. */
export const slotFilters = <T>(
  items: T[],
  matches: (item: T, filter: SlotFilter) => boolean,
): { filter: SlotFilter; count: number }[] =>
  (["all", ...ARMY_SLOTS, "none"] as SlotFilter[])
    .map((filter) => ({ filter, count: items.filter((i) => matches(i, filter)).length }))
    .filter(({ filter, count }) => filter === "all" || count > 0);

/** Which "pick exactly one" card the Faction Card asks for, if any. */
export const requiredPick = (faction: ScCard): { label: string; ids: string[] } | null => {
  const text = faction.effects.map((e) => e.name).join(" ");
  if (/Infestation/.test(text) && faction.name === STUKOV) return { label: "Virus Card", ids: VIRUS_CARDS };
  if (/Zerg Creep/.test(text)) return { label: "Creep Card", ids: CREEP_CARDS };
  return null;
};

/** What a unit costs at its squad size, with its upgrades. An upgrade's large-squad cost applies to
 * the large squad, when the card gives one. */
export const unitCost = (u: ScUnit, a: Pick<ArmyUnit, "squad" | "upgrades">): number => {
  const squad = u.squads[a.squad] ?? u.squads[0];
  const large = a.squad > 0;
  const upgrades = [...u.weapons, ...u.abilities]
    .filter((x) => x.upgrade && a.upgrades.includes(x.name))
    .reduce((sum, x) => sum + (large ? (x.upgrade!.large ?? x.upgrade!.small) : x.upgrade!.small), 0);
  return (squad?.minerals ?? 0) + upgrades;
};

/** The upgrades a unit can buy: weapons and abilities with an upgrade cost. */
export const upgradesOf = (u: ScUnit) =>
  [...u.weapons, ...u.abilities]
    .filter((x) => x.upgrade)
    .map((x) => ({
      name: x.name,
      small: x.upgrade!.small,
      large: x.upgrade!.large ?? x.upgrade!.small,
      replaces: "replaces" in x ? x.replaces : null,
      specialist: "keywords" in x && x.keywords.includes("SPECIALIST"),
    }));

/** An army with its ids looked up, and its totals. */
export const resolveArmy = (army: Army, data: Pick<StarcraftData, "units" | "cards">) => {
  const unitById = new Map(data.units.map((u) => [u.index, u]));
  const cardById = new Map(data.cards.map((c) => [c.index, c]));
  const faction = army.faction ? cardById.get(army.faction) : undefined;
  const cards = army.cards.map((id) => cardById.get(id)).filter((c): c is ScCard => !!c);
  const units = army.units
    .map((a) => ({ ...a, data: unitById.get(a.unit) }))
    .filter((a): a is ArmyUnit & { data: ScUnit } => !!a.data);

  const slots = Object.fromEntries(
    ARMY_SLOTS.map((s) => {
      const have = [faction, ...cards].reduce((n, c) => n + (c?.slots[s] ?? 0), 0);
      const used = units
        .filter((a) => a.data.slot === s)
        .reduce((n, a) => n + (a.data.squads[a.squad] ?? a.data.squads[0]).supply, 0);
      return [s, { have, used }];
    }),
  ) as Record<(typeof ARMY_SLOTS)[number], { have: number; used: number }>;

  const minerals = units.reduce((n, a) => n + unitCost(a.data, a), 0);
  const gas = cards.reduce((n, c) => n + c.gas, 0);
  return { faction, cards, units, slots, minerals, gas };
};

/** Everything that stops the army being legal, in plain words. Empty when it's legal. */
export const armyIssues = (army: Army, data: Pick<StarcraftData, "units" | "cards">): string[] => {
  const r = resolveArmy(army, data);
  const issues: string[] = [];
  if (!r.faction) return ["Choose a Faction Card."];
  const faction = r.faction;

  if (r.minerals > army.minerals) issues.push(`${r.minerals - army.minerals} Minerals over the limit.`);
  const gas = gasLimit(army.minerals);
  if (r.gas > gas) issues.push(`${r.gas - gas} Vespene Gas over the limit.`);

  for (const s of ARMY_SLOTS) {
    const { have, used } = r.slots[s];
    if (used > have) issues.push(`${used - have} ${s} slot${used - have === 1 ? "" : "s"} too many in use.`);
  }

  for (const c of new Set(r.cards)) {
    if (!cardAllowed(c, faction)) issues.push(`${c.name} can't be taken with ${faction.name}.`);
    else if (c.unique && r.cards.filter((x) => x === c).length > 1) issues.push(`${c.name} is Unique: only one copy.`);
  }
  const pick = requiredPick(faction);
  const picked = r.cards.filter((c) => pick?.ids.includes(c.index)).length;
  if (pick && picked !== 1) issues.push(`${faction.name} needs exactly one ${pick.label}.`);

  const seen = new Set<string>();
  for (const a of r.units) {
    const u = a.data;
    if (seen.has(u.index)) {
      if (u.unique) issues.push(`${u.name} is Unique: only one.`);
      continue;
    }
    seen.add(u.index);
    if (!unitAllowed(u, faction)) issues.push(`${u.name} can't be taken with ${faction.name}.`);
    const clash = u.excludes.map((id) => r.units.find((b) => b.unit === id)?.data).find(Boolean);
    if (clash && u.index < clash.index) issues.push(`${u.name} and ${clash.name} can't be in the same army.`);
  }
  return issues;
};
