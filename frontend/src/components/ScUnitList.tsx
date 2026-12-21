import { Link } from "react-router";
import { squadText } from "../scRoster";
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
            {u.owned > 0 || u.preordered > 0 ? (
              <span className="sc-list__owned">
                {u.owned > 0 && (
                  <span className="flag flag--owned">
                    {u.owned} {u.owned === 1 ? "model" : "models"}{u.painted ? `, ${u.painted === u.owned ? "all" : u.painted} painted` : ""}
                  </span>
                )}
                {u.preordered > 0 && (
                  <span className="flag flag--preorder">
                    {u.owned > 0 ? "+" : ""}{u.preordered} on preorder
                  </span>
                )}
                {u.owned > 0 && <small>{squadText(u, u.owned)}</small>}
              </span>
            ) : (
              <span className="roster-list__not-owned">{u.boxes.length ? "Not owned" : "No box yet"}</span>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default ScUnitList;
