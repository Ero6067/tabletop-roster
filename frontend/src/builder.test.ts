// Tests for the List Builder's roster and squad rules (src/builder.ts).
import { describe, it, expect } from "vitest";
import {
  checkSquad,
  leadersOf,
  emptyList,
  isPickable,
  parseList,
  rosterIssues,
  tacticNeedsMissing,
  isLegalTactic,
  withFormat,
  type ListData,
  type RosterList,
} from "./builder";
import type { Character, CrisisCard, TacticCard } from "../../shared/types";

const char = (
  index: string,
  points: number | null,
  extra: Partial<Character> = {},
): Character => ({
  index,
  name: index,
  alias: "",
  statistics: { health: 5, speed: "M", height: 2, points },
  defence: { physical: 3, energy: 3, mystic: 3 },
  affiliation: [],
  attacks: [],
  superpowers: [],
  baseType: "40mm",
  image: "",
  painted: "no",
  owned: "no",
  expansion: "CP01",
  ...extra,
});

const tactic = (index: string, extra: Partial<TacticCard> = {}): TacticCard => ({
  index,
  name: index,
  standard: true,
  owned: "no",
  ...extra,
});

const crisis = (
  index: string,
  type: "Secure" | "Extract",
  extra: Partial<CrisisCard> = {},
): CrisisCard => ({ index, name: index, standard: true, owned: "no", type, threat: 17, ...extra });

const range = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i));

// A full, legal pool: 10 characters, 10 tactics, 5 Secure and 5 Extract crises.
const data: ListData = {
  characters: range(10, (i) => `c${i}`).map((id) => char(id, 3)),
  tactics: [
    ...range(10, (i) => `t${i}`).map((id) => tactic(id)),
    tactic("brace-for-impact"),
    tactic("fall-back"),
    tactic("patch-up"),
    tactic("old-card", { standard: false }),
  ],
  crises: [
    ...range(5, (i) => `s${i}`).map((id) => crisis(id, "Secure")),
    ...range(5, (i) => `e${i}`).map((id) => crisis(id, "Extract")),
  ],
};

const full = (patch: Partial<RosterList> = {}): RosterList => ({
  ...emptyList(),
  characters: range(10, (i) => `c${i}`),
  tactics: range(10, (i) => `t${i}`),
  crises: [...range(5, (i) => `s${i}`), ...range(5, (i) => `e${i}`)],
  ...patch,
});

describe("rosterIssues", () => {
  it("passes a complete Standard roster", () => {
    expect(rosterIssues(full(), data)).toEqual([]);
  });

  it("asks for what's missing", () => {
    expect(rosterIssues(emptyList(), data)).toEqual([
      "Add 10 more characters.",
      "Add 10 more Team Tactic cards.",
      "Add 5 more Secure Crisis Cards.",
      "Add 5 more Extract Crisis Cards.",
    ]);
  });

  it("allows at most 2 Restricted cards in Standard", () => {
    const tactics = [...range(7, (i) => `t${i}`), "brace-for-impact", "fall-back", "patch-up"];
    expect(rosterIssues(full({ tactics }), data)).toEqual([
      "Only 2 Restricted cards are allowed; this Roster has 3.",
    ]);
    expect(rosterIssues(full({ tactics, format: "extended" }), data)).toEqual([]);
  });

  it("flags cards that rotated out of Standard", () => {
    const tactics = [...range(9, (i) => `t${i}`), "old-card"];
    expect(rosterIssues(full({ tactics }), data)).toEqual([
      "old-card isn't legal in Standard.",
    ]);
  });

  it("forbids two characters with the same name and Alter Ego", () => {
    const twins: ListData = {
      ...data,
      characters: [
        ...data.characters,
        char("hulk-a", 4, { name: "Hulk", alias: "Bruce Banner" }),
        char("hulk-b", 4, { name: "Hulk", alias: "Bruce Banner" }),
      ],
    };
    const characters = [...range(8, (i) => `c${i}`), "hulk-a", "hulk-b"];
    expect(rosterIssues(full({ characters }), twins)).toEqual([
      "Hulk is on the Roster twice (same name and Alter Ego).",
    ]);
  });
});

