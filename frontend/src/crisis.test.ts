// Tests for the Crisis Cards search and filters (src/crisis.ts).
// They read like the roster tests: see roster.test.ts and docs/TESTING.md for how they work.
import { describe, it, expect } from "vitest";
import {
  crisisNeighbours,
  describeToken,
  filterCrisis,
  type CrisisQuery,
} from "./crisis";
import realCrisisCards from "../../backend/data/crisis.ts";
import type { CrisisCard } from "../../shared/types";
import { rulerEnd, sameTokens, type CrisisMap } from "../../shared/crisisMap";

const everything: CrisisQuery = { q: "", collection: "all", type: "all" };

const names = (list: CrisisCard[], query: Partial<CrisisQuery>) =>
  filterCrisis(list, { ...everything, ...query }).map((c) => c.name);

// A small, made-up set of cards: Extract and Secure, owned and not, one with no details yet.
const card = (name: string, extra: Partial<CrisisCard> = {}): CrisisCard => ({
  index: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  standard: true,
  owned: "no",
  ...extra,
});
const cards: CrisisCard[] = [
  card("Struggle for the Cube Continues", {
    type: "Extract",
    threat: 17,
    owned: "yes",
    setup: "Place 5 Cosmic Cube Fragment tokens (Asset) as shown on Map F.",
    pack: "CA09",
  }),
  card("The Montesi Formula Found", { type: "Extract", threat: 18 }),
  card("Riots Spark Over Extremis 3.0", {
    type: "Secure",
    threat: 17,
    rules: "Interact (Extremis Console): Remove 1 damage.",
  }),
  card("Deadline to Destruction"),
];

describe("sorting", () => {
  it("lists cards by name, ignoring a leading The", () => {
    expect(names(cards, {})).toEqual([
      "Deadline to Destruction",
      "The Montesi Formula Found",
      "Riots Spark Over Extremis 3.0",
      "Struggle for the Cube Continues",
    ]);
  });
});

describe("type filter", () => {
  it("Extract shows only Extract cards", () => {
    expect(names(cards, { type: "extract" })).toEqual([
      "The Montesi Formula Found",
      "Struggle for the Cube Continues",
    ]);
  });

  it("Secure shows only Secure cards", () => {
    expect(names(cards, { type: "secure" })).toEqual([
      "Riots Spark Over Extremis 3.0",
    ]);
  });

  it("combines with the collection filter", () => {
    expect(names(cards, { type: "extract", collection: "owned" })).toEqual([
      "Struggle for the Cube Continues",
    ]);
  });
});

describe("collection filter", () => {
  it("don't own yet shows only cards not owned", () => {
    expect(names(cards, { collection: "wanted" })).toHaveLength(3);
  });
});

describe("search", () => {
  it("matches part of a name, ignoring case", () => {
    expect(names(cards, { q: "montesi" })).toEqual([
      "The Montesi Formula Found",
    ]);
  });

  it("matches the setup, rules and pack", () => {
    expect(names(cards, { q: "cube fragment" })).toEqual([
      "Struggle for the Cube Continues",
    ]);
    expect(names(cards, { q: "extremis console" })).toEqual([
      "Riots Spark Over Extremis 3.0",
    ]);
    expect(names(cards, { q: "ca09" })).toEqual([
      "Struggle for the Cube Continues",
    ]);
  });

  it("matches the type", () => {
    expect(names(cards, { q: "secure" })).toEqual([
      "Riots Spark Over Extremis 3.0",
    ]);
  });
});

describe("card page neighbours", () => {
  it("finds the cards either side in name order", () => {
    const {
      card: c,
      prev,
      next,
    } = crisisNeighbours(cards, "the-montesi-formula-found");
    expect(c?.name).toBe("The Montesi Formula Found");
    expect(prev?.name).toBe("Deadline to Destruction");
    expect(next?.name).toBe("Riots Spark Over Extremis 3.0");
  });

  it("finds nothing for an unknown id", () => {
    expect(crisisNeighbours(cards, "no-such-card").card).toBeUndefined();
  });
});

