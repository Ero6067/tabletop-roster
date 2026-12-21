// The shape of a character entry, shared by the backend data, the API and the frontend.
// Only type declarations live here, so the file disappears when the code runs.

import type { CrisisMap } from "./crisisMap.ts";

export type YesNo = "yes" | "no";

/** Move distance: Short, Medium or Long. */
export type Speed = "S" | "M" | "L";

export type AttackType = "Physical" | "Energy" | "Mystic";

export type SuperpowerType = "Active" | "Reactive" | "Passive" | "Leadership";

export type BaseSize = "35mm" | "40mm" | "50mm" | "65mm" | "TBD";

/** A distance number, or a beam (B4) or area (A2) template code. */
export type Range = number | `${"A" | "B"}${number}`;

// Stats and defences are null only on stubs, whose stat card isn't published yet.
export interface Statistics {
  /** Stamina. */
  health: number | null;
  speed: Speed | null;
  /** Size. */
  height: number | null;
  /** Threat. Grunts have none. */
  points: number | null;
}

export interface Defence {
  physical: number | null;
  energy: number | null;
  mystic: number | null;
}

/** An extra effect an attack gets for spending dice results. Costs are '' when not used. */
export interface AttackSpecial {
  wildcardcost: string;
  skullcost: string;
  critcost: string;
  keyword: string;
  text: string;
}

export interface Attack {
  name: string;
  type: AttackType;
  range: Range;
  /** Strength: dice rolled. */
  damage: number;
  /** Power cost. */
  cost: number;
  desc: string[];
  special?: AttackSpecial[];
}

export interface Superpower {
  name: string;
  type: SuperpowerType;
  /** Active and Reactive powers only. 'X' means the player picks how much to spend. */
  cost?: number | "X";
  text?: string;
}

/** The injured side of the stat card. Holds only what differs from the healthy side. */
export interface InjuredSide {
  statistics?: Partial<Statistics>;
  defence?: Partial<Defence>;
  attacks?: Attack[];
  superpowers?: Superpower[];
}

/** How to frame one figure in a shared pack photo (percentages of the photo, and a zoom factor). */
export interface ImageFocus {
  x: number;
  y: number;
  /** Below 1 shrinks the photo inside its frame: fine for a transparent photo, otherwise give `fill`. */
  zoom: number;
  /** The photo's own plain background colour (e.g. "#000"), shown around a photo shrunk below zoom 1. */
  fill?: string;
  /**
   * For a wide (or tall) photo, which part of it fills the square frame before x / y / zoom
   * apply: 0 = the left (top) edge, 50 = the middle (the default), 100 = the right (bottom) edge.
   * Lets a figure near the side of a wide photo be framed without cutting it off.
   */
  pan?: number;
}

/**
 * A card that comes with a character but isn't its stat card, like Apocalypse's Horsemen Cards.
 * It holds rules text, superpowers the card gives, or both.
 */
export interface ExtraCard {
  name: string;
  /** What kind of card it is, as printed under its name, like "Horsemen Card". */
  kind: string;
  /** Ids of the characters this card can be assigned to, when only some can take it. */
  eligible?: string[];
  /** Rules paragraphs, in the order printed. */
  rules?: string[];
  /** Superpowers the card gives to the character it's assigned to. */
  superpowers?: Superpower[];
}

export interface Character {
  /** Unique id used in URLs, like "captain-america". */
  index: string;
  name: string;
  /** Secret identity, or '' when there isn't one. */
  alias: string;
  statistics: Statistics;
  defence: Defence;
  affiliation: string[];
  attacks: Attack[];
  superpowers: Superpower[];
  injured?: InjuredSide;
  /** Cards that come with this character besides its stat card, like Apocalypse's Horsemen Cards. */
  extraCards?: ExtraCard[];
  baseType: BaseSize;
  /** A path under frontend/public, or a full https:// URL. */
  image: string;
  imageFocus?: ImageFocus;
  painted: YesNo;
  owned: YesNo;
  /** Pack code, like "CP01". */
  expansion: string;
  /** 'stub' marks a character still waiting for its stat card. */
  dataStatus?: "stub";
}

/** When a Team Tactic card is played. */
export type TacticTiming = "Active" | "Reactive";

/** A Team Tactic card. Rules details are optional until they're entered. */
export interface TacticCard {
  /** Unique id, also used in URLs. */
  index: string;
  name: string;
  /** Legal in the Standard format. Cards that rotated out are still legal in Extended. */
  standard: boolean;
  owned: YesNo;
  /** The affiliation printed at the top of the card, e.g. "Black Order" or "Unaffiliated". */
  affiliation?: string;
  /** Characters the card names, e.g. "Doctor Strange or Wong". Character cards have no affiliation. */
  characters?: string;
  timing?: TacticTiming;
  /** What the card does: when it can be played and its effect. Icons are written as words (power, Range, damage). */
  text?: string;
  /** Pack code the card comes in, e.g. CP23. */
  pack?: string;
  /** Where the details come from: an AMG document such as "August 2026", or "Cerebro" (the fan builder's card list, which has no text), or "Cerebro card image" (text read from its card image). */
  source?: string;
}

/** Extract crises score for objective tokens characters hold; Secure crises score for tokens characters stand near. */
export type CrisisType = "Extract" | "Secure";

export interface CrisisCard {
  /** Unique id, also used in URLs. */
  index: string;
  name: string;
  /** Legal in the Standard format. Every Crisis Card is legal in Extended. */
  standard: boolean;
  owned: YesNo;
  type?: CrisisType;
  /** The Threat value printed on the card: the squad size the crisis is played at. */
  threat?: number;
  /** Where the objective tokens go and what kind they are. Icons are written as words (power, Range, damage). */
  setup?: string;
  /** How players score Victory Points. */
  scoring?: string;
  /** The card's other rules. Separate rules are joined with " • ". */
  rules?: string;
  /** The separate map card the setup uses, e.g. "C" for Map C. Newer cards print their map on the card itself. */
  map?: string;
  /** Where that map card puts the tokens, once it's been measured (see backend/data/crisisMaps.ts). */
  layout?: CrisisMap;
  /** Pack code the card comes in, e.g. CA09. */
  pack?: string;
  /** Where the details come from, e.g. "Crisis Cards 2022" (an AMG print-and-play document). */
  source?: string;
}
