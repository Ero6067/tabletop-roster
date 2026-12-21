// Search and filter logic for the Crisis Cards page, kept apart from the screen so it can be tested.
import type { CrisisCard } from "../../shared/types";
import {
  BATTLEFIELD,
  RANGE_INCHES,
  type CrisisMap,
  type MapRuler,
} from "../../shared/crisisMap";
import { isYes } from "./utils";
import { sortName } from "./tactics";

export type CrisisCollectionKey = "all" | "owned" | "wanted";
export type CrisisTypeKey = "all" | "extract" | "secure";

export const CRISIS_COLLECTIONS: Record<
  CrisisCollectionKey,
  { label: string; test: (c: CrisisCard) => boolean }
> = {
  all: { label: "Everything", test: () => true },
  owned: { label: "Owned", test: (c) => isYes(c.owned) },
  wanted: { label: "Don't own yet", test: (c) => !isYes(c.owned) },
};

export const CRISIS_TYPES: Record<
  CrisisTypeKey,
  { label: string; test: (c: CrisisCard) => boolean }
> = {
  all: { label: "Extract & Secure", test: () => true },
  extract: { label: "Extract", test: (c) => c.type === "Extract" },
  secure: { label: "Secure", test: (c) => c.type === "Secure" },
};

export interface CrisisQuery {
  q: string;
  collection: CrisisCollectionKey;
  type: CrisisTypeKey;
}

/** The cards that match the search and filters, in name order (ignoring a leading "The" or "A"). */
export const filterCrisis = (
  cards: CrisisCard[],
  { q, collection, type }: CrisisQuery,
): CrisisCard[] => {
  const needle = q.trim().toLowerCase();
  return cards
    .filter(CRISIS_COLLECTIONS[collection].test)
    .filter(CRISIS_TYPES[type].test)
    .filter((c) => {
      if (!needle) return true;
      return [
        c.name,
        c.type ?? "",
        c.setup ?? "",
        c.scoring ?? "",
        c.rules ?? "",
        c.pack ?? "",
        c.standard ? "Standard" : "Extended only",
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    })
    .sort(byName);
};

/** Sorts cards by name, ignoring a leading "The" or "A". */
const byName = (a: CrisisCard, b: CrisisCard) =>
  sortName(a.name).localeCompare(sortName(b.name));

export interface CrisisNeighbours {
  card?: CrisisCard;
  prev: CrisisCard | null;
  next: CrisisCard | null;
}

/** A card and the ones either side of it in name order, for a card page's Previous / Next links. */
export const crisisNeighbours = (
  cards: CrisisCard[],
  id: string | undefined,
): CrisisNeighbours => {
  const ordered = [...cards].sort(byName);
  const i = ordered.findIndex((c) => c.index === id);
  if (i < 0) return { prev: null, next: null };
  return {
    card: ordered[i],
    prev: i > 0 ? ordered[i - 1] : null,
    next: i < ordered.length - 1 ? ordered[i + 1] : null,
  };
};

const MID = BATTLEFIELD / 2;

/** "Range 5 + 4 from the top edge": one of a map card's range rulers, in words. */
const rulerText = (r: MapRuler): string =>
  `Range ${r.ranges.join(" + ")} from the ${r.from} edge`;

/**
 * Where a map's token goes, in words, for the table under the map. Measured tokens repeat the
 * card's rulers. A token the card doesn't measure is placed opposite a measured one, through the
 * centre, or failing that is described from its position in the picture.
 */
export const describeToken = (map: CrisisMap, i: number): string => {
  const t = map.tokens[i];
  const rulers = map.rulers.filter((r) => r.token === i);
  if (!rulers.length && t.x === MID && t.y === MID)
    return "In the centre of the battlefield";
  if (rulers.length) {
    const parts = rulers.map(rulerText);
    const measuresX = rulers.some(
      (r) => r.from === "left" || r.from === "right",
    );
    const measuresY = rulers.some(
      (r) => r.from === "top" || r.from === "bottom",
    );
    // An axis the card doesn't measure: the centre line, or where the picture puts it.
    if (!measuresX)
      parts.push(
        t.x === MID
          ? "on the centre line"
          : `Range ${t.x / RANGE_INCHES} from the left edge (not measured on the card)`,
      );
    if (!measuresY)
      parts.push(
        t.y === MID
          ? "on the centre line"
          : `Range ${t.y / RANGE_INCHES} from the top edge (not measured on the card)`,
      );
    return parts.join(", ");
  }
  const opposite = map.tokens.findIndex(
    (o, j) =>
      o.x === BATTLEFIELD - t.x &&
      o.y === BATTLEFIELD - t.y &&
      map.rulers.some((r) => r.token === j),
  );
  if (opposite >= 0)
    return `Opposite token ${opposite + 1}, through the centre`;
  return `Not measured on the card; by its picture, Range ${t.y / RANGE_INCHES} from the top edge and Range ${t.x / RANGE_INCHES} from the left edge`;
};
