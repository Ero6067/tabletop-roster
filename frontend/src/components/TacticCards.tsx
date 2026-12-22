// The two ways to show Team Tactic cards (a grid of tiles, or a compact table),
// and the pieces the card page shares with them. Each card links to its own page.
import { Link } from "react-router";
import KeywordText from "./KeywordText";
import { isYes } from "../utils";
import type { TacticCard } from "../../../shared/types";

/** "Standard" (solid) or "Extended only" (outline). */
export const FormatTag = ({ standard }: { standard: boolean }) =>
  standard ? (
    <span className="format-tag format-tag--standard">Standard</span>
  ) : (
    <span
      className="format-tag"
      title="Rotated out of Standard; still legal in Extended"
    >
      Extended only
    </span>
  );

/** Affiliation, required characters and pack, when they're filled in, e.g. "Defenders · Doctor Strange or Wong · CP23". */
const meta = (t: TacticCard) =>
  [t.affiliation, t.characters, t.pack].filter(Boolean).join(" · ");

/** Active (red ▶) or Reactive (teal ↺), in the same colours as superpowers. */
export const TimingBadge = ({ timing }: { timing: TacticCard["timing"] }) =>
  timing ? (
    <span className={`timing-badge timing-badge--${timing.toLowerCase()}`}>
      <span aria-hidden="true">{timing === "Active" ? "▶" : "↺"}</span>
      {timing}
    </span>
  ) : null;

/** The card's effect. Lines starting with • on the card become a bulleted list. */
export const CardText = ({
  text,
  className,
}: {
  text: string;
  className: string;
}) => {
  const [intro, ...bullets] = text.split(" • ");
  return (
    <div className={className}>
      <p>
        <KeywordText text={intro} game="crisis" />
      </p>
      {bullets.length > 0 && (
        <ul>
          {bullets.map((b) => (
            <li key={b}>
              <KeywordText text={b} game="crisis" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/** One card-shaped tile, linking to the card's page. Owned cards get a green edge. */
const TacticTile = ({ card: t, from }: { card: TacticCard; from: string }) => {
  const owned = isYes(t.owned);
  return (
    <Link
      to={`/mcp/tactics/${t.index}`}
      state={{ from }}
      className={`tactic-tile${owned ? " tactic-tile--owned" : ""}${
        t.standard ? "" : " tactic-tile--extended"
      }`}
    >
      <div className="tactic-tile__top">
        <span className="tactic-tile__kind">
          {t.timing ? <TimingBadge timing={t.timing} /> : "Team Tactic"}
        </span>
        {owned && <span className="flag flag--owned">Owned</span>}
      </div>
      <h2 className="tactic-tile__name">{t.name}</h2>
      {meta(t) && <p className="tactic-tile__meta">{meta(t)}</p>}
      <div className="tactic-tile__foot">
        <FormatTag standard={t.standard} />
        {!owned && <span className="roster-list__not-owned">Not owned</span>}
      </div>
    </Link>
  );
};

interface ListProps {
  cards: TacticCard[];
  /** Team Tactics URL (with filters) to return to from a card's page. */
  from: string;
}

/** A grid of card-shaped tiles. */
export const TacticGrid = ({ cards, from }: ListProps) => (
  <div className="tactic-grid">
    {cards.map((t) => (
      <TacticTile key={t.index} card={t} from={from} />
    ))}
  </div>
);

/** A compact table: card, format and owned status. */
export const TacticList = ({ cards, from }: ListProps) => (
  <div className="panel roster-list-wrap">
    <table className="roster-list tactic-list">
      <thead>
        <tr>
          <th scope="col">Card</th>
          <th scope="col">Format</th>
          <th scope="col">Owned</th>
        </tr>
      </thead>
      <tbody>
        {cards.map((t) => (
          <tr key={t.index}>
            <th scope="row" className="roster-list__name">
              <span className="tactic-list__name">
                <Link to={`/mcp/tactics/${t.index}`} state={{ from }}>
                  {t.name}
                </Link>{" "}
                <TimingBadge timing={t.timing} />
              </span>
              {meta(t) && <span className="tactic-list__meta">{meta(t)}</span>}
            </th>
            <td>
              <FormatTag standard={t.standard} />
            </td>
            <td className="roster-list__owned">
              {isYes(t.owned) ? (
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
