import KeywordText from "../components/KeywordText";
import { useState, useEffect, useMemo } from "react";
import { Link, Navigate, useParams, useLocation } from "react-router";
import { useCharacters } from "../data";
import { cardSide, type Side } from "../cardSide";
import CharacterArt from "../components/CharacterArt";
import GruntIcon from "../components/GruntIcon";
import { gruntsOf, isGrunt } from "../../../shared/grunts.ts";
import {
  altFormsOf,
  hostOf,
  onRoster,
  reservesOf,
} from "../../../shared/forms.ts";
import {
  show,
  speedName,
  isYes,
  isStub,
  compareExpansion,
  shownAffiliations,
} from "../utils";
import type {
  Attack,
  AttackType,
  Character,
  Defence,
  Statistics,
  Superpower,
  SuperpowerType,
  ExtraCard,
} from "../../../shared/types";

const SIDES: Side[] = ["healthy", "injured"];

// CSS class suffix for an attack type, e.g. "Physical" -> "physical".
const typeClass = (type: AttackType) => type.toLowerCase();

// A small symbol per superpower type, so they can be told apart at a glance.
const POWER_ICONS: Record<SuperpowerType, string> = {
  Active: "▶", // ▶ used on your own activation
  Reactive: "↺", // ↺ triggers in response to something
  Passive: "●", // ● always on
  Leadership: "★", // ★ team leader
};

// One superpower, styled by its type, with its power cost on the right.
const PowerBlock = ({ power: p }: { power: Superpower }) => (
  <div className={`power power--${p.type.toLowerCase()}`}>
    <div className="power__top">
      <div className="power__head">
        <span className="power__type">
          <span className="power__icon" aria-hidden="true">
            {POWER_ICONS[p.type]}
          </span>
          {p.type}
        </span>
        <span className="power__name">
          <KeywordText text={p.name} game="crisisPowerName" />
        </span>
      </div>
      {p.cost !== undefined && (
        <dl className="power__cost">
          <dt>Power</dt>
          <dd>{p.cost}</dd>
        </dl>
      )}
    </div>
    {p.text && (
      <p>
        <KeywordText text={p.text} game="crisis" />
      </p>
    )}
  </div>
);

// One attack: name, type, Range, Strength and Power cost, then its effects.
const AttackBlock = ({ attack: a }: { attack: Attack }) => (
  <div className={`attack attack--${typeClass(a.type)}`}>
    <div className="attack__top">
      <div>
        <span className="attack__name">{a.name}</span>
        <span className={`attack__type type-${typeClass(a.type)}`}>
          {a.type}
        </span>
      </div>
      <dl className="attack__nums">
        <div className="attack__num">
          <dt>Range</dt>
          <dd>{show(a.range)}</dd>
        </div>
        <div className="attack__num">
          <dt>Strength</dt>
          <dd>{show(a.damage)}</dd>
        </div>
        <div className="attack__num attack__num--power">
          <dt>Power</dt>
          <dd>{show(a.cost)}</dd>
        </div>
      </dl>
    </div>
    {a.desc.length > 0 && (
      <ul>
        {a.desc.map((line) => (
          <li key={line}>
            <KeywordText text={line} game="crisis" />
          </li>
        ))}
      </ul>
    )}
  </div>
);

