// StarCraft Tactical, Faction and Scenario Card helpers: search, filters, sorting, reading effect
// text and measuring map positions. Plain functions with no React, so they can be tested on their own.
import {
  markerTeam,
  type ScCard,
  type ScDeployment,
  type ScFaction,
  type ScMarker,
  type ScTiming,
} from "../../shared/starcraft";
import { SC_FACTIONS, SC_SLOTS } from "./scRoster";

// ---------- card effects ----------

export interface ScEffect {
  name: string;
  timing: ScTiming | null;
  phase: string | null;
  text: string;
}

const EFFECT = /^(.*?)\s*<(Active|Passive|Reaction)>\s*<([^>]+)>\s*:\s*([\s\S]*)$/;

/** Splits a card effect written as "Mass Recall <Active> <Movement Phase>: Once per Game…" into
 * its name, timing, phase and text. Effects that aren't written that way, like the Tal'darim's
 * "4 or more: …", keep their whole text. */
export const parseEffect = (e: { name: string; text: string }): ScEffect => {
  const m = e.text.match(EFFECT);
  if (!m) return { name: e.name, timing: null, phase: null, text: e.text };
  return { name: m[1].trim() || e.name, timing: m[2] as ScTiming, phase: m[3].trim(), text: m[4].trim() };
};

/** The army slots a card adds, in the usual slot order, like "1 × Core, 1 × Elite". */
export const slotsText = (slots: ScCard["slots"]): string =>
  SC_SLOTS.filter((s) => slots[s])
    .map((s) => `${slots[s]} × ${s}`)
    .join(", ");

// ---------- the Tactical and Faction Card pages ----------

export type ScCardKind = ScCard["kind"];
export type ScCardSortKey = "faction" | "name" | "gas-desc" | "gas-asc";

const byFaction = (a: ScCard, b: ScCard) =>
  SC_FACTIONS.indexOf(a.faction) - SC_FACTIONS.indexOf(b.faction) || a.name.localeCompare(b.name);

export const SC_CARD_SORTS: Record<ScCardSortKey, { label: string; fn: (a: ScCard, b: ScCard) => number }> = {
  faction: { label: "Faction, then name", fn: byFaction },
  name: { label: "Name (A–Z)", fn: (a, b) => a.name.localeCompare(b.name) },
  "gas-desc": { label: "Gas (high → low)", fn: (a, b) => b.gas - a.gas || byFaction(a, b) },
  "gas-asc": { label: "Gas (low → high)", fn: (a, b) => a.gas - b.gas || byFaction(a, b) },
};

export interface ScCardFilters {
  q: string;
  faction: ScFaction | "";
  /** A Faction Card's name: only cards limited to it, or "any" for cards every army can take. */
  subFaction: string;
  sort: ScCardSortKey;
}

/** The text a search looks through: name, faction, sub-factions, slots and every effect. */
const haystack = (c: ScCard) =>
  [c.name, c.faction, ...c.subFactions, slotsText(c.slots), ...c.effects.map((e) => e.text)]
    .join(" ")
    .toLowerCase();

/** One kind of card, searched, filtered and sorted. */
export const filterCards = (cards: ScCard[], kind: ScCardKind, f: ScCardFilters): ScCard[] => {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  return cards
    .filter((c) => c.kind === kind)
    .filter((c) => !f.faction || c.faction === f.faction)
    .filter((c) =>
      !f.subFaction
        ? true
        : f.subFaction === "any"
          ? !c.subFactions.length
          : c.subFactions.includes(f.subFaction),
    )
    .filter((c) => {
      const text = haystack(c);
      return words.every((w) => text.includes(w));
    })
    .sort(SC_CARD_SORTS[f.sort].fn);
};

/** The card before and after this one among cards of its kind, in faction then name order. */
export const cardNeighbours = (cards: ScCard[], id: string | undefined) => {
  const card = cards.find((c) => c.index === id);
  if (!card) return { card: undefined, prev: undefined, next: undefined };
  const same = cards.filter((c) => c.kind === card.kind).sort(byFaction);
  const i = same.indexOf(card);
  return { card, prev: same[i - 1], next: same[i + 1] };
};

// ---------- Mission card text ----------

export type TextBlock =
  | { kind: "p"; lead: string | null; text: string }
  | { kind: "ul"; items: string[] };

// A heading at the start of a paragraph, like "START OF THE ROUND (1-4):" or "GATHER ACTION:".
const LEAD = /^([A-Z0-9][A-Z0-9 ()&,'-]*:)\s*([\s\S]*)$/;

/** A card's paragraphs as blocks to show: a capitalised heading is split off so it can be bold,
 * and lines starting "• " are gathered into one list. */
export const textBlocks = (paragraphs: string[]): TextBlock[] => {
  const blocks: TextBlock[] = [];
  for (const p of paragraphs) {
    if (p.startsWith("• ")) {
      const last = blocks.at(-1);
      if (last?.kind === "ul") last.items.push(p.slice(2));
      else blocks.push({ kind: "ul", items: [p.slice(2)] });
      continue;
    }
    const m = p.match(LEAD);
    blocks.push(m ? { kind: "p", lead: m[1], text: m[2] } : { kind: "p", lead: null, text: p });
  }
  return blocks;
};

// ---------- Deployment maps ----------

/** Where a marker sits, measured from the nearest table edges, the way the cards label it:
 * like "12″ from the left, 12″ from the top" or "in the middle". */
export const markerPosition = (d: Pick<ScDeployment, "width" | "height">, m: ScMarker): string => {
  const across =
    m.x === d.width / 2
      ? "centred left to right"
      : m.x < d.width / 2
        ? `${m.x}″ from the left`
        : `${d.width - m.x}″ from the right`;
  const down =
    m.y === d.height / 2
      ? "halfway down"
      : m.y < d.height / 2
        ? `${m.y}″ from the top`
        : `${d.height - m.y}″ from the bottom`;
  if (m.x === d.width / 2 && m.y === d.height / 2) return "In the middle of the table";
  return `${across[0].toUpperCase()}${across.slice(1)}, ${down}`;
};

/** "Red", "Blue" or "Neutral", for a marker's label. */
export const markerOwner = (m: Pick<ScMarker, "n">): string => {
  const t = markerTeam(m);
  return t[0].toUpperCase() + t.slice(1);
};