describe("the real card list", () => {
  it("has every card exactly once", () => {
    const ids = realCrisisCards.map((c) => c.index);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("splits into Extract, Secure and not yet known with nothing left over", () => {
    const count = (type: CrisisQuery["type"]) =>
      filterCrisis(realCrisisCards, { ...everything, type }).length;
    const unknown = realCrisisCards.filter((c) => !c.type).length;
    expect(count("extract") + count("secure") + unknown).toBe(count("all"));
  });

  it("gives every card with details a type and a Threat", () => {
    for (const c of realCrisisCards.filter((x) => x.setup)) {
      expect(c.type, c.name).toBeDefined();
      expect(c.threat, c.name).toBeDefined();
    }
  });
});

describe("format", () => {
  const withExtended = [
    ...cards,
    card("Panic Grips City as Evacuation Efforts Continue!", {
      standard: false,
      type: "Extract",
    }),
  ];

  it("finds Extended-only cards by searching for Extended", () => {
    expect(names(withExtended, { q: "extended" })).toEqual([
      "Panic Grips City as Evacuation Efforts Continue!",
    ]);
  });

  it("finds Standard cards by searching for Standard", () => {
    expect(names(withExtended, { q: "standard" })).toHaveLength(cards.length);
  });
});

describe("describeToken", () => {
  // A small map in the shape of AMG's map cards: one token measured from two edges, one only from
  // the top (so it's on the centre line across), one unmeasured opposite the first, and one the
  // card measures from the left edge only.
  const map: CrisisMap = {
    letter: "Z",
    tokens: [
      { x: 18, y: 10 },
      { x: 10, y: 14 },
      { x: 30, y: 18 },
      { x: 6, y: 18 },
      { x: 26, y: 22 },
    ],
    rulers: [
      { token: 0, from: "top", ranges: [5] },
      { token: 2, from: "top", ranges: [5, 4] },
      { token: 2, from: "right", ranges: [3] },
      { token: 4, from: "left", ranges: [5, 4, 4] },
    ],
  };

  it("repeats the card's rulers", () => {
    expect(describeToken(map, 2)).toBe(
      "Range 5 + 4 from the top edge, Range 3 from the right edge",
    );
  });

  it("says when an unmeasured axis is the centre line", () => {
    expect(describeToken(map, 0)).toBe(
      "Range 5 from the top edge, on the centre line",
    );
  });

  it("gives an unmeasured axis from the picture, and says so", () => {
    expect(describeToken(map, 4)).toBe(
      "Range 5 + 4 + 4 from the left edge, Range 11 from the top edge (not measured on the card)",
    );
  });

  it("places an unmeasured token opposite a measured one", () => {
    expect(describeToken(map, 3)).toBe("Opposite token 3, through the centre");
    expect(describeToken(map, 1)).toBe("Opposite token 5, through the centre");
  });
});

describe("rulerEnd", () => {
  it("measures from the near edges up, and from the far edges back", () => {
    expect(rulerEnd({ token: 0, from: "top", ranges: [5, 4] })).toBe(18);
    expect(rulerEnd({ token: 0, from: "left", ranges: [3] })).toBe(6);
    expect(rulerEnd({ token: 0, from: "right", ranges: [3] })).toBe(30);
    expect(rulerEnd({ token: 0, from: "bottom", ranges: [2, 5] })).toBe(22);
  });
});

describe("printed maps", () => {
  it("calls an unmeasured token in the middle the centre of the battlefield", () => {
    const line: CrisisMap = {
      tokens: [{ x: 8, y: 18 }, { x: 18, y: 18 }, { x: 28, y: 18 }],
      rulers: [
        { token: 0, from: "left", ranges: [4] },
        { token: 2, from: "right", ranges: [4] },
      ],
    };
    expect(describeToken(line, 1)).toBe("In the centre of the battlefield");
  });

  it("notes the lettered map card a printed map matches", () => {
    const crisis = (id: string) => realCrisisCards.find((c) => c.index === id)!;
    expect(crisis("scientific-samples-found-in-discovered-universe").layout?.sameAs).toBe("D");
    expect(crisis("terrigen-canisters-fuel-doomsday-device").layout?.sameAs).toBe("F");
    expect(crisis("jailbreak-leads-to-mass-mutant-escape").layout?.sameAs).toBeUndefined();
  });

  it("matches maps by where their tokens are, in any order", () => {
    const a: CrisisMap = { tokens: [{ x: 6, y: 18 }, { x: 30, y: 18 }], rulers: [] };
    const b: CrisisMap = { tokens: [{ x: 30, y: 18 }, { x: 6, y: 18 }], rulers: [] };
    const c: CrisisMap = { tokens: [{ x: 6, y: 18 }], rulers: [] };
    expect(sameTokens(a, b)).toBe(true);
    expect(sameTokens(a, c)).toBe(false);
  });
});
