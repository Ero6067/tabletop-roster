// The shape of a Crisis Card's map: where its objective tokens go on the 36″ × 36″ battlefield.
// The maps are measured the way AMG's map cards show them: orange range rulers laid from a
// battlefield edge to a token. One Range on those rulers is 2″, so Range 5 + 4 from the top edge
// puts a token 18″ down, on the centre line.

/** The battlefield is square, 36″ a side. */
export const BATTLEFIELD = 36;
/** How many inches one Range step on a map card's ruler covers. */
export const RANGE_INCHES = 2;
/** The coloured strip along each player's edge on a map card is Range 3 deep. */
export const EDGE_DEPTH = 3 * RANGE_INCHES;

export type MapEdge = "top" | "bottom" | "left" | "right";

/** An objective token, in inches from the battlefield's top-left corner. */
export interface MapToken {
  x: number;
  y: number;
  /** Anything printed beside the token that the card's rules use, e.g. the die results on Lockdown's. */
  note?: string;
}

/** One of the map card's range rulers: laid from an edge straight to a token, in pieces. */
export interface MapRuler {
  /** Which token it measures to, as its place in the map's token list. */
  token: number;
  from: MapEdge;
  /** The ruler pieces from the edge inwards, e.g. [5, 4] for Range 5 then Range 4. */
  ranges: number[];
  /** Where the card draws the ruler across its length, in inches, when it isn't laid through the
   * token, e.g. 18 for a ruler along the centre line that measures how far in a row of tokens sits. */
  at?: number;
}

export interface CrisisMap {
  /** The map card's letter, e.g. "D". A map printed on the Crisis Card itself has none. */
  letter?: string;
  /** For a printed map: the lettered map card with exactly the same tokens, if there is one. */
  sameAs?: string;
  /** In reading order: top to bottom, then left to right. */
  tokens: MapToken[];
  rulers: MapRuler[];
}

/** Whether two maps put their tokens in exactly the same places. */
export const sameTokens = (a: CrisisMap, b: CrisisMap): boolean =>
  a.tokens.length === b.tokens.length &&
  a.tokens.every((t) => b.tokens.some((o) => o.x === t.x && o.y === t.y));

/** How far a ruler reaches from its edge, in inches. */
export const rulerLength = (r: MapRuler): number =>
  r.ranges.reduce((sum, n) => sum + n, 0) * RANGE_INCHES;

/** Where a ruler puts its token on the axis it measures: x for left / right, y for top / bottom. */
export const rulerEnd = (r: MapRuler): number =>
  r.from === "top" || r.from === "left"
    ? rulerLength(r)
    : BATTLEFIELD - rulerLength(r);
