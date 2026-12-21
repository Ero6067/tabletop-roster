import { useMemo } from "react";
import { Link, useLoaderData, useLocation, useParams } from "react-router";
import { cardNeighbours, parseEffect, slotsText } from "../scCards";
import { EffectBlock, GasCost, cardPath } from "../components/ScCards";
import { scOnRoster, type ScCard } from "../../../shared/starcraft";
import type { starcraftLoader } from "../data";

interface LocationState {
  from?: string;
}

// One StarCraft Tactical Card (/starcraft/tactical/:id) or Faction Card (/starcraft/factions/:id):
// what it costs, the slots it adds and its effects. A Faction Card also lists the units, tokens and
// Tactical Cards only its army can take. Previous / Next step through cards of the same kind.
const ScCardScreen = () => {
  const { id } = useParams<"id">();
  const location = useLocation();
  const { cards, units } = useLoaderData<typeof starcraftLoader>();
  const kind: ScCard["kind"] = location.pathname.includes("/factions/") ? "faction" : "tactical";
  const listPath = kind === "faction" ? "/starcraft/factions" : "/starcraft/tactical";
  const listName = kind === "faction" ? "Faction Cards" : "Tactical Cards";

  const { card, prev, next } = useMemo(() => cardNeighbours(cards, id), [cards, id]);
  const backTo = (location.state as LocationState | null)?.from || listPath;

  if (!card || card.kind !== kind) {
    return (
      <div className="container">
        <Link to={listPath} className="back-link">
          ← Back to {listName}
        </Link>
        <div className="empty-state panel">
          <h2>Card not found</h2>
          <p>
            No {kind === "faction" ? "Faction" : "Tactical"} Card has the ID “{id}”.
          </p>
        </div>
      </div>
    );
  }

  const factionCard = (name: string) => cards.find((c) => c.kind === "faction" && c.name === name);
  // What a Faction Card unlocks: units only its army can field, tokens it gives for free, and
  // Tactical Cards limited to it.
  const onlyWith = units.filter((u) => scOnRoster(u) && u.subFactions.includes(card.name));
  const granted = units.filter((u) => u.grantedBy.includes(card.name));
  const tacticals = cards.filter((c) => c.kind === "tactical" && c.subFactions.includes(card.name));
  const slots = slotsText(card.slots);

  return (
    <div className={`container card-page sc-faction--${card.faction.toLowerCase()}`}>
      <Link to={backTo} className="back-link">
        ← Back to {listName}
      </Link>

      <div className="tactic-detail">
        <div className="detail__head">
          <span className="code">{card.faction}</span>
          <h1>{card.name}</h1>
          <p className="alias">
            {kind === "faction" ? "Faction Card" : "Tactical Card"}
            {card.subFactions.length > 0 && ` · only with the ${card.subFactions.join(" or ")} Faction Card`}
          </p>
        </div>

        <section className="section panel" aria-labelledby="h-card">
          <h2 id="h-card">Card</h2>
          <dl className="tactic-facts">
            {kind === "tactical" && (
              <div>
                <dt>Cost</dt>
                <dd>
                  <GasCost gas={card.gas} /> Vespene Gas
                </dd>
              </div>
            )}
            <div>
              <dt>{kind === "faction" ? "Army slots" : "Adds slots"}</dt>
              <dd>{slots || "None"}</dd>
            </div>
            {card.subFactions.length > 0 && (
              <div>
                <dt>Only with</dt>
                <dd>
                  {card.subFactions.map((s) => {
                    const f = factionCard(s);
                    return f ? (
                      <Link key={s} className="chip" to={cardPath(f)}>
                        {s}
                      </Link>
                    ) : (
                      <span key={s}>{s}</span>
                    );
                  })}
                </dd>
              </div>
            )}
            <div>
              <dt>Copies</dt>
              <dd>{card.unique ? "Unique: one per army" : "Not unique"}</dd>
            </div>
          </dl>
        </section>

        <section className="section panel" aria-labelledby="h-effects">
          <h2 id="h-effects">{card.effects.length === 1 ? "Effect" : "Effects"}</h2>
          <div className="sc-effects">
            {card.effects.map((e) => (
              <EffectBlock key={e.name} effect={parseEffect(e)} />
            ))}
          </div>
        </section>

        {kind === "faction" && (onlyWith.length > 0 || granted.length > 0 || tacticals.length > 0) && (
          <section className="section panel" aria-labelledby="h-unlocks">
            <h2 id="h-unlocks">Only in this army</h2>
            <dl className="tactic-facts">
              {onlyWith.length > 0 && (
                <div>
                  <dt>Units</dt>
                  <dd className="chip-row">
                    {onlyWith.map((u) => (
                      <Link key={u.index} className="chip" to={`/starcraft/unit/${u.index}`}>
                        {u.name}
                      </Link>
                    ))}
                  </dd>
                </div>
              )}
              {granted.length > 0 && (
                <div>
                  <dt>Free tokens</dt>
                  <dd className="chip-row">
                    {granted.map((u) => (
                      <Link key={u.index} className="chip" to={`/starcraft/unit/${u.index}`}>
                        {u.name}
                      </Link>
                    ))}
                  </dd>
                </div>
              )}
              {tacticals.length > 0 && (
                <div>
                  <dt>Tactical Cards</dt>
                  <dd className="chip-row">
                    {tacticals.map((c) => (
                      <Link key={c.index} className="chip" to={cardPath(c)}>
                        {c.name}
                      </Link>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        )}
      </div>

      <nav className="prev-next" aria-label={`Browse ${listName}`}>
        {prev ? (
          <Link to={cardPath(prev)} state={location.state} className="panel prev">
            <small>← Previous · {prev.faction}</small>
            <span>{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={cardPath(next)} state={location.state} className="panel next">
            <small>Next · {next.faction} →</small>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default ScCardScreen;
