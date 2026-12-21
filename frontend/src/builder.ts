// Roster and squad rules for the List Builder, kept apart from the screen so they can be tested.
// From AMG's Core Rules (Earth's Mightiest Core Set, v1.4) and the Formats document (effective 12/1/2026).
import type { Character, CrisisCard, TacticCard } from "../../shared/types";
import { isStub } from "./utils";
import { onRoster } from "../../shared/forms.ts";

/** A Roster: 10 characters, 10 Team Tactic cards, 5 Secure and 5 Extract Crisis Cards. */
export const ROSTER_LIMITS = {
  characters: 10,
  tactics: 10,
  secure: 5,
  extract: 5,
} as const;

/** Team Tactic cards a player picks from their Roster for one game. */
export const SQUAD_TACTICS = 5;

/** Standard format's Restricted list: a Roster may include at most 2 of these. */
export const RESTRICTED: readonly string[] = [
  "brace-for-impact",
  "fall-back",
  "indomitable",
  "patch-up",
  "sacrifice",
];
export const MAX_RESTRICTED = 2;

export type Format = "standard" | "extended" | "beer-and-pretzel";

export const FORMAT_LABELS: Record<Format, string> = {
  standard: "Standard",
  extended: "Extended",
  "beer-and-pretzel": "Beer and Pretzel",
};

/**
 * Beer and Pretzel is a house format, not one of AMG's: characters up to a chosen Threat value,
 * 5 Team Tactic cards and no Crisis Cards. The whole list is the squad, and any card is allowed.
 */
export const isCasual = (format: Format): boolean => format === "beer-and-pretzel";
export const CASUAL_TACTICS = 5;

/** How many Team Tactic cards a list holds. */
export const tacticLimit = (format: Format): number =>
  isCasual(format) ? CASUAL_TACTICS : ROSTER_LIMITS.tactics;

/** A saved list: ids of the characters and cards on the Roster. */
export interface RosterList {
  name: string;
  format: Format;
  characters: string[];
  tactics: string[];
  crises: string[];
  /** Ids of the Roster characters picked for the squad preview. */
  squad: string[];
  /** The Maximum Threat the squad preview is built to. */
  threat: number;
}

export const emptyList = (): RosterList => ({
  name: "",
  format: "standard",
  characters: [],
  tactics: [],
  crises: [],
  squad: [],
  threat: 17,
});

/** Threat values printed on Crisis Cards. */
export const THREAT_LEVELS: readonly number[] = [15, 16, 17, 18, 19, 20];

/** Beer and Pretzel isn't tied to a Crisis Card, so it offers smaller and bigger games too: 10 to 30. */
const CASUAL_THREAT_LEVELS: readonly number[] = Array.from({ length: 21 }, (_, i) => i + 10);

export const threatLevels = (format: Format): readonly number[] =>
  isCasual(format) ? CASUAL_THREAT_LEVELS : THREAT_LEVELS;

/** Changes a list's format, resetting a Threat value the new format doesn't offer. */
export const withFormat = (list: RosterList, format: Format): RosterList => ({
  ...list,
  format,
  threat: threatLevels(format).includes(list.threat) ? list.threat : emptyList().threat,
});

export const totalThreat = (chars: Character[]): number =>
  chars.reduce((sum, c) => sum + (c.statistics.points ?? 0), 0);

/**
 * Characters that can go on a Roster here: the ones on the app's roster that have a Threat value.
 * Left out: grunt units (no Threat of their own), alternate forms like Wasp (Tiny) and reserves like
 * Iron Man (Hulkbuster) (they come with another character), and characters still waiting for their stat card.
 */
export const isPickable = (c: Character, all: Character[]): boolean =>
  !isStub(c) && typeof c.statistics.points === "number" && onRoster(c, all);

/** The Alter Ego, which identifies the same character across versions. Falls back to the name. */
export const alterEgo = (c: Character): string => c.alias || c.name;

