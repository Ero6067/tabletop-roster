import { Link } from "react-router";
import GruntIcon from "./GruntIcon";
import { isYes, shownAffiliations } from "../utils";
import { isGrunt } from "../../../shared/grunts.ts";
import type { Character } from "../../../shared/types";

interface Props {
  characters: Character[];
  /** Roster URL to return to from the detail page. */
  from: string;
  /** Called with an affiliation name when its chip is clicked. */
  onAffiliation: (affiliation: string) => void;
}

// Compact table view of the roster: name, threat, owned status and affiliations.
// Clicking an affiliation filters the roster by it (onAffiliation).
const RosterList = ({ characters, from, onAffiliation }: Props) => (
  <table className="roster-list">
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col" className="roster-list__threat">
          Threat
        </th>
        <th scope="col">Owned</th>
        <th scope="col">Affiliations</th>
      </tr>
    </thead>
    <tbody>
      {characters.map((c) => {
        const owned = isYes(c.owned);
        const threat = c.statistics.points;
        const affiliations = shownAffiliations(c);
        return (
          <tr key={c.index}>
            <th scope="row" className="roster-list__name">
              <Link to={`/mcp/character/${c.index}`} state={{ from }}>
                {c.name}
              </Link>
            </th>
            <td className="roster-list__threat">
              {isGrunt(c) ? (
                <span
                  className="roster-list__grunt"
                  title="Grunt unit: no threat of its own"
                >
                  <GruntIcon />
                  <small>Grunt</small>
                </span>
              ) : threat ? (
                <span className="roster-list__threat-value">
                  <small>Threat </small>
                  {threat}
                </span>
              ) : (
                <span
                  className="roster-list__none"
                  title="Threat not published yet"
                >
                  –
                </span>
              )}
            </td>
            <td className="roster-list__owned">
              {owned ? (
                <span className="flag flag--owned">Owned</span>
              ) : (
                <span className="roster-list__not-owned">Not owned</span>
              )}
            </td>
            <td className="roster-list__affiliations">
              {affiliations.length ? (
                <span className="chips">
                  {affiliations.map((a) => (
                    <button
                      key={a}
                      type="button"
                      className="chip chip--small"
                      onClick={() => onAffiliation(a)}
                      title={`Show only ${a}`}
                    >
                      {a}
                    </button>
                  ))}
                </span>
              ) : (
                <span className="roster-list__none">No affiliation listed</span>
              )}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

export default RosterList;
