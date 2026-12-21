import { Link } from "react-router";
import { isYes } from "../utils";
import type { ScUnit } from "../../../shared/starcraft";

interface Props {
  units: ScUnit[];
  /** Roster URL to return to from the unit page. */
  from: string;
}

// Compact table view of the StarCraft roster.
const ScUnitList = ({ units, from }: Props) => (
  <table className="roster-list sc-list">
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Faction</th>
        <th scope="col">Slot</th>
        <th scope="col" className="sc-list__num">
          Models for minerals
        </th>
        <th scope="col">Owned</th>
      </tr>
    </thead>
    <tbody>
      {units.map((u) => (
        <tr key={u.index} className={`sc-faction--${u.faction.toLowerCase()}`}>
          <th scope="row" className="roster-list__name">
            <Link to={`/starcraft/unit/${u.index}`} state={{ from }}>
              {u.name}
            </Link>
          </th>
          <td>
            <span className="sc-faction-tag">{u.faction}</span>
          </td>
          <td>{u.slot}</td>
          <td className="sc-list__num">
            {u.squads.map((s) => `${s.models} for ${s.minerals}`).join(" · ")}
          </td>
          <td className="roster-list__owned">
            {isYes(u.owned) ? (
              <span className="flag flag--owned">{isYes(u.painted) ? "Painted" : "Owned"}</span>
            ) : (
              <span className="roster-list__not-owned">Not owned</span>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default ScUnitList;