/** Roster duplicates share both the Character Name and the Alter Ego. */
const rosterKey = (c: Character) => `${c.name}|${c.alias}`;

export const isLegalTactic = (t: TacticCard, format: Format): boolean =>
  format !== "standard" || t.standard;

export const isLegalCrisis = (c: CrisisCard, format: Format): boolean =>
  format !== "standard" || c.standard;

/** Every affiliation on the Roster, with how many characters have it, most common first. */
export const affiliationCounts = (
  chars: Character[],
): { name: string; count: number }[] => {
  const counts = new Map<string, number>();
  for (const c of chars)
    for (const a of c.affiliation)
      if (a && a !== "TBD") counts.set(a, (counts.get(a) ?? 0) + 1);
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
};

/** True when a Team Tactic card needs an affiliation nobody on the Roster has. */
export const tacticNeedsMissing = (t: TacticCard, chars: Character[]): boolean =>
  !!t.affiliation &&
  t.affiliation !== "Unaffiliated" &&
  !chars.some((c) => c.affiliation.includes(t.affiliation!));

export interface ListData {
  characters: Character[];
  tactics: TacticCard[];
  crises: CrisisCard[];
}

/** Looks up the list's ids, skipping any that no longer exist. */
export const resolveList = (list: RosterList, data: ListData) => {
  const pick = <T extends { index: string }>(ids: string[], all: T[]) =>
    ids
      .map((id) => all.find((x) => x.index === id))
      .filter((x): x is T => !!x);
  return {
    characters: pick(list.characters, data.characters),
    tactics: pick(list.tactics, data.tactics),
    crises: pick(list.crises, data.crises),
  };
};

/** Why a Roster isn't legal yet. Empty when it is complete and legal. */
export const rosterIssues = (list: RosterList, data: ListData): string[] => {
  const { characters, tactics, crises } = resolveList(list, data);
  const issues: string[] = [];
  const secure = crises.filter((c) => c.type === "Secure");
  const extract = crises.filter((c) => c.type === "Extract");

  const count = (have: number, need: number, what: string) => {
    if (have < need) issues.push(`Add ${need - have} more ${what}.`);
    if (have > need) issues.push(`Remove ${have - need} ${what}.`);
  };

  if (isCasual(list.format)) {
    if (characters.length === 0) issues.push("Add some characters.");
    count(tactics.length, CASUAL_TACTICS, "Team Tactic cards");
    return [...issues, ...checkSquad(characters, list.threat).issues];
  }

  count(characters.length, ROSTER_LIMITS.characters, "characters");
  count(tactics.length, ROSTER_LIMITS.tactics, "Team Tactic cards");
  count(secure.length, ROSTER_LIMITS.secure, "Secure Crisis Cards");
  count(extract.length, ROSTER_LIMITS.extract, "Extract Crisis Cards");

  const seen = new Set<string>();
  for (const c of characters) {
    const key = rosterKey(c);
    if (seen.has(key))
      issues.push(`${c.name} is on the Roster twice (same name and Alter Ego).`);
    seen.add(key);
  }

  if (list.format === "standard") {
    for (const t of tactics)
      if (!t.standard) issues.push(`${t.name} isn't legal in Standard.`);
    for (const c of crises)
      if (!c.standard) issues.push(`${c.name} isn't legal in Standard.`);
    const restricted = tactics.filter((t) => RESTRICTED.includes(t.index));
    if (restricted.length > MAX_RESTRICTED)
      issues.push(
        `Only ${MAX_RESTRICTED} Restricted cards are allowed; this Roster has ${restricted.length}.`,
      );
  }
  return issues;
};

/** One Leadership ability a character brings, and the affiliation it needs. */
export interface Leader {
  character: Character;
  /** The ability's name, without its "(Affiliation: …)" tag. */
  power: string;
  affiliation: string;
  /** True for leaders like Dormammu whose Squad must use their affiliation and Leadership. */
  forces: boolean;
}

