// The games this app tracks. The header and the home page read this list, so adding a game
// starts here: give it an id, the path its pages live under, and its header tabs.

export interface GameTab {
  label: string;
  /** Where the tab goes, under the game's path ("" is the game's own page). */
  to: string;
  /** For tabs that are the game's roster with a collection filter, like My Collection. */
  collection?: string;
}

export interface Game {
  id: string;
  name: string;
  /** Shorter name for the header, like "Crisis Protocol". */
  shortName: string;
  /** Short label for the header badge, like "MCP". */
  badge: string;
  publisher: string;
  /** Where the game's pages live, like "/mcp". */
  path: string;
  /** Still being set up: the home page shows it, but there's no data yet. */
  comingSoon?: boolean;
  tabs: GameTab[];
}

export const GAMES: Game[] = [
  {
    id: "mcp",
    name: "Marvel: Crisis Protocol",
    shortName: "Crisis Protocol",
    badge: "MCP",
    publisher: "Atomic Mass Games",
    path: "/mcp",
    tabs: [
      { label: "Roster", to: "", collection: "all" },
      { label: "My Collection", to: "?collection=owned", collection: "owned" },
      { label: "Team Tactics", to: "/tactics" },
      { label: "Crisis Cards", to: "/crisis" },
      { label: "List Builder", to: "/builder" },
    ],
  },
  {
    id: "starcraft",
    name: "StarCraft: The Miniatures Game",
    shortName: "StarCraft",
    badge: "SC",
    publisher: "Archon Studio",
    path: "/starcraft",
    tabs: [
      { label: "Units", to: "", collection: "all" },
      { label: "My Collection", to: "?collection=owned", collection: "owned" },
      { label: "Faction Cards", to: "/factions" },
      { label: "Tactical Cards", to: "/tactical" },
      { label: "Scenarios", to: "/scenarios" },
      { label: "Army Builder", to: "/builder" },
    ],
  },
];

/** The game whose pages a path belongs to, if any. */
export const gameAt = (pathname: string): Game | undefined =>
  GAMES.find((g) => pathname === g.path || pathname.startsWith(`${g.path}/`));
