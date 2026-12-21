// The two ways to show Crisis Cards (a grid of tiles, or a compact table), and the
// badge the card page shares with them. Each card links to its own page.
// Styled like the Team Tactic cards, with Extract cards in red and Secure cards in blue.
import { Link } from "react-router";
import { isYes } from "../utils";
import { FormatTag } from "./TacticCards";
import type { CrisisCard } from "../../../shared/types";

/** Extract (red) or Secure (blue), as printed on the card. */
export const CrisisTypeBadge = ({ type }: { type: CrisisCard["type"] }) =>
  type ? (
    <span className={`crisis-badge crisis-badge--${type.toLowerCase()}`}>
      {type}
    </span>
  ) : null;

/** The tile's colour class: red for Extract, blue for Secure, grey when the type isn't known yet. */
const typeClass = (c: CrisisCard) =>
  c.type ? ` crisis-tile--${c.type.toLowerCase()}` : " crisis-tile--unknown";

/** One card-shaped tile, linking to the card's page. Owned cards get a green edge. */
const CrisisTile = ({ card: c, from }: { card: CrisisCard; from: string }) => {
  const owned = isYes(c.owned);
  return (
    <Link
      to={`/mcp/crisis/${c.index}`}
      state={{ from }}
      className={`tactic-tile crisis-tile${typeClass(c)}${
        c.standard ? "" : " tactic-tile--extended"
      }${owned ? " tactic-tile--owned" : ""}`}
    >
      <div className="tactic-tile__top">
        <span className="tactic-tile__kind">
          {c.type ? <CrisisTypeBadge type={c.type} /> : "Crisis Card"}
        </span>
        {/* Older cards that are legal in Extended only, between the type and the Threat. */}
        {!c.standard && <FormatTag standard={false} />}
        {c.threat !== undefined && (
          <span className="crisis-threat" title="Threat">
            {c.threat}
          </span>
        )}
      </div>
      <h2 className="tactic-tile__name">{c.name}</h2>
      {/* The same small tag the roster uses for characters waiting for stats. */}
      {!c.setup && (
        <p className="tactic-tile__meta">
          <span className="flag flag--pending">Details pending</span>
        </p>
      )}
      <div className="tactic-tile__foot">
        {/* Bottom left: the pack. Threat is in the ring above. */}
        {c.pack ? <span className="tactic-tile__meta">{c.pack}</span> : <span />}
        {owned ? (
          <span className="flag flag--owned">Owned</span>
        ) : (
          <span className="roster-list__not-owned">Not owned</span>
        )}
      </div>
    </Link>
  );
};

interface ListProps {
  cards: CrisisCard[];
  /** Crisis Cards URL (with filters) to return to from a card's page. */
  from: string;
}

/** A grid of card-shaped tiles. */
export const CrisisGrid = ({ cards, from }: ListProps) => (
  <div className="tactic-grid">
    {cards.map((c) => (
      <CrisisTile key={c.index} card={c} from={from} />
    ))}
  </div>
);

/** A compact table: card, Threat and owned status. */
export const CrisisList = ({ cards, from }: ListProps) => (
  <div className="panel roster-list-wrap">
    <table className="roster-list tactic-list">
      <thead>
        <tr>
          <th scope="col">Card</th>
          <th scope="col">Threat</th>
          <th scope="col">Owned</th>
        </tr>
      </thead>
      <tbody>
        {cards.map((c) => (
          <tr key={c.index}>
            <th scope="row" className="roster-list__name">
              <span className="tactic-list__name">
                <Link to={`/mcp/crisis/${c.index}`} state={{ from }}>
                  {c.name}
                </Link>{" "}
                {/* The badge and tag wrap together, so they stay side by side. */}
                <span className="crisis-list__tags">
                  <CrisisTypeBadge type={c.type} />
                  {!c.standard && <FormatTag standard={false} />}
                </span>
              </span>
              {c.pack && <span className="tactic-list__meta">{c.pack}</span>}
            </th>
            <td className="crisis-list__threat">
              {c.threat ?? <span className="roster-list__none">–</span>}
            </td>
            <td className="roster-list__owned">
              {isYes(c.owned) ? (
                <span className="flag flag--owned">Owned</span>
              ) : (
                <span className="roster-list__not-owned">Not owned</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