/** A Squad Affiliation the squad can use, and the leaders whose Leadership it would turn on. */
export interface AffiliationOption {
  name: string;
  leaders: Leader[];
  /** Taken because a leader forces it, not because more than half the squad shares it. */
  forced: boolean;
}

/**
 * The Leadership abilities on a character's (healthy) stat card. The affiliation comes from the
 * name's tag: "A Day Unlike Any Other (Affiliation: Avengers)", or "Shadow War (Criminal Syndicate)".
 */
export const leadersOf = (c: Character): Leader[] =>
  c.superpowers
    .filter((p) => p.type === "Leadership")
    .flatMap((p) => {
      const m = p.name.match(/^(.*?)\s*\((?:Affiliation:\s*)?([^)]+)\)\s*$/);
      if (!m) return [];
      return [
        {
          character: c,
          power: m[1],
          affiliation: m[2].trim(),
          forces: /must use this Leadership/i.test(p.text ?? "") &&
            /Squad is affiliated with/i.test(p.text ?? ""),
        },
      ];
    });

export interface SquadCheck {
  threat: number;
  /** Alter Egos shared by more than one squad character. */
  duplicates: string[];
  /** Affiliations more than half the squad share: the ones it can use as its Squad Affiliation. */
  affiliations: string[];
  /** The Squad Affiliations available, each with the leaders that would make its Leadership active. */
  options: AffiliationOption[];
  /** Leaders in the squad whose affiliation the squad can't use, so their Leadership stays off. */
  inactive: Leader[];
  issues: string[];
}

/** Checks a squad against the Maximum Threat: total Threat, shared Alter Egos and Squad Affiliation. */
export const checkSquad = (squad: Character[], maxThreat: number): SquadCheck => {
  const threat = totalThreat(squad);
  const egos = new Map<string, number>();
  for (const c of squad) egos.set(alterEgo(c), (egos.get(alterEgo(c)) ?? 0) + 1);
  const duplicates = [...egos].filter(([, n]) => n > 1).map(([e]) => e);
  const affiliations = affiliationCounts(squad)
    .filter((a) => a.count * 2 > squad.length)
    .map((a) => a.name);

  const leaders = squad.flatMap(leadersOf);
  const forced = [...new Set(leaders.filter((l) => l.forces).map((l) => l.affiliation))];
  // A forcing leader (Dormammu, Onslaught) fixes the Squad Affiliation; otherwise any majority one.
  const names = forced.length ? forced : affiliations;
  const options: AffiliationOption[] = names.map((name) => ({
    name,
    leaders: leaders.filter((l) => l.affiliation === name),
    forced: forced.includes(name),
  }));
  const inactive = leaders.filter((l) => !names.includes(l.affiliation));

  const issues: string[] = [];
  if (threat > maxThreat)
    issues.push(`Threat ${threat} is over the Maximum Threat of ${maxThreat}.`);
  for (const d of duplicates)
    issues.push(`Two characters share the Alter Ego ${d}.`);
  if (forced.length > 1)
    issues.push(
      `${forced.join(" and ")} leaders each force their own Squad Affiliation; only one can be used.`,
    );
  return { threat, duplicates, affiliations, options, inactive, issues };
};

/** Reads a saved list, falling back to an empty one if it's missing or broken. */
export const parseList = (raw: string | null): RosterList => {
  if (!raw) return emptyList();
  try {
    const v = JSON.parse(raw) as Partial<RosterList>;
    const ids = (x: unknown) =>
      Array.isArray(x) ? x.filter((i): i is string => typeof i === "string") : [];
    const format = (Object.keys(FORMAT_LABELS) as Format[]).find((f) => f === v.format);
    return {
      name: typeof v.name === "string" ? v.name : "",
      format: format ?? "standard",
      characters: ids(v.characters),
      tactics: ids(v.tactics),
      crises: ids(v.crises),
      squad: ids(v.squad),
      threat: typeof v.threat === "number" ? v.threat : 17,
    };
  } catch {
    return emptyList();
  }
};
