import { useMemo } from "react";
import { Link, useLoaderData, useLocation, useParams } from "react-router";
import type { tacticsLoader } from "../data";
import { isYes } from "../utils";
import { tacticNeighbours } from "../tactics";
import { CardText, FormatTag, TimingBadge } from "../components/TacticCards";

interface LocationState {
  from?: string;
}

// One Team Tactic card: owned status, format, timing, who can play it and what it does.
// Previous / Next step through the cards in name order, like the Team Tactics page.
const TacticScreen = () => {
  const { id } = useParams<"id">();
  const location = useLocation();
  const cards = useLoaderData<typeof tacticsLoader>();

  const { card, prev, next } = useMemo(
    () => tacticNeighbours(cards, id),
    [cards, id],
  );

  const backTo = (location.state as LocationState | null)?.from || "/mcp/tactics";

  if (!card) {
    return (
      <div className="container">
        <Link to="/mcp/tactics" className="back-link">
          ← Back to Team Tactics
        </Link>
        <div className="empty-state panel">
          <h2>Card not found</h2>
          <p>No Team Tactic card has the ID “{id}”.</p>
        </div>
      </div>
    );
  }

  const owned = isYes(card.owned);

  return (
    <div className="container card-page">
      <Link to={backTo} className="back-link">
        ← Back to Team Tactics
      </Link>

      <div className="tactic-detail">
        <div className="detail__head">
          {card.pack && <span className="code">{card.pack}</span>}
          <h1>{card.name}</h1>
          <p className="alias">Team Tactic card</p>
        </div>

        <section className="section panel" aria-labelledby="h-collection">
          <h2 id="h-collection">Collection</h2>
          <div className="collection-row">
            <span className={`collection-pill owned ${owned ? "is-yes" : ""}`}>
              {owned ? "✓ Owned" : "Not owned"}
            </span>
            <FormatTag standard={card.standard} />
          </div>
        </section>

        <section className="section panel" aria-labelledby="h-card">
          <h2 id="h-card">Card</h2>
          <dl className="tactic-facts">
            <div>
              <dt>Timing</dt>
              <dd>
                {card.timing ? (
                  <TimingBadge timing={card.timing} />
                ) : (
                  <span className="pending-note">Not entered yet</span>
                )}
              </dd>
            </div>
            {card.affiliation && (
              <div>
                <dt>Affiliation</dt>
                <dd>
                  {card.affiliation === "Unaffiliated" ? (
                    "Unaffiliated: any team can use it"
                  ) : (
                    <Link
                      className="chip"
                      to={`/mcp/tactics?q=${encodeURIComponent(card.affiliation)}`}
                    >
                      {card.affiliation}
                    </Link>
                  )}
                </dd>
              </div>
            )}
            {card.characters && (
              <div>
                <dt>Characters</dt>
                <dd>{card.characters}</dd>
              </div>
            )}
            {card.pack && (
              <div>
                <dt>Pack</dt>
                <dd>{card.pack}</dd>
              </div>
            )}
          </dl>
        </section>

        <section className="section panel" aria-labelledby="h-effect">
          <h2 id="h-effect">Effect</h2>
          {card.text ? (
            <CardText text={card.text} className="tactic-detail__text" />
          ) : (
            <p className="pending-note">
              This card's text hasn't been entered yet.
            </p>
          )}
        </section>
      </div>

      <nav className="prev-next" aria-label="Browse Team Tactic cards">
        {prev ? (
          <Link
            to={`/mcp/tactics/${prev.index}`}
            state={location.state}
            className="panel prev"
          >
            <small>← Previous</small>
            <span>{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/mcp/tactics/${next.index}`}
            state={location.state}
            className="panel next"
          >
            <small>Next →</small>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default TacticScreen;
