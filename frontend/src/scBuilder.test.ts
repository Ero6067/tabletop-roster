// Tests for the StarCraft army builder's rules (src/scBuilder.ts), against the real data.
import { describe, expect, it } from "vitest";
import starcraft from "../../backend/data/starcraft/index";
import {
  armyIssues,
  cardAllowed,
  cardMatchesSlot,
  slotFilters,
  unitMatchesSlot,
  emptyArmy,
  gasLimit,
  parseArmy,
  resolveArmy,
  unitAllowed,
  unitCost,
  type Army,
} from "./scBuilder";

const unit = (id: string) => starcraft.units.find((u) => u.index === id)!;
const card = (id: string) => starcraft.cards.find((c) => c.index === id)!;
let n = 0;
const army = (patch: Partial<Army>): Army => ({ ...emptyArmy(), ...patch });
const take = (id: string, squad = 0, upgrades: string[] = []) => ({ key: `k${n++}`, unit: id, squad, upgrades });

describe("army building", () => {
  it("gives 10% of the Minerals as Vespene Gas", () => {
    expect(gasLimit(2000)).toBe(200);
    expect(gasLimit(1000)).toBe(100);
  });

  it("checks Faction Tags, sub-factions and Stukov's Terran units", () => {
    const raiders = card("raynors-raiders");
    expect(unitAllowed(unit("marine"), raiders)).toBe(true);
    expect(unitAllowed(unit("raynors-raider-marine"), raiders)).toBe(true);
    expect(unitAllowed(unit("raynors-raider-marine"), card("terran-armed-forces"))).toBe(false);
    expect(unitAllowed(unit("zergling"), raiders)).toBe(false);
    expect(unitAllowed(unit("goliath"), card("stukovs-forces"))).toBe(true);
    expect(unitAllowed(unit("marine"), card("stukovs-forces"))).toBe(false);
    expect(unitAllowed(unit("goliath"), card("kerrigans-swarm"))).toBe(false);
    // summoned tokens are never bought
    expect(unitAllowed(unit("auto-turret"), raiders)).toBe(false);
  });

  it("only offers Creep and Virus Cards to the Faction Cards that ask for one", () => {
    expect(cardAllowed(card("accelerating-creep"), card("zerg-swarm"))).toBe(true);
    expect(cardAllowed(card("malignant-creep"), card("kerrigans-swarm"))).toBe(true);
    expect(cardAllowed(card("malignant-creep"), card("zagaras-swarm"))).toBe(false);
    expect(cardAllowed(card("accelerating-creep"), card("stukovs-forces"))).toBe(false);
    expect(cardAllowed(card("healing-pathogen"), card("stukovs-forces"))).toBe(true);
  });

  it("prices squads and upgrades, using an upgrade's large-squad cost for the large squad", () => {
    expect(unitCost(unit("marine"), { squad: 0, upgrades: [] })).toBe(170);
    expect(unitCost(unit("marine"), { squad: 1, upgrades: [] })).toBe(220);
    expect(unitCost(unit("marine"), { squad: 0, upgrades: ["Bayonet"] })).toBe(190);
    expect(unitCost(unit("marine"), { squad: 1, upgrades: ["Bayonet"] })).toBe(250);
  });

  it("counts slots from the Faction and Tactical Cards, and each unit's starting Supply", () => {
    const r = resolveArmy(
      army({ faction: "raynors-raiders", cards: ["barracks", "barracks"], units: [take("marine", 1), take("marine")] }),
      starcraft,
    );
    expect(r.slots.Core).toEqual({ have: 5, used: 3 });
  });

  it("finds what makes an army illegal", () => {
    expect(armyIssues(army({}), starcraft)).toEqual(["Choose a Faction Card."]);
    expect(armyIssues(army({ faction: "raynors-raiders", units: [take("jim-raynor")] }), starcraft)).toEqual([]);
    const issues = armyIssues(
      army({
        faction: "raynors-raiders",
        minerals: 1000,
        units: [take("jim-raynor"), take("jim-raynor"), take("marine", 1), take("marine", 1), take("zergling")],
      }),
      starcraft,
    );
    expect(issues).toContain("Jim Raynor is Unique: only one.");
    expect(issues).toContain("1 Hero slot too many in use.");
    // two large Marine squads (2 each) and the Zergling (1) in 3 Core slots
    expect(issues).toContain("2 Core slots too many in use.");
    expect(issues).toContain("Zergling can't be taken with Raynor's Raiders.");
    expect(issues.some((i) => i.endsWith("Minerals over the limit."))).toBe(true);
  });

  it("needs exactly one Creep Card for the Zerg Creep factions", () => {
    expect(armyIssues(army({ faction: "zerg-swarm" }), starcraft)).toEqual([
      "Zerg Swarm needs exactly one Creep Card.",
    ]);
    expect(armyIssues(army({ faction: "zerg-swarm", cards: ["accelerating-creep"] }), starcraft)).toEqual([]);
  });

  it("keeps Nova's two modes apart", () => {
    const issues = armyIssues(
      army({ faction: "nova-covert-ops", units: [take("nova-assault-mode"), take("nova-stealth-mode")] }),
      starcraft,
    );
    expect(issues.some((i) => i.includes("can't be in the same army"))).toBe(true);
  });

  it("filters Tactical Cards by the Army Slot they add", () => {
    // Barracks adds a Core slot; a Creep Card adds none.
    expect(cardMatchesSlot(card("barracks"), "Core")).toBe(true);
    expect(cardMatchesSlot(card("barracks"), "Air")).toBe(false);
    expect(cardMatchesSlot(card("barracks"), "none")).toBe(false);
    expect(cardMatchesSlot(card("reactive-creep"), "none")).toBe(true);
    expect(cardMatchesSlot(card("reactive-creep"), "all")).toBe(true);

    const swarm = card("kerrigans-swarm");
    const cards = starcraft.cards.filter((c) => cardAllowed(c, swarm));
    const filters = slotFilters(cards, cardMatchesSlot);
    expect(filters[0]).toEqual({ filter: "all", count: cards.length });
    // every offered filter finds something, and "No slot" holds the Creep Cards Kerrigan's Swarm can take
    expect(filters.every((f) => f.count > 0)).toBe(true);
    const noSlot = cards.filter((c) => cardMatchesSlot(c, "none")).map((c) => c.index);
    expect(noSlot).toEqual(expect.arrayContaining(["accelerating-creep", "malignant-creep"]));
    // a slot no card adds isn't offered
    expect(slotFilters([card("barracks")], cardMatchesSlot).map((f) => f.filter)).toEqual(["all", "Core"]);
  });

  it("filters units by the Army Slot they fill, with the same filter as the cards", () => {
    expect(unitMatchesSlot(unit("marine"), "Core")).toBe(true);
    expect(unitMatchesSlot(unit("marine"), "Hero")).toBe(false);
    expect(unitMatchesSlot(unit("marine"), "all")).toBe(true);
    expect(unitMatchesSlot(unit("marine"), "none")).toBe(false);

    const raiders = card("raynors-raiders");
    const units = starcraft.units.filter((u) => unitAllowed(u, raiders));
    const filters = slotFilters(units, unitMatchesSlot);
    expect(filters[0]).toEqual({ filter: "all", count: units.length });
    expect(filters.map((f) => f.filter)).not.toContain("none");
    // the slot counts add up to every unit, since each unit fills exactly one slot
    expect(filters.slice(1).reduce((sum, f) => sum + f.count, 0)).toBe(units.length);
  });

  it("reads a saved army, and starts fresh from a broken one", () => {
    expect(parseArmy("not json")).toEqual(emptyArmy());
    const saved = army({ name: "Raiders", faction: "raynors-raiders", units: [take("marine", 1, ["Bayonet"])] });
    expect(parseArmy(JSON.stringify(saved))).toEqual(saved);
  });
});
