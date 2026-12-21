// Loads each game's data for the pages that use it, once per visit.
// In development they come from the Express API; the built site (GitHub Pages) has no
// server, so it reads the copies the build writes to data/*.json.
import { useRouteLoaderData } from "react-router";
import type { Character, CrisisCard, TacticCard } from "../../shared/types";
import type { StarcraftData } from "../../shared/starcraft";

/** Where to fetch "characters", "tactics" or "crisis" from. */
const dataUrl = (name: "characters" | "tactics" | "crisis" | "starcraft"): string =>
  import.meta.env.DEV
    ? `/api/${name}`
    : `${import.meta.env.BASE_URL}data/${name}.json`;

let request: Promise<Character[]> | null = null;

/** Route loader for the Crisis Protocol pages. Fetches the characters the first time, then reuses
 * the result. */
export const charactersLoader = (): Promise<Character[]> => {
  request ??= fetch(dataUrl("characters"))
    .then((res) => {
      if (!res.ok) throw new Error(`The API answered ${res.status}`);
      return res.json() as Promise<Character[]>;
    })
    .catch((err: unknown) => {
      request = null; // let the next attempt try again
      throw err;
    });
  return request;
};

/** The character list, for any Crisis Protocol screen (under /mcp). */
export const useCharacters = (): Character[] => {
  const characters = useRouteLoaderData<typeof charactersLoader>("mcp");
  if (!characters)
    throw new Error("useCharacters must be used under the /mcp route");
  return characters;
};

let tacticsRequest: Promise<TacticCard[]> | null = null;

/** Route loader for the Team Tactics page. Fetches the cards the first time, then reuses the result. */
export const tacticsLoader = (): Promise<TacticCard[]> => {
  tacticsRequest ??= fetch(dataUrl("tactics"))
    .then((res) => {
      if (!res.ok) throw new Error(`The API answered ${res.status}`);
      return res.json() as Promise<TacticCard[]>;
    })
    .catch((err: unknown) => {
      tacticsRequest = null; // let the next attempt try again
      throw err;
    });
  return tacticsRequest;
};

/** Route loader for the List Builder: the Team Tactic and Crisis cards together. */
export const builderLoader = (): Promise<[TacticCard[], CrisisCard[]]> =>
  Promise.all([tacticsLoader(), crisisLoader()]);

let crisisRequest: Promise<CrisisCard[]> | null = null;

/** Route loader for the Crisis Cards page. Fetches the cards the first time, then reuses the result. */
export const crisisLoader = (): Promise<CrisisCard[]> => {
  crisisRequest ??= fetch(dataUrl("crisis"))
    .then((res) => {
      if (!res.ok) throw new Error(`The API answered ${res.status}`);
      return res.json() as Promise<CrisisCard[]>;
    })
    .catch((err: unknown) => {
      crisisRequest = null; // let the next attempt try again
      throw err;
    });
  return crisisRequest;
};

let starcraftRequest: Promise<StarcraftData> | null = null;

/** Route loader for the StarCraft pages and the home page. Fetches the units and cards once. */
export const starcraftLoader = (): Promise<StarcraftData> => {
  starcraftRequest ??= fetch(dataUrl("starcraft"))
    .then((res) => {
      if (!res.ok) throw new Error(`The API answered ${res.status}`);
      return res.json() as Promise<StarcraftData>;
    })
    .catch((err: unknown) => {
      starcraftRequest = null; // let the next attempt try again
      throw err;
    });
  return starcraftRequest;
};

/** Route loader for the home page: both games, for their collection stats. */
export const homeLoader = (): Promise<{ characters: Character[]; starcraft: StarcraftData }> =>
  Promise.all([charactersLoader(), starcraftLoader()]).then(([characters, starcraft]) => ({
    characters,
    starcraft,
  }));