describe("checkSquad", () => {
  const cap = char("cap", 3, { alias: "Steve Rogers", affiliation: ["Avengers"] });
  const capSam = char("cap-sam", 3, { alias: "Sam Wilson", affiliation: ["Avengers"] });
  const nomad = char("nomad", 2, { alias: "Steve Rogers", affiliation: ["Defenders"] });
  const thor = char("thor", 4, { alias: "Thor Odinson", affiliation: ["Avengers", "Asgard"] });
  const loki = char("loki", 5, { alias: "Loki Laufeyson", affiliation: ["Asgard", "Cabal"] });

  it("adds up Threat and finds the Squad Affiliation (more than half)", () => {
    const r = checkSquad([cap, capSam, thor, loki], 17);
    expect(r.threat).toBe(15);
    expect(r.affiliations).toEqual(["Avengers"]);
    expect(r.issues).toEqual([]);
  });

  it("needs more than half, not exactly half", () => {
    expect(checkSquad([cap, loki], 17).affiliations).toEqual([]);
  });

  it("flags going over the Maximum Threat", () => {
    expect(checkSquad([cap, thor, loki], 11).issues).toEqual([
      "Threat 12 is over the Maximum Threat of 11.",
    ]);
  });

  it("flags two versions of the same Alter Ego", () => {
    expect(checkSquad([cap, nomad], 17).issues).toEqual([
      "Two characters share the Alter Ego Steve Rogers.",
    ]);
  });
});

describe("helpers", () => {
  it("leaves out Grunts and stubs, which have no Threat", () => {
    const cap = char("cap", 3);
    expect(isPickable(char("agents", null), [])).toBe(false);
    expect(isPickable(char("new", null, { dataStatus: "stub" }), [])).toBe(false);
    expect(isPickable(cap, [cap])).toBe(true);
  });

  it("leaves out alternate forms, which come with their main form", () => {
    const wasp = char("wasp", 3, { name: "Wasp", expansion: "CP26" });
    const tiny = char("wasp-tiny", 3, {
      name: "Wasp (Tiny)",
      expansion: "CP26",
      superpowers: [{ name: "Change Size", type: "Active", text: "This character transforms into Wasp (Normal)." }],
    });
    expect(isPickable(wasp, [wasp, tiny])).toBe(true);
    expect(isPickable(tiny, [wasp, tiny])).toBe(false);
  });

  it("warns when a tactic's affiliation isn't on the Roster", () => {
    const wakanda = tactic("bast", { affiliation: "Wakanda" });
    const tchalla = char("tchalla", 3, { affiliation: ["Wakanda"] });
    expect(tacticNeedsMissing(wakanda, [])).toBe(true);
    expect(tacticNeedsMissing(wakanda, [tchalla])).toBe(false);
    expect(tacticNeedsMissing(tactic("x", { affiliation: "Unaffiliated" }), [])).toBe(false);
  });

  it("reads a saved list safely", () => {
    expect(parseList(null)).toEqual(emptyList());
    expect(parseList("not json")).toEqual(emptyList());
    expect(parseList('{"characters":["a",3],"format":"extended"}')).toMatchObject({
      characters: ["a"],
      format: "extended",
    });
  });
});

