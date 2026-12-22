// StarCraft: The Miniatures Game keywords, for the hover tooltips on rules text.
//
// Source: Archon Studio's official rulebook, StarCraft-TMG_EN.pdf (version of 9 June 2026), Part 11
// "Keyword Glossary and Definitions", printed pages 82–91:
// https://starcraft-tmg.com/files/downloads/StarCraft-TMG_EN.pdf
// Each definition is a short summary in our own words, not the rulebook's text; the page points to
// the full rule. INFESTATION isn't in the rulebook: it comes from Stukov's Unit Card.

export interface ScKeyword {
  /** The keyword as the rulebook writes it, like "PRECISION (X)". */
  term: string;
  /** A one- or two-sentence summary of what it does. */
  text: string;
  /** Where the full rule is: a rulebook page, or the card that defines it. */
  source: string;
}

const book = (page: string) => `Rulebook p. ${page}`;

/** Keyed by the words as they appear in card text, in capitals. */
export const scKeywords: Record<string, ScKeyword> = {
  "ACCESS POINT": {
    term: "ACCESS POINT",
    text: "Part of a terrain piece that joins two elevation levels. Models moving through it can change elevation.",
    source: book("82"),
  },
  "ANTI-EVADE": {
    term: "ANTI-EVADE (X)",
    text: "The target gets a −X Modifier to its Evade Roll against this weapon.",
    source: book("82"),
  },
  BUFF: {
    term: "BUFF [Characteristic] (X)",
    text: "Improves the characteristic by X until the End of the Round: target numbers like Hit or Armour get X lower, values like Speed or RoA get X higher.",
    source: book("82"),
  },
  BULKY: {
    term: "BULKY",
    text: "This weapon can't make a Ranged Attack while its Unit is Engaged.",
    source: book("82"),
  },
  BURROWED: {
    term: "BURROWED",
    text: "A Status. The Unit is also HIDDEN, counts as Size 0, can't Control or Contest Mission Markers, and may Evade every attack. Any action except Hold ends it.",
    source: book("82–83"),
  },
  "BURST FIRE": {
    term: "BURST FIRE Y\" (X)",
    text: "Against a target Within Y\" of the attacking model, this weapon gets +X RoA.",
    source: book("83"),
  },
  "CONCENTRATED FIRE": {
    term: "CONCENTRATED FIRE (X)",
    text: "One attack can remove at most X models. Any Damage left over is discarded.",
    source: book("83"),
  },
  "CRITICAL HIT": {
    term: "CRITICAL HIT (X)",
    text: "Move X dice from the Armour Pool straight to the Damage Pool, skipping Armour.",
    source: book("83"),
  },
  DEBUFF: {
    term: "DEBUFF [Characteristic] (X)",
    text: "Worsens the characteristic by X until the End of the Round: target numbers get X higher, values get X lower (minimum 0).",
    source: book("83"),
  },
  DISPLACEMENT: {
    term: "DISPLACEMENT",
    text: "A Leading Model may end its move on top of this Token or Unit, which is then pushed into base contact with it (or as close as it can get).",
    source: book("83–84"),
  },
  DODGE: {
    term: "DODGE (X)",
    text: "Surge and CRITICAL HIT move X fewer dice from the Armour Pool to the Damage Pool against this Unit.",
    source: book("84"),
  },
  "GROUND LEVEL": {
    term: "GROUND LEVEL",
    text: "Standing on the playmat. Can't Engage models on HIGH GROUND, and reaches MID GROUND only through a shared ACCESS POINT.",
    source: book("85"),
  },
  HEAL: {
    term: "HEAL (X)",
    text: "Removes X Damage from the Unit. It can't bring back Destroyed models.",
    source: book("86"),
  },
  HIDDEN: {
    term: "HIDDEN",
    text: "A Status. Only models Within 4\" can target it with Ranged Attacks or Line of Sight abilities. Immune to IMPACT, and may Evade every attack.",
    source: book("86"),
  },
  HITS: {
    term: "HITS X (Y)",
    text: "The Unit takes X automatic hits, straight into the Armour Pool, each with Damage Y. They don't cause Surge.",
    source: book("86"),
  },
  IMPACT: {
    term: "IMPACT (X) Y",
    text: "After a successful Charge, each model in the Fighting or Supporting Rank rolls X dice. Each Y+ is a hit (Damage 1, no Surge) on the charged Unit.",
    source: book("86"),
  },
  "IMPASSABLE TERRAIN": {
    term: "IMPASSABLE TERRAIN",
    text: "Terrain with no ACCESS POINT. Models can't move through, onto or across it.",
    source: book("86"),
  },
  "INDIRECT FIRE": {
    term: "INDIRECT FIRE",
    text: "May target Units out of Line of Sight, as long as they're in Range. A target out of sight may make an Evade Roll.",
    source: book("86"),
  },
  INFESTATION: {
    term: "INFESTATION",
    text: "A Status that Stukov and the Infested put on Enemy Units. It counts as a DEBUFF, and other Infested abilities punish Units that have it.",
    source: "Stukov's Unit Card (not in the rulebook)",
  },
  INSTANT: {
    term: "INSTANT",
    text: "Enemies can't use Reaction abilities against attacks with this weapon.",
    source: book("86"),
  },
  "LOCKED IN": {
    term: "LOCKED IN (X)",
    text: "+X RoA against a Unit with the Stationary Status.",
    source: book("87"),
  },
  "LONG RANGE": {
    term: "LONG RANGE (X)",
    text: "The weapon's Range reaches X\". Models firing beyond their normal Range get −1 to Hit.",
    source: book("87"),
  },
  MORPH: {
    term: "MORPH (Unit Name) X",
    text: "Needs enough Available Supply. Set the named model next to the Unit and remove X of its models. The new Unit can't activate this Round.",
    source: book("88"),
  },
  "NON-LETHAL DAMAGE": {
    term: "NON-LETHAL DAMAGE (X)",
    text: "Adds X to the Unit's Damage Marker without removing any models. Later normal Damage counts it towards removing them.",
    source: book("88"),
  },
  "ON CREEP": {
    term: "ON CREEP",
    text: "A Ground Zerg Unit Within 6\" of a Creep Tumor or any Source of Creep. Some abilities only work while ON CREEP.",
    source: book("88"),
  },
  PIERCE: {
    term: "PIERCE [Tag] X",
    text: "Against a Unit with that Combat Tag, this weapon's Damage becomes X.",
    source: book("88"),
  },
  PINPOINT: {
    term: "PINPOINT",
    text: "Can make Ranged Attacks against Engaged Enemy Units.",
    source: book("88"),
  },
  PLACE: {
    term: "PLACE (X)",
    text: "Pick the Unit up and set it Wholly Within X\", ignoring its path and elevation. It can't end in Engagement Range, except in the Assault Phase.",
    source: book("88"),
  },
  PRECISION: {
    term: "PRECISION (X)",
    text: "After rolling to Hit, up to X failed dice count as hits, Surge included.",
    source: book("88"),
  },
  REPEATABLE: {
    term: "REPEATABLE",
    text: "Can be used more than once per Round and per Activation, as long as its costs are paid each time.",
    source: book("88"),
  },
  RESPAWN: {
    term: "RESPAWN (X)",
    text: "Brings back up to X Destroyed models next to the Unit, without raising its Supply Value.",
    source: book("89"),
  },
  SIDEARM: {
    term: "SIDEARM",
    text: "Can fire as well as the model's other weapon, as its own Batch, and can pick a different target.",
    source: book("89"),
  },
  "SIEGE MODE": {
    term: "SIEGE MODE",
    text: "A Status. The Unit can't Move, Disengage, Run, Charge or Close Ranks, and uses only its Siege Mode weapons.",
    source: book("89"),
  },
  SPECIALIST: {
    term: "SPECIALIST",
    text: "Only one model in the Unit can take this weapon.",
    source: book("89"),
  },
  "STAY IN PLAY": {
    term: "STAY IN PLAY",
    text: "Isn't cleared in Cleanup & Refresh. It lasts until something removes it.",
    source: book("90"),
  },
  SUMMON: {
    term: "SUMMON (Unit Name)",
    text: "Sets the named Unit next to its parent, if there's enough Available Supply. From the next Phase it activates straight after its parent.",
    source: book("90"),
  },
  TOUGH: {
    term: "TOUGH (X)",
    text: "In an Armour Roll, up to X failed results count as successes.",
    source: book("90–91"),
  },
};

/** Other ways card text writes a keyword, mapped to its glossary key. */
const variants: Record<string, string> = {
  "ACCESS POINTS": "ACCESS POINT",
  DEBUFFS: "DEBUFF",
  "NON-LETHAL": "NON-LETHAL DAMAGE",
  PLACED: "PLACE",
  SUMMONED: "SUMMON",
};

const allWords = [...Object.keys(scKeywords), ...Object.keys(variants)]
  // Longest first, so "NON-LETHAL DAMAGE" wins over "NON-LETHAL".
  .sort((a, b) => b.length - a.length)
  .map((w) => w.replace(/[-]/g, "\\-"));

// Capitals only and whole words, so "Place" or "hits" in ordinary text never match.
const pattern = new RegExp(`(?<![A-Za-z-])(${allWords.join("|")})(?![A-Za-z-])`, "g");

export type KeywordPart = string | { word: string; keyword: ScKeyword };

/** Splits rules text into plain strings and the keywords found in it. */
export const splitKeywords = (text: string): KeywordPart[] => {
  const parts: KeywordPart[] = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const word = m[0];
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ word, keyword: scKeywords[variants[word] ?? word] });
    last = m.index + word.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};
