import { Link, Navigate, useLoaderData, useLocation } from "react-router";
import { useCharacters, type starcraftLoader } from "../data";
import { scOnRoster } from "../../../shared/starcraft";
import { onRoster } from "../../../shared/forms.ts";
import { isYes, imageSrc } from "../utils";
import CharacterArt from "../components/CharacterArt";
import { GAMES } from "../games";
import type { Character } from "../../../shared/types";

/** How many minis a game's tile shows in its banner. */
const SHOWCASE = 5;

// The home page: one showcase tile per game, with what's in the collection so far.
const GamesScreen = () => {
  const { search } = useLocation();
  const characters = useCharacters();
  const { units, boxes } = useLoaderData<typeof starcraftLoader>();

  // Old links to the Crisis Protocol roster, like "/?collection=owned", now live under /mcp.
  if (search) return <Navigate to={`/mcp${search}`} replace />;

  const mcp = characters.filter((c) => onRoster(c, characters));
  const owned = mcp.filter((c) => isYes(c.owned));
  const painted = owned.filter((c) => isYes(c.painted));
  // The banner shows painted minis first (the most recently added), topped up with owned ones.
  const showcase: Record<string, Character[]> = {
    mcp: [...painted.slice().reverse(), ...owned.slice().reverse()]
      .filter((c, i, all) => imageSrc(c) && all.indexOf(c) === i)
      .slice(0, SHOWCASE),
  };
  const stats: Record<string, [label: string, value: string][]> = {
    mcp: [
      ["Characters", String(mcp.length)],
      ["Owned", String(owned.length)],
      ["Painted", `${painted.length} of ${owned.length}`],
    ],
    starcraft: (() => {
      const owned = boxes.reduce((n, b) => n + b.owned, 0);
      const painted = boxes.reduce((n, b) => n + b.painted, 0);
      return [
        ["Units", String(units.filter(scOnRoster).length)],
        ["Boxes owned", String(owned)],
        ["Painted", `${painted} of ${owned}`],
      ];
    })(),
  };

  return (
    <div className="container">
      <div className="page-title">
        <h1>Tabletop Roster</h1>
        <p>The miniatures games I play, what I own and what's painted</p>
      </div>

      <div className="games-grid">
        {GAMES.map((g) => (
          <Link key={g.id} to={g.path} className={`game-tile game-tile--${g.id} panel`}>
            <div className="game-tile__art" aria-hidden="true">
              <span className="game-tile__badge">{g.badge}</span>
              {g.id === "starcraft" ? (
                <div className="game-tile__factions">
                  <span>Terran</span>
                  <span>Zerg</span>
                  <span>Protoss</span>
                </div>
              ) : (
                (showcase[g.id] ?? []).map((c) => (
                  <span key={c.index} className="game-tile__mini">
                    <CharacterArt character={c} />
                  </span>
                ))
              )}
            </div>
            <div className="game-tile__body">
              <h2>{g.name}</h2>
              <p className="game-tile__publisher">{g.publisher}</p>
              {g.comingSoon ? (
                <p className="game-tile__soon">Coming soon</p>
              ) : (
                <dl className="game-tile__stats">
                  {(stats[g.id] ?? []).map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default GamesScreen;
