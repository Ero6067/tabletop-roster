import { Link } from "react-router";
import ScUnitArt from "./ScUnitArt";
import { minerals } from "../scRoster";
import type { ScUnit } from "../../../shared/starcraft";

interface Props {
  unit: ScUnit;
  /** How many variant cards use this unit's models, shown as a note on the tile. */
  variants: number;
  /** Roster URL to return to from the unit page. */
  from: string;
  /** Hide the models-owned flag, e.g. in My Collection where every tile is owned. */
  hideOwned?: boolean;
}

// One unit on the StarCraft roster: its photo on a faction-coloured edge, its cost in
// minerals, and the stats you look up most.
const ScUnitTile = ({ unit: u, variants, from, hideOwned = false }: Props) => (
  <Link
    to={`/starcraft/unit/${u.index}`}
    state={{ from }}
    className={`char-card sc-card sc-faction--${u.faction.toLowerCase()}`}
    aria-label={`${u.name}, ${u.faction} ${u.slot}, ${minerals(u)} minerals`}
  >
    <div className="char-card__art sc-card__art">
      <ScUnitArt unit={u} />
      <div className="sc-cost" title="Minerals for the smallest squad">
        <small>Minerals</small>
        {minerals(u)}
      </div>
      <div className="status-flags">
        {!hideOwned && u.owned > 0 && (
          <span className="flag flag--owned">
            {u.owned} {u.owned === 1 ? "model" : "models"}
          </span>
        )}
        {u.owned > 0 && u.painted === u.owned && (
          <span className="flag flag--painted">Painted</span>
        )}
        {u.preordered > 0 && (
          <span
            className="flag flag--preorder"
            title={`${u.preordered} ${u.preordered === 1 ? "model" : "models"} on preorder`}
          >
            Preorder
          </span>
        )}
        {!u.boxes.length && (
          <span className="flag flag--pending">No box yet</span>
        )}
        {u.unique && <span className="flag flag--unique">Unique</span>}
      </div>
    </div>

    <h2 className="char-card__name">{u.name}</h2>

    <div className="char-card__body">
      <div className="char-card__meta">
        <span className="code sc-slot">{u.slot}</span>
        <span>
          {u.subFactions.join(" · ") || u.faction}
          {variants > 0 && ` · +${variants} variant${variants > 1 ? "s" : ""}`}
        </span>
      </div>
      <div
        className="mini-stats sc-mini-stats"
        aria-label="HP, armour, evade and speed"
      >
        <div className="mini-stat">
          <b>{u.stats.hp}</b>
          <span>HP</span>
        </div>
        <div className="mini-stat">
          <b>{u.stats.armour}</b>
          <span>ARM</span>
        </div>
        <div className="mini-stat">
          <b>{u.stats.evade}</b>
          <span>EVA</span>
        </div>
        <div className="mini-stat">
          <b>{u.stats.speed}</b>
          <span>SPD</span>
        </div>
      </div>
    </div>
  </Link>
);

export default ScUnitTile;
