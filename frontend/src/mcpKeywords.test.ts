import { describe, expect, it } from "vitest";
import { mcpKeywords, splitMcpKeywords } from "../../shared/mcpKeywords";

// The words found, with the glossary term each one shows, ignoring the text around them.
const found = (text: string) =>
  splitMcpKeywords(text).flatMap((p) => (typeof p === "string" ? [] : [`${p.word}=${p.keyword.term}`]));

describe("splitMcpKeywords", () => {
  it("finds special conditions and keeps the text around them", () => {
    expect(splitMcpKeywords("the defender gains the Bleed special condition.")).toEqual([
      "the defender gains the ",
      { word: "Bleed", keyword: mcpKeywords.Bleed },
      " ",
      { word: "special condition", keyword: mcpKeywords["special condition"] },
      ".",
    ]);
  });

  it("maps other spellings to their term", () => {
    expect(found("If it was Pushed or Thrown, or KO's a character, it is Stunned")).toEqual([
      "Pushed=Push",
      "Thrown=Throw",
      "KO's=KO'd (Knocked Out)",
      "Stunned=Stun",
    ]);
    expect(found("Dazed or KO'd. It Advances Short.")).toEqual([
      "Dazed=Dazed",
      "KO'd=KO'd (Knocked Out)",
      "Advances=Advance",
    ]);
  });

  it("matches only the capitalised rules term", () => {
    expect(found("push it, place it, slow down")).toEqual([]);
    expect(found("Pushes and Pushing")).toEqual(["Pushes=Push"]);
  });

  it("skips the same words used for other things", () => {
    expect(found("Place 4 Unexhausted tokens. Place a token. Place this character")).toEqual([
      "Place=Place",
    ]);
    expect(found("its Shock Batons attack or Hex Shot attack")).toEqual([]);
    expect(found("make an additional Shield Throw attack, then Throw it Short")).toEqual([
      "Throw=Throw",
    ]);
    expect(found("the Shock special condition")).toEqual([
      "Shock=Shock",
      "special condition=Special condition",
    ]);
  });
});
