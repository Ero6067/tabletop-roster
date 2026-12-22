import { describe, expect, it } from "vitest";
import { scKeywords, splitKeywords } from "../../shared/scKeywords";

// The words found, in order, ignoring the plain text around them.
const found = (text: string) =>
  splitKeywords(text).flatMap((p) => (typeof p === "string" ? [] : [`${p.word}=${p.keyword.term}`]));

describe("splitKeywords", () => {
  it("finds keywords and keeps the text around them", () => {
    expect(splitKeywords("gain PRECISION (2) this Round")).toEqual([
      "gain ",
      { word: "PRECISION", keyword: scKeywords.PRECISION },
      " (2) this Round",
    ]);
  });

  it("prefers the longest keyword", () => {
    expect(found("suffers NON-LETHAL DAMAGE (1)")).toEqual(["NON-LETHAL DAMAGE=NON-LETHAL DAMAGE (X)"]);
    expect(found("gains BUFF SPEED (1) while ON CREEP")).toEqual([
      "BUFF=BUFF [Characteristic] (X)",
      "ON CREEP=ON CREEP",
    ]);
  });

  it("maps other spellings to their keyword", () => {
    expect(found("any SUMMONED Unit, or PLACED, removes DEBUFFS")).toEqual([
      "SUMMONED=SUMMON (Unit Name)",
      "PLACED=PLACE (X)",
      "DEBUFFS=DEBUFF [Characteristic] (X)",
    ]);
  });

  it("ignores ordinary words and parts of longer words", () => {
    expect(found("Place it, then roll to Hit. INSTANTLY HITSCAN")).toEqual([]);
    expect(found("the HIDDEN Status")).toEqual(["HIDDEN=HIDDEN"]);
  });

  it("returns plain text unchanged", () => {
    expect(splitKeywords("No keywords here.")).toEqual(["No keywords here."]);
    expect(splitKeywords("")).toEqual([]);
  });
});
