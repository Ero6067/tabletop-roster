import { describe, expect, it } from "vitest";
import starcraft from "../../backend/data/starcraft/index.ts";
import { markerTeam } from "../../shared/starcraft";
import {
  cardNeighbours,
  filterCards,
  markerPosition,
  parseEffect,
  slotsText,
  textBlocks,
  type ScCardFilters,
} from "./scCards";

const card = (id: string) => {
  const c = starcraft.cards.find((x) => x.index === id);
  if (!c) throw new Error(`No card ${id}`);
  return c;
};
const all: ScCardFilters = { q: "", faction: "", subFaction: "", sort: "faction" };

describe("StarCraft card effects", () => {
  it("splits an effect into its name, timing, phase and text", () => {
    expect(
      parseEffect({ name: "Mass Recall", text: "Mass Recall <Active> <Movement Phase>: Once per Game. Set it." }),
    ).toEqual({ name: "Mass Recall", timing: "Active", phase: "Movement Phase", text: "Once per Game. Set it." });
  });

  it("keeps an effect that isn't written that way as it is", () => {
    const e = { name: "4 or more", text: "4 or more: All your Units' first used weapons gain PRECISION (1)." };
    expect(parseEffect(e)).toEqual({ name: "4 or more", timing: null, phase: null, text: e.text });
  });

  it("reads every Tactical and Faction Card effect but the Tal'darim's tiers", () => {
    const unread = starcraft.cards.flatMap((c) =>
      c.effects.filter((e) => parseEffect(e).timing === null).map(() => c.name),
    );
    expect(new Set(unread)).toEqual(new Set(["Tal'darim"]));
  });

  it("lists a card's slots in the usual slot order", () => {
    expect(slotsText({ Elite: 1, Core: 1, Hero: 1 })).toBe("1 × Hero, 1 × Core, 1 × Elite");
    expect(slotsText({})).toBe("");
  });
});

describe("StarCraft card lists", () => {
  it("keeps Tactical and Faction Cards apart", () => {
    expect(filterCards(starcraft.cards, "tactical", all)).toHaveLength(47);
    expect(filterCards(starcraft.cards, "faction", all)).toHaveLength(12);
  });

  it("doesn't limit a Faction Card to itself", () => {
    expect(card("stukovs-forces").subFactions).toEqual([]);
    expect(card("healing-pathogen").subFactions).toEqual(["Stukov's Forces"]);
  });

  it("filters by the Faction Card a Tactical Card is limited to, or none", () => {
    const stukov = filterCards(starcraft.cards, "tactical", { ...all, subFaction: "Stukov's Forces" });
    expect(stukov.map((c) => c.name)).toContain("Healing Pathogen");
    expect(stukov.every((c) => c.subFactions.includes("Stukov's Forces"))).toBe(true);
    const open = filterCards(starcraft.cards, "tactical", { ...all, subFaction: "any" });
    expect(open.every((c) => !c.subFactions.length)).toBe(true);
  });

  it("searches effect text and sorts by gas", () => {
    const found = filterCards(starcraft.cards, "tactical", { ...all, q: "advanced training" });
    expect(found.map((c) => c.name)).toEqual(["Academy"]);
    const byGas = filterCards(starcraft.cards, "tactical", { ...all, sort: "gas-desc" });
    expect(byGas[0].gas).toBeGreaterThanOrEqual(byGas.at(-1)!.gas);
  });

  it("steps through cards of the same kind only", () => {
    const { card: c, prev, next } = cardNeighbours(starcraft.cards, "academy");
    expect(c?.name).toBe("Academy");
    expect(prev).toBeUndefined();
    expect(next?.kind).toBe("tactical");
  });
});

describe("StarCraft Scenario Cards", () => {
  it("makes capitalised headings bold and gathers bullets into one list", () => {
    expect(
      textBlocks(["START OF THE ROUND 5: Mission Marker 5 is Activated.", "• One", "• Two", "Plain text."]),
    ).toEqual([
      { kind: "p", lead: "START OF THE ROUND 5:", text: "Mission Marker 5 is Activated." },
      { kind: "ul", items: ["One", "Two"] },
      { kind: "p", lead: null, text: "Plain text." },
    ]);
  });

  it("pairs every Standard map with a Skirmish map on the same card", () => {
    const { deployments } = starcraft;
    expect(deployments.filter((d) => d.level === "standard")).toHaveLength(7);
    for (const d of deployments) {
      const back = deployments.find((x) => x.index === d.otherSide);
      expect(back?.otherSide).toBe(d.index);
      expect(back?.level).not.toBe(d.level);
    }
  });

  it("colours markers 1 and 3 red, 2 and 4 blue and 5 neutral", () => {
    expect([1, 2, 3, 4, 5].map((n) => markerTeam({ n: n as 1 }))).toEqual([
      "red",
      "blue",
      "red",
      "blue",
      "neutral",
    ]);
  });

  it("measures a marker from the nearest edges, like the cards", () => {
    const table = { width: 54, height: 36 };
    expect(markerPosition(table, { n: 1, x: 12, y: 12 })).toBe("12″ from the left, 12″ from the top");
    expect(markerPosition(table, { n: 2, x: 42, y: 24 })).toBe("12″ from the right, 12″ from the bottom");
    expect(markerPosition(table, { n: 5, x: 27, y: 12 })).toBe("Centred left to right, 12″ from the top");
    expect(markerPosition(table, { n: 5, x: 27, y: 18 })).toBe("In the middle of the table");
  });
});
