// StarCraft Tactical and Faction Cards: a grid of card-shaped tiles or a compact table, and the
// pieces the card page shares with them. Each card links to its own page.
import { Link } from "react-router";
import KeywordText from "./KeywordText";
import { parseEffect, slotsText, type ScEffect } from "../scCards";
import type { ScCard } from "../../../shared/starcraft";

/** Where a card's page lives: /starcraft/tactical/… or /starcraft/factions/…. */
export const cardPath = (c: Pick<ScCard, "kind" | "index">) =>
  `/starcraft/${c.kind === "faction" ? "factions" : "tactical"}/${c.index}`;

const TIMING_ICONS: Record<string, string> = { Active: "▶", Reaction: "↺", Passive: "●" };

/** A Tactical Card's Vespene Gas cost. */
export const GasCost = ({ gas }: { gas: number }) => (
  <span className="sc-gas" title="Vespene Gas cost">
    <small>Gas</small>
    {gas}
  </span>
);

/** One effect, styled by its timing like the abilities on unit pages. */
export const EffectBlock = ({ effect }: { effect: ScEffect }) => (
  <div className={`power power--${(effect.timing ?? "passive").toLowerCase()}`}>
    <div className="power__top">
      <div className="power__head">
        {effect.timing && (
          <span className="power__type">
            <span className="power__icon" aria-hidden="true">
              {TIMING_ICONS[effect.timing]}
            </span>
            {effect.timing} · {effect.phase}
          </span>
        )}
        <span className="power__name">{effect.name}</span>
      </div>
    </div>
    <p>
      <KeywordText text={effect.text} game="starcraft" />
    </p>
  </div>
);

/** "Faction · Sub-faction", or the slots a Faction Card gives. */
const meta = (c: ScCard) =>
  c.kind === "faction" ? slotsText(c.slots) : [c.faction, ...c.subFactions].join(" · ");

/** One card-shaped tile with the faction's colour on its edge. */
const CardTile = ({ card: c, from }: { card: ScCard; from: string }) => (
  <Link
    to={cardPath(c)}
    state={{ from }}
    className={`tactic-tile sc-card-tile sc-faction--${c.faction.toLowerCase()}`}
  >
    <div className="tactic-tile__top">
      <span className="tactic-tile__kind">{c.kind === "faction" ? `${c.faction} Faction Card` : "Tactical Card"}</span>
      {c.kind === "tactical" && <GasCost gas={c.gas} />}
    </div>
    <h2 className="tactic-tile__name">{c.name}</h2>
    {meta(c) && <p className="tactic-tile__meta">{meta(c)}</p>}
    <ul className="sc-card-tile__effects">
      {c.effects.map((e) => (
        <li key={e.name}>{parseEffect(e).name}</li>
      ))}
    </ul>
    <div className="tactic-tile__foot">
      {c.kind === "tactical" && Object.keys(c.slots).length > 0 && (
        <span className="sc-card-tile__slots">+ {slotsText(c.slots)}</span>
      )}
      {c.unique && <span className="flag flag--unique">Unique</span>}
    </div>
  </Link>
);

/** A card's effects as compact text, for a row in the army builder: each effect's name, timing
 * and phase, then its text. */
export const CardEffects = ({ card }: { card: ScCard }) => (
  <ul className="sc-card-effects">
    {card.effects.map(parseEffect).map((e) => (
      <li key={e.name} className={`sc-card-effects--${(e.timing ?? "passive").toLowerCase()}`}>
        <div className="sc-card-effects__head">
          <strong>{e.name}</strong>
          {e.timing && (
            <small>
              {e.timing} · {e.phase}
            </small>
          )}
        </div>
        <p>
          <KeywordText text={e.text} game="starcraft" />
        </p>
      </li>
    ))}
  </ul>
);

interface ListProps {
  cards: ScCard[];
  /** The list's URL (with filters) to return to from a card's page. */
  from: string;
}

/** A grid of card-shaped tiles. */
export const ScCardGrid = ({ cards, from }: ListProps) => (
  <div className="tactic-grid">
    {cards.map((c) => (
      <CardTile key={c.index} card={c} from={from} />
    ))}
  </div>
);

/** A compact table: card, faction, gas (Tactical Cards) and the slots it adds. */
export const ScCardList = ({ cards, from }: ListProps) => {
  const tactical = cards.some((c) => c.kind === "tactical");
  return (
    <div className="panel roster-list-wrap">
      <table className="roster-list tactic-list sc-card-list">
        <thead>
          <tr>
            <th scope="col">Card</th>
            <th scope="col">Faction</th>
            {tactical && <th scope="col">Gas</th>}
            <th scope="col">Slots</th>
          </tr>
        </thead>
        <tbody>
          {cards.map((c) => (
            <tr key={c.index} className={`sc-faction--${c.faction.toLowerCase()}`}>
              <th scope="row" className="roster-list__name">
                <span className="tactic-list__name">
                  <Link to={cardPath(c)} state={{ from }}>
                    {c.name}
                  </Link>
                </span>
                {c.subFactions.length > 0 && (
                  <span className="tactic-list__meta">Only with {c.subFactions.join(" or ")}</span>
                )}
              </th>
              <td className="sc-card-list__faction">{c.faction}</td>
              {tactical && <td className="sc-minerals">{c.gas}</td>}
              <td>{slotsText(c.slots) || "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
