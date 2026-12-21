import { Link } from "react-router";
import CharacterArt from "./CharacterArt";
import GruntIcon from "./GruntIcon";
import { show, isYes, isStub, shownAffiliations } from "../utils";
import { isGrunt } from "../../../shared/grunts.ts";
import type { Character as CharacterData } from "../../../shared/types";

interface Props {
  character: CharacterData;
  /** Roster URL to return to from the detail page. */
  from: string;
  /** Hide the Owned flag, e.g. in My Collection where every tile is owned. */
  hideOwned?: boolean;
}

const Character = ({ character, from, hideOwned = false }: Props) => {
  const { statistics: s, defence: d } = character;
  const stub = isStub(character);
  const affiliations = shownAffiliations(character);
  const grunt = isGrunt(character);

  return (
    <Link
      to={`/mcp/character/${character.index}`}
      state={{ from }}
      className="char-card"
      aria-label={`${character.name}, ${character.expansion}${
        grunt ? ", Grunt" : s.points ? `, Threat ${s.points}` : ""
      }`}
    >
      <div className="char-card__art">
        <CharacterArt character={character} />

        {grunt ? (
          <div
            className="threat-badge threat-badge--grunt"
            title="Grunt unit: no threat of its own"
          >
            <small>Grunt</small>
            <GruntIcon />
          </div>
        ) : s.points ? (
          <div className="threat-badge" title="Threat">
            <small>Threat</small>
            {s.points}
          </div>
        ) : null}

        <div className="status-flags">
          {!hideOwned && isYes(character.owned) && (
            <span className="flag flag--owned">Owned</span>
          )}
          {stub && <span className="flag flag--pending">Stats pending</span>}
        </div>
      </div>

      <h2 className="char-card__name">{character.name}</h2>

      <div className="char-card__body">
        <div className="char-card__meta">
          <span className="code">{character.expansion}</span>
          <span>
            {affiliations.slice(0, 2).join(" · ") || "No affiliation listed"}
          </span>
        </div>

        {!stub && (
          <div className="mini-stats" aria-label="Stamina and defences">
            <div className="mini-stat">
              <b>{show(s.health)}</b>
              <span>STA</span>
            </div>
            <div className="mini-stat mini-stat--physical">
              <b>{show(d.physical)}</b>
              <span>PHY</span>
            </div>
            <div className="mini-stat mini-stat--energy">
              <b>{show(d.energy)}</b>
              <span>ENG</span>
            </div>
            <div className="mini-stat mini-stat--mystic">
              <b>{show(d.mystic)}</b>
              <span>MYS</span>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
};

export default Character;
