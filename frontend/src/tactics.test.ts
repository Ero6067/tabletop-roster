// Tests for the Team Tactics search and filters (src/tactics.ts).
// They read like the roster tests: see roster.test.ts and docs/TESTING.md for how they work.
import { describe, it, expect } from "vitest";
import {
  filterTactics,
  sortName,
  tacticNeighbours,
  type TacticQuery,
} from "./tactics";
import realTactics from "../../backend/data/tactics.ts";
import type { TacticCard } from "../../shared/types";

const everything: TacticQuery = { q: "", collection: "all", format: "all" };

const names = (list: TacticCard[], query: Partial<TacticQuery>) =>
  filterTactics(list, { ...everything, ...query }).map((t) => t.name);

// A small, made-up set of cards: owned and not, Standard and Extended only.
const card = (name: string, extra: Partial<TacticCard> = {}): TacticCard => ({
  index: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  standard: true,
  owned: "no",
  ...extra,
});
const cards: TacticCard[] = [
  card("Patch Up", { owned: "yes" }),
  card("The Age of Ultron", { standard: false }),
  card("Mothership", {
    owned: "yes",
    affiliation: "Black Order",
    text: "Place the chosen character within Range 1.",
  }),
  card("Brace for Impact"),
  card("Escort to Safety", { standard: false, owned: "yes" }),
];

describe("sorting", () => {
  it("lists cards by name, ignoring a leading The", () => {
    expect(names(cards, {})).toEqual([
      "The Age of Ultron",
      "Brace for Impact",
      "Escort to Safety",
      "Mothership",
      "Patch Up",
    ]);
  });

  it("ignores a leading The or A when sorting", () => {
    expect(sortName("The Age of Ultron")).toBe("Age of Ultron");
    expect(sortName("A Better Tomorrow")).toBe("Better Tomorrow");
    expect(sortName("Avengers Assemble")).toBe("Avengers Assemble");
  });
});

describe("collection filter", () => {
  it("owned shows only owned cards", () => {
    expect(names(cards, { collection: "owned" })).toEqual([
      "Escort to Safety",
      "Mothership",
      "Patch Up",
    ]);
  });

  it("don't own yet shows only cards not owned", () => {
    expect(names(cards, { collection: "wanted" })).toEqual([
      "The Age of Ultron",
      "Brace for Impact",
    ]);
  });
});

describe("format filter", () => {
  it("Standard shows only cards legal in Standard", () => {
    expect(names(cards, { format: "standard" })).toEqual([
      "Brace for Impact",
      "Mothership",
      "Patch Up",
    ]);
  });

  it("Extended only shows the cards that rotated out of Standard", () => {
    expect(names(cards, { format: "extended" })).toEqual([
      "The Age of Ultron",
      "Escort to Safety",
    ]);
  });

  it("combines with the collection filter", () => {
    expect(names(cards, { format: "extended", collection: "owned" })).toEqual([
      "Escort to Safety",
    ]);
  });
});

describe("search", () => {
  it("matches part of a name, ignoring case", () => {
    expect(names(cards, { q: "ULTRON" })).toEqual(["The Age of Ultron"]);
  });

  it("matches the affiliation and the rules text", () => {
    expect(names(cards, { q: "black order" })).toEqual(["Mothership"]);
    expect(names(cards, { q: "range 1" })).toEqual(["Mothership"]);
  });

  it("matches the characters a card names", () => {
    const pentagram = card("Pentagram of Farallah", {
      characters: "Doctor Strange or Wong",
    });
    expect(names([...cards, pentagram], { q: "wong" })).toEqual([
      "Pentagram of Farallah",
    ]);
  });

  it("ignores spaces around the search", () => {
    expect(names(cards, { q: "  patch  " })).toEqual(["Patch Up"]);
  });
});

describe("card page neighbours", () => {
  it("finds the cards either side in name order", () => {
    const { card: found, prev, next } = tacticNeighbours(cards, "escort-to-safety");
    expect(found?.name).toBe("Escort to Safety");
    expect(prev?.name).toBe("Brace for Impact");
    expect(next?.name).toBe("Mothership");
  });

  it("has no previous card at the start or next card at the end", () => {
    expect(tacticNeighbours(cards, "the-age-of-ultron").prev).toBeNull();
    expect(tacticNeighbours(cards, "patch-up").next).toBeNull();
  });

  it("finds nothing for an unknown id", () => {
    expect(tacticNeighbours(cards, "nope")).toEqual({ prev: null, next: null });
  });
});

describe("the real card list", () => {
  it("has every card exactly once", () => {
    expect(names(realTactics, {})).toHaveLength(realTactics.length);
  });

  it("splits into Standard and Extended only with nothing left over", () => {
    const standard = names(realTactics, { format: "standard" }).length;
    const extended = names(realTactics, { format: "extended" }).length;
    expect(standard + extended).toBe(realTactics.length);
  });
});