// The stat card of a grunt unit or an alternate form, shown inside the profile it belongs to.
const LinkedCard = ({ character: g }: { character: Character }) => {
  const { statistics: s, defence: d } = g;
  const grunt = isGrunt(g);
  return (
    <article className="grunt-card" id={`card-${g.index}`}>
      <div className="grunt-card__head">
        <div className="grunt-card__art">
          <CharacterArt
            character={g}
            alt={`${g.name} miniature`}
            placeholderSize="2rem"
          />
        </div>
        <div>
          <h3>{g.name}</h3>
          <p className="grunt-card__meta">
            {grunt ? (
              <>
                <GruntIcon /> Grunt
              </>
            ) : (
              <>Threat {show(s.points)}</>
            )}{" "}
            · {g.expansion}
            {g.baseType && g.baseType !== "TBD" ? ` · ${g.baseType} base` : ""}
          </p>
        </div>
      </div>
      <div className="grunt-card__stats">
        <div className="stat">
          <b>{show(s.health)}</b>
          <span>Stamina</span>
        </div>
        <div className="stat">
          <b>{show(s.speed)}</b>
          <span>Speed</span>
        </div>
        <div className="stat">
          <b>{show(s.height)}</b>
          <span>Size</span>
        </div>
        <div className="stat stat--physical">
          <b>{show(d.physical)}</b>
          <span>Physical</span>
        </div>
        <div className="stat stat--energy">
          <b>{show(d.energy)}</b>
          <span>Energy</span>
        </div>
        <div className="stat stat--mystic">
          <b>{show(d.mystic)}</b>
          <span>Mystic</span>
        </div>
      </div>
      {g.attacks.map((att) => (
        <AttackBlock key={att.name} attack={att} />
      ))}
      {g.superpowers.map((p) => (
        <PowerBlock key={p.name} power={p} />
      ))}
    </article>
  );
};

// "Horsemen Card" -> "Horsemen Cards"; a mix of kinds falls back to "Other Cards".
const extraCardsHeading = (cards: ExtraCard[]) => {
  const kinds = new Set(cards.map((c) => c.kind));
  return kinds.size === 1 ? `${cards[0].kind}s` : "Other Cards";
};

interface Neighbours {
  character?: Character;
  prev?: Character | null;
  next?: Character | null;
}

interface LocationState {
  from?: string;
}

