import { describe, expect, it } from "vitest";
import starcraft from "../../backend/data/starcraft/index.ts";
import { filterUnits, minerals, type ScQuery } from "./scRoster";
import type { ScUnit } from "../../shared/starcraft";

const all: ScQuery = { q: "", faction: "", slot: "", collection: "all", sort: "faction" };
const names = (units: ScUnit[]) => units.map((u) => u.name);
const units = starcraft.units;
/** The real data with some units marked as owned / painted, without changing it. */
const withCollection = (owned: string[], painted: string[] = []) =>
  units.map((u) => ({
    ...u,
    owned: owned.includes(u.index) ? ("yes" as const) : ("no" as const),
    painted: painted.includes(u.index) ? ("yes" as const) : ("no" as const),
  }));

describe("StarCraft roster filters", () => {
  it("lists every roster unit, Terran then Zerg then Protoss, heroes first", () => {
    const list = filterUnits(units, all);
    expect(list).toHaveLength(35);
    expect(list[0].faction).toBe("Terran");
    expect(list[0].slot).toBe("Hero");
    expect(list.at(-1)!.faction).toBe("Protoss");
  });

  it("filters by faction and slot", () => {
    const zergHeroes = filterUnits(units, { ...all, faction: "Zerg", slot: "Hero" });
    expect(names(zergHeroes)).toEqual(["Kerrigan", "Stukov", "Zagara"]);
  });

  it("matches a slot held only by one of the unit's variants", () => {
    // The Zergling is Core, but its Raptor variant is Elite.
    expect(names(filterUnits(units, { ...all, slot: "Elite" }))).toContain("Zergling");
  });

  it("finds a unit by a weapon, a tag or its variant's or token's name", () => {
    expect(names(filterUnits(units, { ...all, q: "c-14 rifle" }))).toContain("Marine");
    expect(names(filterUnits(units, { ...all, q: "vileling" }))).toEqual(["Zergling"]);
    expect(names(filterUnits(units, { ...all, q: "auto-turret" }))).toEqual(["Raven"]);
    expect(names(filterUnits(units, { ...all, q: "mechanical" }))).toContain("Siege Tank");
  });

  it("filters by what's owned and painted", () => {
    const mine = withCollection(["marine", "zergling"], ["marine"]);
    expect(names(filterUnits(mine, { ...all, collection: "owned" }))).toEqual(["Marine", "Zergling"]);
    expect(names(filterUnits(mine, { ...all, collection: "painted" }))).toEqual(["Marine"]);
    expect(names(filterUnits(mine, { ...all, collection: "unpainted" }))).toEqual(["Zergling"]);
    expect(filterUnits(mine, { ...all, collection: "wanted" })).toHaveLength(33);
  });

  it("sorts by the smallest squad's minerals", () => {
    const list = filterUnits(units, { ...all, sort: "minerals-asc" });
    const costs = list.map(minerals);
    expect(costs).toEqual([...costs].sort((a, b) => a - b));
    expect(minerals(list.at(-1)!)).toBeGreaterThanOrEqual(minerals(list[0]));
  });

  it("doesn't change the list it's given", () => {
    const before = names(units);
    filterUnits(units, { ...all, sort: "name" });
    expect(names(units)).toEqual(before);
  });
});
