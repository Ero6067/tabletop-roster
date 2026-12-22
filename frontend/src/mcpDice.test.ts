import { describe, expect, it } from "vitest";
import { splitDice } from "../../shared/mcpDice";

describe("splitDice", () => {
  it("turns bracketed dice faces into icons and keeps the text around them", () => {
    expect(splitDice("[Wildcard] Bleed: for each [Crit] and [Hit] rolled.")).toEqual([
      { face: "Wildcard" },
      " Bleed: for each ",
      { face: "Crit" },
      " and ",
      { face: "Hit" },
      " rolled.",
    ]);
  });

  it("finds all five faces, side by side too", () => {
    expect(splitDice("[Block][Failure]")).toEqual([{ face: "Block" }, { face: "Failure" }]);
  });

  it("leaves other bracketed words and plain words as text", () => {
    expect(splitDice("gains [Poison]. A Crit or Wildcard result.")).toEqual([
      "gains [Poison]. A Crit or Wildcard result.",
    ]);
  });
});