const CharacterScreen = () => {
  const { id } = useParams<"id">();
  const location = useLocation();
  const characters = useCharacters();
  // Which side of the stat card to show; only characters with an `injured` block can switch.
  const [side, setSide] = useState<Side>("healthy");
  // Each character opens on the healthy side: when the page moves to another character, reset it
  // during render (React's pattern for adjusting state when a prop changes), not in an effect,
  // which would first draw the new character on the old side.
  const [sideFor, setSideFor] = useState(id);
  if (sideFor !== id) {
    setSideFor(id);
    setSide("healthy");
  }

  // Arriving from a grunt's or alternate form's old link (#card-…), scroll to its card. It runs
  // again for a new character even when the link's #card-… is the same, hence `id`.
  useEffect(() => {
    if (location.hash.startsWith("#card-"))
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    // oxlint-disable-next-line react/exhaustive-effect-dependencies -- `id` is on purpose (above)
  }, [id, location.hash]);

  // Prev / next follow release order, like flipping through the binder.
  const { character, prev, next } = useMemo<Neighbours>(() => {
    // Grunts and alternate forms aren't on the roster, so browsing skips them.
    const ordered = characters
      .filter((c) => onRoster(c, characters))
      .sort((a, b) => compareExpansion(a.expansion, b.expansion));
    const i = ordered.findIndex((c) => c.index === id);
    return {
      character: characters.find((c) => c.index === id),
      prev: i > 0 ? ordered[i - 1] : null,
      next: i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : null,
    };
  }, [characters, id]);

  const backTo = (location.state as LocationState | null)?.from || "/mcp";

  // A grunt's or alternate form's own page goes to the profile it belongs to.
  const owner = character && hostOf(character, characters);
  if (character && owner)
    return (
      <Navigate
        to={`/mcp/character/${owner.index}#card-${character.index}`}
        state={location.state}
        replace
      />
    );

  if (!character) {
    return (
      <div className="container">
        <Link to="/mcp" className="back-link">
          ← Back to roster
        </Link>
        <div className="empty-state panel">
          <h2>Character not found</h2>
          <p>No character has the ID “{id}”.</p>
        </div>
      </div>
    );
  }

  const stub = isStub(character);
  const card = cardSide(character, side);
  const {
    injured,
    statistics: s,
    defence: d,
    attacks,
    superpowers: powers,
  } = card;
  const changedStat = (key: keyof Statistics) =>
    card.changedStats.includes(key);
  const changedDef = (key: keyof Defence) => card.changedDefence.includes(key);
  const affiliations = shownAffiliations(character);
  const grunts = gruntsOf(character, characters);
  const forms = altFormsOf(character, characters);
  // On its own page a character with an alternate form is titled as its stat card names it,
  // "Wasp (Normal)", to pair with the "Wasp (Tiny)" card below. The roster shows just "Wasp".
  const title =
    forms.length > 0 && !character.name.endsWith(")")
      ? `${character.name} (Normal)`
      : character.name;
  const reserves = reservesOf(character, characters);

  return (
    <div className="container">
      <Link to={backTo} className="back-link">
        ← Back to roster
      </Link>

      <div className="detail">
        {/* Left: art */}
        <div>
          <div className="detail__art">
            <CharacterArt
              character={character}
              alt={`${character.name} miniature`}
              placeholderSize="8rem"
            />
          </div>
        </div>

        {/* Right: stat card */}
        <div>
          <div className="detail__head">
            <span className="code">{character.expansion}</span>
            <h1>{title}</h1>
            {character.alias && <p className="alias">{character.alias}</p>}
          </div>

          <section className="section panel" aria-labelledby="h-collection">
            <h2 id="h-collection">Collection</h2>
            <div className="collection-row">
              <span
                className={`collection-pill owned ${isYes(character.owned) ? "is-yes" : ""}`}
              >
                {isYes(character.owned) ? "✓ Owned" : "Not owned"}
              </span>
              <span
                className={`collection-pill painted ${isYes(character.painted) ? "is-yes" : ""}`}
              >
                {isYes(character.painted) ? "✓ Painted" : "Unpainted"}
              </span>
              {character.baseType && character.baseType !== "TBD" && (
                <span className="collection-pill">
                  {character.baseType} base
                </span>
              )}
            </div>
          </section>

          <section className="section panel" aria-labelledby="h-stats">
            <div className="section__head">
              <h2 id="h-stats">Statistics</h2>
              {card.hasInjuredSide && (
                <div
                  className="view-toggle"
                  role="group"
                  aria-label="Stat card side"
                >
                  {SIDES.map((key) => (
                    <button
                      key={key}
                      type="button"
                      className={`view-toggle__btn view-toggle__btn--${key}`}
                      aria-pressed={side === key}
                      onClick={() => setSide(key)}
                    >
                      {key === "healthy" ? "Healthy" : "Injured"}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {injured && (
              <p className="side-note">
                Injured side. Values that change from the healthy side are
                highlighted
                {card.attacksChanged || card.superpowersChanged
                  ? ", and the attacks and superpowers below are the injured versions"
                  : ""}
                .
              </p>
            )}
            {stub ? (
              <p className="pending-note">
                Stats pending. This character's stat card hasn't been entered
                yet.
              </p>
            ) : (
              <>
                <div className="stat-row">
                  {isGrunt(character) ? (
                    <div
                      className="stat stat--grunt"
                      title="Grunt unit: no threat of its own"
                    >
                      <b>
                        <GruntIcon />
                      </b>
                      <span>Grunt</span>
                    </div>
                  ) : (
                    <div className="stat stat--threat">
                      <b>{show(s.points)}</b>
                      <span>Threat</span>
                    </div>
                  )}
                  <div
                    className={`stat ${changedStat("health") ? "is-changed" : ""}`}
                  >
                    <b>{show(s.health)}</b>
                    <span>Stamina</span>
                  </div>
                  <div
                    className={`stat ${changedStat("speed") ? "is-changed" : ""}`}
                  >
                    <b>{show(s.speed)}</b>
                    <span>Speed · {speedName(s.speed)}</span>
                  </div>
                  <div
                    className={`stat ${changedStat("height") ? "is-changed" : ""}`}
                  >
                    <b>{show(s.height)}</b>
                    <span>Size</span>
                  </div>
                </div>

                <h2 style={{ marginTop: "1rem" }}>Defence</h2>
                <div className="def-row">
                  <div
                    className={`stat stat--physical ${changedDef("physical") ? "is-changed" : ""}`}
                  >
                    <b>{show(d.physical)}</b>
                    <span>Physical</span>
                  </div>
                  <div
                    className={`stat stat--energy ${changedDef("energy") ? "is-changed" : ""}`}
                  >
                    <b>{show(d.energy)}</b>
                    <span>Energy</span>
                  </div>
                  <div
                    className={`stat stat--mystic ${changedDef("mystic") ? "is-changed" : ""}`}
                  >
                    <b>{show(d.mystic)}</b>
                    <span>Mystic</span>
                  </div>
                </div>
              </>
            )}
          </section>

          <section className="section panel" aria-labelledby="h-aff">
            <h2 id="h-aff">Affiliations</h2>
            {affiliations.length ? (
              <div className="chips">
                {affiliations.map((a) => (
                  <Link
                    key={a}
                    className="chip"
                    to={`/?affiliation=${encodeURIComponent(a)}`}
                  >
                    {a}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="pending-note">No affiliation listed yet.</p>
            )}
          </section>

          {attacks.length > 0 && (
            <section className="section panel" aria-labelledby="h-attacks">
              <h2 id="h-attacks">
                Attacks
                {card.attacksChanged && (
                  <span className="side-tag">Injured</span>
                )}
              </h2>
              {attacks.map((att) => (
                <AttackBlock key={att.name} attack={att} />
              ))}
            </section>
          )}

          {powers.length > 0 && (
            <section className="section panel" aria-labelledby="h-powers">
              <h2 id="h-powers">
                Superpowers
                {card.superpowersChanged && (
                  <span className="side-tag">Injured</span>
                )}
              </h2>
              {powers.map((p) => (
                <PowerBlock key={p.name} power={p} />
              ))}
            </section>
          )}

          {grunts.length > 0 && (
            <section className="section panel" aria-labelledby="h-grunts">
              <h2 id="h-grunts">Grunts</h2>
              <p className="side-note">
                Grunt units {character.name} brings into play. They have no
                Threat of their own.
              </p>
              {grunts.map((g) => (
                <LinkedCard key={g.index} character={g} />
              ))}
            </section>
          )}

          {forms.length > 0 && (
            <section className="section panel" aria-labelledby="h-forms">
              <h2 id="h-forms">
                {forms.length === 1 ? "Alternate Form" : "Alternate Forms"}
              </h2>
              <p className="side-note">
                The stat card {character.name} transforms into during the game.
              </p>
              {forms.map((f) => (
                <LinkedCard key={f.index} character={f} />
              ))}
            </section>
          )}

          {reserves.length > 0 && (
            <section className="section panel" aria-labelledby="h-reserves">
              <h2 id="h-reserves">Reserve</h2>
              <p className="side-note">
                The character {character.name} places into play during the
                game. It isn't picked for the squad on its own.
              </p>
              {reserves.map((r) => (
                <LinkedCard key={r.index} character={r} />
              ))}
            </section>
          )}

          {character.extraCards && character.extraCards.length > 0 && (
            <section className="section panel" aria-labelledby="h-extra-cards">
              <h2 id="h-extra-cards">
                {extraCardsHeading(character.extraCards)}
              </h2>
              {character.extraCards.map((c) => (
                <article key={c.name} className="extra-card">
                  <h3 className="extra-card__name">{c.name}</h3>
                  {c.eligible && c.eligible.length > 0 && (
                    <p className="extra-card__eligible">
                      <span className="extra-card__label">Can be assigned to</span>
                      {c.eligible.map((otherId, i) => {
                        const who = characters.find((o) => o.index === otherId);
                        return (
                          <span key={otherId}>
                            {i > 0 && ", "}
                            {who ? (
                              <Link to={`/mcp/character/${otherId}`}>{who.name}</Link>
                            ) : (
                              otherId
                            )}
                          </span>
                        );
                      })}
                    </p>
                  )}
                  {c.rules?.map((r, i) => (
                    <p key={i} className="extra-card__rule">
                      <KeywordText text={r} game="crisis" />
                    </p>
                  ))}
                  {c.superpowers?.map((p) => (
                    <PowerBlock key={p.name} power={p} />
                  ))}
                </article>
              ))}
            </section>
          )}
        </div>
      </div>

      <nav className="prev-next" aria-label="Browse characters">
        {prev ? (
          <Link
            to={`/mcp/character/${prev.index}`}
            state={location.state}
            className="panel prev"
          >
            <small>← Previous · {prev.expansion}</small>
            <span>{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/mcp/character/${next.index}`}
            state={location.state}
            className="panel next"
          >
            <small>Next · {next.expansion} →</small>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default CharacterScreen;
