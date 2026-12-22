// Marvel: Crisis Protocol rules terms, for the tooltips on card text: the special conditions,
// Dazed and KO'd, and the ways characters move.
//
// Source: Atomic Mass Games' official rulebook, CP143en_RevisedCoreSet_Rulebook_08_2026.pdf
// (August 2026), from AMG's Rules page (https://www.atomicmassgames.com/mcp-rules/):
// https://cdn.svc.asmodee.net/production-amgcom/uploads/2026/08/CP143en_RevisedCoreSet_Rulebook_08_2026.pdf
// The special conditions are in Appendix B (p. 20). AMG's FAQ of 12 November 2026 doesn't change
// any of these rules. Each definition is a short summary in our own words, not the rulebook's
// text; the page points to the full rule.
//
// Crisis Protocol writes rules terms in Title Case, like ordinary capitalised words, so only this
// fixed list matches, case-sensitively: "Push" is a rules term, "push" isn't.

import { keywordSplitter, type Keyword } from "./keywords.ts";

const book = (page: string) => `Rulebook p. ${page}`;
const condition = (term: string, text: string): Keyword => ({
  term,
  text: `A special condition. ${text}`,
  source: book("20"),
});

// The special conditions, Dazed and KO'd, and movement.
const rulesTerms: Record<string, Keyword> = {
  Bleed: condition(
    "Bleed",
    "The character suffers 1 damage at the end of each of its Activations.",
  ),
  Hex: condition(
    "Hex",
    "The character doesn't roll extra dice for its Critical results on attack, defense or dodge rolls.",
  ),
  Incinerate: condition(
    "Incinerate",
    "The character rolls 1 fewer die on defense rolls.",
  ),
  Judgment: condition(
    "Judgment",
    "The character doesn't gain Power from damage dealt by enemy attacks.",
  ),
  Poison: condition(
    "Poison",
    "The character loses 1 Power during the Power Phase.",
  ),
  Root: condition(
    "Root",
    "The character must spend 1 Power before using an Active or Reactive superpower.",
  ),
  Shock: condition("Shock", "The character rolls 1 fewer die on attack rolls."),
  Slow: condition(
    "Slow",
    "The character can only use the Short Movement Tool when it Advances.",
  ),
  Stagger: condition(
    "Stagger",
    "When the character activates, its first action must be a Shake that removes Stagger.",
  ),
  Stun: condition(
    "Stun",
    "Whenever an effect would give the character more than 1 Power, it gains only 1.",
  ),
  Shake: {
    term: "Shake",
    text: "An action that removes one special condition from the character.",
    source: book("12"),
  },
  Dazed: {
    term: "Dazed",
    text: "A Healthy character out of Stamina. It can't move, be moved, be targeted, attack or score, and doesn't activate. In the Cleanup Phase it clears its damage and conditions and flips to its Injured side.",
    source: book("16"),
  },
  "KO'd": {
    term: "KO'd (Knocked Out)",
    text: "An Injured character out of Stamina. All its effects end and it's removed from the battlefield.",
    source: book("16"),
  },
  Advance: {
    term: "Advance",
    text: "A normal move: set the Movement Tool against the base, bent at its pivot if needed, and move the character anywhere along it. The tool can cross terrain no bigger than the character.",
    source: book("13"),
  },
  Climb: {
    term: "Climb",
    text: "Advance Short, counting as Size 5, so the character can get onto or over most terrain.",
    source: book("13"),
  },
  Throw: {
    term: "Throw",
    text: "Move it in a straight line along the Movement Tool. If it hits a character or terrain it stops and suffers 1 damage; terrain smaller than it is destroyed, and a character it hits must make a Dodge roll.",
    source: book("14, 18"),
  },
  Push: {
    term: "Push",
    text: "Like a Throw, in a straight line along the Movement Tool, but with no collisions: it just stops at whatever it meets.",
    source: book("14"),
  },
  Place: {
    term: "Place",
    text: "Pick it up and set it anywhere within the Range, measured from itself unless the effect says otherwise. It doesn't travel a path, so nothing in the way blocks it.",
    source: book("14"),
  },
};

