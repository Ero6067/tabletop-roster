// StarCraft roster search, filters and sorting. Plain functions with no React, so they can be tested on their own.
import { isYes } from "./utils";
import {
  scOnRoster,
  tokensOf,
  variantsOf,
  type ScFaction,
  type ScSlot,
  type ScUnit,
} from "../../shared/starcraft";

export const SC_FACTIONS: ScFaction[] = ["Terran", "Zerg", "Protoss"];
export const SC_SLOTS: ScSlot[] = ["Hero", "Core", "Elite", "Support", "Air", "Other"];

export type ScCollectionKey = "all" | "owned" | "painted" | "unpainted" | "wanted";
export type ScSortKey = "faction" | "name" | "minerals-desc" | "minerals-asc";

export const SC_COLLECTION_FILTERS: Record<
  ScCollectionKey,
  { label: string; test: (u: ScUnit) => boolean }
> = {
  all: { label: "Everything", test: () => true },
  owned: { label: "Owned", test: (u) => isYes(u.owned) },
  painted: { label: "Owned & painted", test: (u) => isYes(u.owned) && isYes(u.painted) },
  unpainted: { label: "Owned, not painted", test: (u) => isYes(u.owned) && !isYes(u.painted) },
  wanted: { label: "Don't own yet", test: (u) => !isYes(u.owned) },
};

/** The cheapest way to field the unit: its small squad's minerals. */
export const minerals = (u: ScUnit): number => u.squads[0]?.minerals ?? 0;

const byFaction = (a: ScUnit, b: ScUnit) =>
  SC_FACTIONS.indexOf(a.faction) - SC_FACTIONS.indexOf(b.faction) ||
  SC_SLOTS.indexOf(a.slot) - SC_SLOTS.indexOf(b.slot) ||
  a.name.localeCompare(b.name);

export const SC_SORTS: Record<ScSortKey, { label: string; fn: (a: ScUnit, b: ScUnit) => number }> = {
  faction: { label: "Faction, then slot", fn: byFaction },
  name: { label: "Name (A–Z)", fn: (a, b) => a.name.localeCompare(b.name) },
  "minerals-desc": {
    label: "Minerals (high → low)",
    fn: (a, b) => minerals(b) - minerals(a) || byFaction(a, b),
  },
  "minerals-asc": {
    label: "Minerals (low → high)",
    fn: (a, b) => minerals(a) - minerals(b) || byFaction(a, b),
  },
};

export interface ScQuery {
  /**
   * Search text, ignoring case: matches the unit's name, tags, sub-factions, weapons and abilities,
   * and the same for its variant cards and tokens, which are shown on its page.
   */
  q: string;
  /** Only this faction; '' for all three. */
  faction: ScFaction | "";
  /** Only this army slot; '' for all. */
  slot: ScSlot | "";
  collection: ScCollectionKey;
  sort: ScSortKey;
}

/** Every word a unit can be found by. */
const words = (u: ScUnit): string[] => [
  u.name,
  u.slot,
  ...u.tags,
  ...u.subFactions,
  ...u.weapons.map((w) => w.name),
  ...u.abilities.map((a) => a.name),
];

/**
 * The roster units that match a query, in the chosen order. Doesn't change the list it's given.
 * Tokens and variant cards are never listed: they appear on the page of the unit they belong to,
 * and searching for them finds that unit. A variant matches the slot filter by its own slot too.
 */
export const filterUnits = (
  units: ScUnit[],
  { q, faction, slot, collection, sort }: ScQuery,
): ScUnit[] => {
  const needle = q.trim().toLowerCase();
  return units
    .filter(scOnRoster)
    .filter(SC_COLLECTION_FILTERS[collection].test)
    .filter((u) => !faction || u.faction === faction)
    .filter((u) => !slot || [u, ...variantsOf(u, units)].some((x) => x.slot === slot))
    .filter((u) => {
      if (!needle) return true;
      const hay = [u, ...variantsOf(u, units), ...tokensOf(u, units)]
        .flatMap(words)
        .join(" ")
        .toLowerCase();
      return hay.includes(needle);
    })
    .sort(SC_SORTS[sort].fn);
};
