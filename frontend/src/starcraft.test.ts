import { describe, expect, it } from "vitest";
import starcraft from "../../backend/data/starcraft/index.ts";
import {
  importStarcraft,
  scOnRoster,
  summonersOf,
  tokensOf,
  variantsOf,
  type CommandCenterExport,
} from "../../shared/starcraft";

const unit = (id: string) => {
  const u = starcraft.units.find((x) => x.index === id);
  if (!u) throw new Error(`No unit ${id}`);
  return u;
};

describe("StarCraft data import", () => {
  it("reads every unit and card from the official data", () => {
    expect(starcraft.units).toHaveLength(59);
    expect(starcraft.cards).toHaveLength(59);
    expect(starcraft.cards.filter((c) => c.kind === "faction")).toHaveLength(12);
    expect(starcraft.version).toMatchObject({ units: "100", cards: "88" });
  });

  it("gives the Marine both squad sizes and its supply chart", () => {
    const marine = unit("marine");
    expect(marine.squads).toEqual([
      { models: 6, minerals: 170, supply: 1 },
      { models: 9, minerals: 220, supply: 2 },
    ]);
    expect(marine.supplyChart.map((s) => s.supply)).toEqual(
      [...marine.supplyChart.map((s) => s.supply)].sort((a, b) => a - b),
    );
    expect(marine.supplyChart[0].models).toMatch(/^\d+–\d+$/);
  });

  it("gives a unit with one squad size a single entry", () => {
    expect(unit("roach").squads).toHaveLength(1);
  });

  it("keeps upgrade costs only on weapons and abilities that are upgrades", () => {
    const all = starcraft.units.flatMap((u) => [...u.weapons, ...u.abilities]);
    expect(all.some((x) => x.upgrade)).toBe(true);
    expect(all.some((x) => !x.upgrade)).toBe(true);
    for (const x of all) if (x.upgrade) expect(x.upgrade.small + (x.upgrade.large ?? 0)).toBeGreaterThan(0);
  });

  it("spells every tag Armoured, never Armored", () => {
    const tags = starcraft.units.flatMap((u) => u.tags);
    expect(tags).toContain("Armoured");
    expect(tags).not.toContain("Armored");
  });

  it("refuses data with a faction it doesn't know", () => {
    const raw: CommandCenterExport = {
      source: "",
      capturedAt: "",
      unitsVersion: "1",
      cardsVersion: "1",
      entries: [
        {
          type: "card",
          id: "x",
          name: "X",
          faction: "Xel'Naga",
          isFactionCard: true,
          isUnique: true,
          cost: 0,
          factionTags: [],
          slots: {},
          boosts: [],
        },
      ],
    };
    expect(() => importStarcraft(raw)).toThrow(/Unknown faction "Xel'Naga"/);
  });
});

describe("StarCraft unit links", () => {
  it("links variant cards to the unit whose models they use", () => {
    const names = variantsOf(unit("zergling"), starcraft.units).map((u) => u.name);
    expect(names).toEqual(
      expect.arrayContaining(["Raptor (Zergling)", "Swarmling (Zergling)", "Vileling (Zergling)"]),
    );
    expect(unit("marine").variantOf).toBeNull();
  });

  it("links summoned tokens both ways", () => {
    const turret = starcraft.units.find((u) => u.name === "Auto-Turret")!;
    expect(summonersOf(turret, starcraft.units).map((u) => u.name)).toEqual(["Raven"]);
    expect(tokensOf(unit("raven"), starcraft.units)).toContain(turret);
  });

  it("keeps tokens and variant cards off the roster", () => {
    const roster = starcraft.units.filter(scOnRoster);
    expect(roster).toHaveLength(34);
    expect(roster.some((u) => u.slot === "Other" || u.variantOf)).toBe(false);
  });

  it("gives units readable ids made from their names", () => {
    expect(starcraft.units.map((u) => u.index)).toContain("raynors-raider-marine");
    for (const u of starcraft.units) expect(u.index).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("fixes the typos in the official data", () => {
    const weapons = starcraft.units.flatMap((u) => u.weapons);
    expect(weapons.map((w) => w.phase)).not.toContain("Cobmbat Phase");
    expect(weapons.some((w) => w.range.includes("'"))).toBe(false);
    expect(weapons.some((w) => w.surge?.includes("."))).toBe(false);
  });

  it("knows which boxes each unit comes in", () => {
    const u = (id: string) => starcraft.units.find((x) => x.index === id)!;
    expect(u("zergling").boxes).toEqual(["two-player-starter-set-founders-edition", "zerg-starter-set", "zergling"]);
    expect(u("swarmling-zergling").boxes).toEqual(u("zergling").boxes);
    expect(u("bile-launcher").boxes).toEqual(["zagara"]);
    expect(u("alarak").boxes).toEqual(["purification-two-player-starter-set"]);
    expect(u("infested-siege-tank").boxes).toEqual([]); // in no box yet
    // Infested Troopers are built from the Infested Marine models, though the name doesn't say so.
    expect(u("infested-trooper").variantOf).toBe("infested-marine");
    expect(u("infested-trooper").boxes).toEqual(u("infested-marine").boxes);
    expect(u("infested-trooper").photo).toEqual(u("infested-marine").photo);
  });
});