// Keyword superpowers: common Passive powers that a Stat Card names without their rules, which are
// in the rulebook's Appendix E (p. 21). AMG's FAQ of 12 November 2026 only records when Peerless,
// Reserve and Stealth were added.
const keywordPower = (term: string, text: string, page = "21"): Keyword => ({
  term,
  text: `A keyword superpower. ${text}`,
  source: book(page),
});

export const mcpKeywordPowers: Record<string, Keyword> = {
  Flight: keywordPower(
    "Flight",
    "When it Advances, it counts as Size 5 for placing the Movement Tool, so it can move over most terrain.",
  ),
  "Wall Crawler": keywordPower(
    "Wall Crawler",
    "When it Advances, it counts as Size 5 for placing the Movement Tool, so it can move over most terrain.",
    "13, 21",
  ),
  Stealth: keywordPower("Stealth", "Attacks can only target it from within Range 3."),
  Immunity: keywordPower(
    "Immunity [Special condition]",
    "It can't suffer the special conditions listed. Gaining Immunity to one it already has removes it.",
    "17, 21",
  ),
  "Healing Factor": keywordPower(
    "Healing Factor [X]",
    "At the end of each of its Activations, it may remove X damage from itself.",
  ),
  Peerless: keywordPower("Peerless", "It can't be in the same Squad as another Peerless character."),
  "Gem Bearer": keywordPower(
    "Gem Bearer [Infinity Gem]",
    "Lists the Infinity Gems it may carry. It can hold only one at a time.",
    "20, 21",
  ),
  Grunts: keywordPower(
    "Grunts [X]",
    "It can't be put in a Roster or Squad. One is deployed alongside its Parent character.",
  ),
  Reserve: keywordPower(
    "Reserve",
    "It can't be put in a Roster, isn't deployed at the start of the game, and only comes into play through an effect that names it.",
  ),
};

/** Every Crisis Protocol term with a tooltip. */
export const mcpKeywords: Record<string, Keyword> = { ...rulesTerms, ...mcpKeywordPowers };

const variants: Record<string, string> = {
  Advanced: "Advance",
  Advances: "Advance",
  Advancing: "Advance",
  Climbs: "Climb",
  "KO's": "KO'd",
  "Knocked Out": "KO'd",
  Placed: "Place",
  Places: "Place",
  Pushed: "Push",
  Pushes: "Push",
  Staggered: "Stagger",
  Stunned: "Stun",
  Thrown: "Throw",
  Throws: "Throw",
};

// The same words as other things: placing tokens on a Crisis Card ("Place 4 Unexhausted tokens",
// "Place a token"), attacks named after a condition ("Shock Batons", "Hex Shot"), and the last word
// of an attack's name ("its Shield Throw attack"). A word before "superpower" still matches, as in
// "the Stealth superpower".
const notBefore: Record<string, string> = {
  Place: " (?:\\d|an? (?:token|unused))",
  Shock: " (?:Batons|and Awe)",
  Hex: " Shot",
};

/** Splits Crisis Protocol card text into plain strings and the rules terms found in it. */
export const splitMcpKeywords = keywordSplitter({
  entries: mcpKeywords,
  variants,
  notBefore,
  notBeforeAny: " attack\\b",
});

/**
 * Splits a superpower's name, like "Flight, Immunity [Bleed, Poison]", into its keyword
 * superpowers. Only those match, so a power named "Shield Throw" isn't taken for a Throw.
 */
export const splitMcpPowerName = keywordSplitter({
  entries: mcpKeywordPowers,
  // Two cards' data spell these as they aren't in the rulebook.
  variants: { Wallcrawler: "Wall Crawler", Immune: "Immunity" },
});