describe("leadership", () => {
  const lead = (name: string, text = "") => ({
    name,
    type: "Leadership" as const,
    text,
  });
  const cap = char("cap", 4, {
    alias: "Steve Rogers",
    affiliation: ["Avengers"],
    superpowers: [lead("A Day Unlike Any Other (Affiliation: Avengers)")],
  });
  const panther = char("panther", 4, {
    alias: "T'Challa",
    affiliation: ["Avengers", "Wakanda"],
    superpowers: [lead("King of Wakanda (Affiliation: Wakanda)")],
  });
  const thor = char("thor", 4, { alias: "Thor", affiliation: ["Avengers", "Asgard"] });
  const loki = char("loki", 5, { alias: "Loki", affiliation: ["Asgard"] });
  const dormammu = char("dormammu", 6, {
    alias: "Dormammu",
    affiliation: ["Dark Dimension"],
    superpowers: [
      lead(
        "Flames of the Faltine (Affiliation: Dark Dimension)",
        "If Dormammu is included in a Squad, that Squad is affiliated with Dark Dimension and must use this Leadership.",
      ),
    ],
  });

  it("reads the affiliation from the ability's name, in both styles", () => {
    expect(leadersOf(cap)).toMatchObject([
      { power: "A Day Unlike Any Other", affiliation: "Avengers", forces: false },
    ]);
    const shadowland = char("sd", 4, {
      superpowers: [lead("Shadow War (Criminal Syndicate)")],
    });
    expect(leadersOf(shadowland)[0].affiliation).toBe("Criminal Syndicate");
  });

  it("turns on the leader of the Squad Affiliation and leaves others off", () => {
    const r = checkSquad([cap, panther, thor], 20);
    expect(r.options).toHaveLength(1);
    expect(r.options[0].name).toBe("Avengers");
    expect(r.options[0].leaders.map((l) => l.character.index)).toEqual(["cap"]);
    expect(r.inactive.map((l) => l.affiliation)).toEqual(["Wakanda"]);
  });

  it("lists an affiliation with no leader in the squad", () => {
    const r = checkSquad([thor, loki], 20);
    expect(r.options).toMatchObject([{ name: "Asgard", leaders: [] }]);
  });

  it("lets a forcing leader set the Squad Affiliation", () => {
    const r = checkSquad([dormammu, cap, thor], 20);
    expect(r.options).toMatchObject([{ name: "Dark Dimension", forced: true }]);
    expect(r.inactive.map((l) => l.character.index)).toEqual(["cap"]);
  });
});

describe("Beer and Pretzel format", () => {
  // Five 3-Threat characters and 5 Team Tactics, with no Crisis Cards.
  const casual = (patch: Partial<RosterList> = {}): RosterList => ({
    ...emptyList(),
    format: "beer-and-pretzel",
    threat: 15,
    characters: range(5, (i) => `c${i}`),
    tactics: range(5, (i) => `t${i}`),
    ...patch,
  });

  it("passes with characters up to the Threat value, 5 tactics and no crises", () => {
    expect(rosterIssues(casual(), data)).toEqual([]);
    expect(rosterIssues(casual({ threat: 17 }), data)).toEqual([]);
  });

  it("asks for characters and 5 tactics, and never for crises", () => {
    expect(rosterIssues(casual({ characters: [], tactics: [] }), data)).toEqual([
      "Add some characters.",
      "Add 5 more Team Tactic cards.",
    ]);
  });

  it("flags going over the Threat value or over 5 tactics", () => {
    expect(
      rosterIssues(casual({ threat: 14, tactics: range(6, (i) => `t${i}`) }), data),
    ).toEqual([
      "Remove 1 Team Tactic cards.",
      "Threat 15 is over the Maximum Threat of 14.",
    ]);
  });

  it("allows rotated-out cards and any number of Restricted ones", () => {
    const tactics = ["old-card", "brace-for-impact", "fall-back", "patch-up", "t0"];
    expect(isLegalTactic(tactic("old", { standard: false }), "beer-and-pretzel")).toBe(true);
    expect(rosterIssues(casual({ tactics }), data)).toEqual([]);
  });

  it("is remembered, and resets a Threat value the next format doesn't offer", () => {
    expect(parseList(JSON.stringify(casual())).format).toBe("beer-and-pretzel");
    expect(withFormat(casual({ threat: 25 }), "standard").threat).toBe(17);
    expect(withFormat(casual({ threat: 18 }), "standard").threat).toBe(18);
  });
});
