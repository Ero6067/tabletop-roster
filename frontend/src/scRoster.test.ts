import { describe, expect, it } from "vitest";
import starcraft from "../../backend/data/starcraft/index.ts";
import { filterUnits, minerals, squadText, type ScQuery } from "./scRoster";
import { builtAsSelf, withBoxes, type ScUnit } from "../../shared/starcraft";

const all: ScQuery = { q: "", faction: "", slot: "", collection: "all", sort: "faction" };
const names = (units: ScUnit[]) => units.map((u) => u.name);
const units = starcraft.units;
/** The real units, given these boxes as owned / painted ({ box: [owned, painted, built?, preordered?] }). */
const withCollection = (
  mine: Record<
    string,
    [owned: number, painted: number, built?: Record<string, number>, preordered?: number]
  >,
) =>
  withBoxes(
    starcraft,
    starcraft.boxes.map((b) => ({
      ...b,
      owned: mine[b.index]?.[0] ?? 0,
      painted: mine[b.index]?.[1] ?? 0,
      built: mine[b.index]?.[2] ?? {},
      preordered: mine[b.index]?.[3] ?? 0,
    })),
  ).units;
const unit = (list: ScUnit[], id: string) => list.find((u) => u.index === id)!;

describe("StarCraft roster filters", () => {
  it("lists every roster unit, Terran then Zerg then Protoss, heroes first", () => {
    const list = filterUnits(units, all);
    expect(list).toHaveLength(34);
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
    const mine = withCollection({ marine: [1, 1], zergling: [2, 1] });
    expect(names(filterUnits(mine, { ...all, collection: "owned" }))).toEqual(["Marine", "Zergling"]);
    expect(names(filterUnits(mine, { ...all, collection: "painted" }))).toEqual(["Marine"]);
    expect(names(filterUnits(mine, { ...all, collection: "unpainted" }))).toEqual(["Zergling"]);
    expect(filterUnits(mine, { ...all, collection: "wanted" })).toHaveLength(32);
  });

  it("counts a unit's models across every box it comes in", () => {
    const mine = withCollection({ zergling: [1, 0], "zerg-starter-set": [1, 1] });
    expect(unit(mine, "zergling")).toMatchObject({ owned: 36, painted: 18 });
    expect(unit(mine, "hydralisk")).toMatchObject({ owned: 4, painted: 4 });
    // A variant card only counts the models built as it.
    expect(unit(mine, "raptor-zergling")).toMatchObject({ owned: 0, painted: 0 });
  });

  it("splits a unit's models between the variants they're built as", () => {
    const mine = withCollection({
      "two-player-starter-set-founders-edition": [1, 0, { "raptor-zergling": 12, "swarmling-zergling": 6, "corpser-roach": 3 }],
    });
    const zergling = unit(mine, "zergling");
    expect(zergling.owned).toBe(24); // every Zergling model, whatever it's built as
    expect(zergling.builtAs).toEqual([
      { unit: "raptor-zergling", models: 12, painted: 0 },
      { unit: "swarmling-zergling", models: 6, painted: 0 },
    ]);
    expect(builtAsSelf(zergling)).toEqual({ models: 6, painted: 0 });
    expect(unit(mine, "raptor-zergling").owned).toBe(12);
    expect(builtAsSelf(unit(mine, "roach")).models).toBe(0);
    expect(unit(mine, "corpser-roach").owned).toBe(3);
  });

  it("counts painted builds from painted boxes", () => {
    const mine = withCollection({ zergling: [2, 1, { "raptor-zergling": 18 }] });
    expect(unit(mine, "raptor-zergling")).toMatchObject({ owned: 18, painted: 9 });
    expect(builtAsSelf(unit(mine, "zergling"))).toEqual({ models: 18, painted: 9 });
  });

  it("counts every unit in a box that holds more than one", () => {
    const mine = withCollection({ zagara: [1, 0], roach: [1, 0] });
    expect(unit(mine, "zagara").owned).toBe(1);
    expect(unit(mine, "bile-launcher").owned).toBe(1);
    expect(unit(mine, "roachling").owned).toBe(3);
  });

  it("keeps preordered boxes apart from owned ones", () => {
    const mine = withCollection({
      zealot: [1, 0],
      "purification-two-player-starter-set": [0, 0, {}, 1],
    });
    expect(unit(mine, "zealot")).toMatchObject({ owned: 3, preordered: 3 });
    expect(unit(mine, "alarak")).toMatchObject({ owned: 0, preordered: 1 });
    expect(unit(mine, "praetor-guard-zealot").preordered).toBe(0); // variants share the base's tag
    const onPreorder = filterUnits(mine, { ...all, collection: "preorder" });
    expect(names(onPreorder)).toContain("Alarak");
    expect(names(filterUnits(mine, { ...all, collection: "owned" }))).not.toContain("Alarak");
  });

  it("says how many squads the models make", () => {
    const zergling = unit(units, "zergling"); // squads of 12 or 18
    expect(squadText(zergling, 18)).toBe("1 large or 1 small squad");
    expect(squadText(zergling, 36)).toBe("2 large or 3 small squads");
    expect(squadText(zergling, 6)).toBe("not enough for a squad");
    expect(squadText(unit(units, "goliath"), 2)).toBe("2 squads"); // one squad size only
    expect(squadText(unit(units, "auto-turret"), 1)).toBe(""); // a token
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
