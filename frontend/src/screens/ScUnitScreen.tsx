import KeywordText from "../components/KeywordText";
import ScUnitArt from "../components/ScUnitArt";
import { useEffect } from "react";
import {
  Link,
  Navigate,
  useLoaderData,
  useLocation,
  useParams,
} from "react-router";
import { SC_FACTIONS, SC_SLOTS, squadText } from "../scRoster";
import {
  builtAsSelf,
  scOnRoster,
  summonersOf,
  tokensOf,
  variantsOf,
  type ScAbility,
  type ScBox,
  type ScFaction,
  type ScUnit,
  type ScUpgradeCost,
  type ScWeapon,
} from "../../../shared/starcraft";
import type { starcraftLoader } from "../data";

interface LocationState {
  from?: string;
}

const TIMING_ICONS: Record<string, string> = {
  Active: "▶", // used on your own activation
  Reaction: "↺", // triggers in response to something
  Passive: "●", // always on
};

/** "+10 / +20 minerals" for an upgrade on a unit with a small and a large squad. */
const upgradeText = (c: ScUpgradeCost) =>
  `Upgrade +${c.small}${c.large !== undefined && c.large !== c.small ? ` / +${c.large}` : ""} minerals`;

// One weapon: name, phase and target, its numbers, then its keywords.
const WeaponBlock = ({ weapon: w }: { weapon: ScWeapon }) => {
  const melee = w.range === "E";
  return (
    <div
      className={`attack sc-weapon ${melee ? "sc-weapon--melee" : "sc-weapon--ranged"}`}
    >
      <div className="attack__top">
        <div>
          <span className="attack__name">{w.name}</span>
          <span className="attack__type">
            {melee ? "Close combat" : "Ranged"}
          </span>
          <span className="sc-weapon__target">vs {w.target}</span>
        </div>
        <dl className="attack__nums">
          <div className="attack__num">
            <dt>Range</dt>
            <dd>{melee ? "E" : `${w.range}"`}</dd>
          </div>
          <div className="attack__num">
            <dt>RoA</dt>
            <dd>{w.roa}</dd>
          </div>
          <div className="attack__num">
            <dt>Hit</dt>
            <dd>{w.hit}</dd>
          </div>
          <div className="attack__num">
            <dt>Dmg</dt>
            <dd>{w.damage}</dd>
          </div>
        </dl>
      </div>
      <ul>
        {w.surge && (
          <li>
            Surge vs {w.surge}: {w.surgeDice ?? "–"}
          </li>
        )}
        {w.keywords.map((k) => (
          <li key={k}>
            <KeywordText text={k} game="starcraft" />
          </li>
        ))}
        {w.replaces && <li>Replaces {w.replaces}</li>}
        {w.upgrade && <li className="sc-upgrade">{upgradeText(w.upgrade)}</li>}
      </ul>
    </div>
  );
};

// One ability, styled by its timing, with what it costs to use on the right.
const AbilityBlock = ({ ability: a }: { ability: ScAbility }) => (
  <div className={`power power--${(a.timing ?? "passive").toLowerCase()}`}>
    <div className="power__top">
      <div className="power__head">
        <span className="power__type">
          {a.timing && (
            <span className="power__icon" aria-hidden="true">
              {TIMING_ICONS[a.timing]}
            </span>
          )}
          {a.timing ?? "Ability"} · {a.phase}
        </span>
        <span className="power__name">{a.name}</span>
      </div>
      {a.cost && (
        <dl className="power__cost sc-ability-cost">
          <dt>Cost</dt>
          <dd>{a.cost}</dd>
        </dl>
      )}
    </div>
    <p>
      <KeywordText text={a.text} game="starcraft" />
    </p>
    {a.upgrade && <p className="sc-upgrade">{upgradeText(a.upgrade)}</p>}
  </div>
);

// A unit's stat line: HP, armour, evade, speed, then shield, size and combat range when it has them.
const StatRow = ({ unit: u }: { unit: ScUnit }) => {
  const stats: [label: string, value: string | number][] = [
    ["HP", u.stats.hp],
    ["Armour", u.stats.armour],
    ["Evade", u.stats.evade],
    ["Speed", u.stats.speed],
    ...(u.stats.shield !== null
      ? [["Shield", u.stats.shield] as [string, number]]
      : []),
    ...(u.stats.size !== null
      ? [["Size", u.stats.size] as [string, number]]
      : []),
    ...(u.combatRange !== null
      ? [["Combat range", `${u.combatRange}"`] as [string, string]]
      : []),
  ];
  return (
    <div className="stat-row sc-stat-row">
      {stats.map(([label, value]) => (
        <div
          key={label}
          className={`stat ${label === "Shield" ? "stat--shield" : ""}`}
        >
          <b>{value}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
};

// Squad sizes with their minerals and supply, and the supply chart as models are lost.
const Squads = ({ unit: u }: { unit: ScUnit }) => (
  <div className="sc-squads">
    <table className="sc-table">
      <thead>
        <tr>
          <th scope="col">Squad</th>
          <th scope="col">Models</th>
          <th scope="col">Minerals</th>
          <th scope="col">Supply</th>
        </tr>
      </thead>
      <tbody>
        {u.squads.map((s, i) => (
          <tr key={i}>
            <th scope="row">
              {u.squads.length === 1
                ? "Only size"
                : i === 0
                  ? "Small"
                  : "Large"}
            </th>
            <td>{s.models}</td>
            <td className="sc-minerals">{s.minerals}</td>
            <td>{s.supply}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {u.supplyChart.length > 1 && (
      <p className="side-note">
        Supply as models are lost:{" "}
        {u.supplyChart
          .map((c) => `${c.models} models → ${c.supply}`)
          .join(" · ")}
      </p>
    )}
  </div>
);

// Everything on a unit card: used for the unit itself and, smaller, for its variants and tokens.
const Profile = ({ unit: u, level }: { unit: ScUnit; level: 2 | 3 }) => {
  const H = level === 2 ? "h2" : "h3";
  const id = (s: string) => `h-${u.index}-${s}`;
  const Section = level === 2 ? "section" : "div";
  const cls = level === 2 ? "section panel" : "sc-sub";
  return (
    <>
      <Section className={cls} aria-labelledby={id("stats")}>
        <H id={id("stats")}>Statistics</H>
        <StatRow unit={u} />
        {u.tags.length > 0 && (
          <div className="chips sc-tags">
            {u.tags.map((t) => (
              <span key={t} className="chip chip--small">
                {t}
              </span>
            ))}
          </div>
        )}
      </Section>
      {u.slot !== "Other" && (
        <Section className={cls} aria-labelledby={id("squads")}>
          <H id={id("squads")}>Squad sizes</H>
          <Squads unit={u} />
        </Section>
      )}
      {u.weapons.length > 0 && (
        <Section className={cls} aria-labelledby={id("weapons")}>
          <H id={id("weapons")}>Weapons</H>
          {u.weapons.map((w) => (
            <WeaponBlock key={w.name} weapon={w} />
          ))}
        </Section>
      )}
      {u.abilities.length > 0 && (
        <Section className={cls} aria-labelledby={id("abilities")}>
          <H id={id("abilities")}>Abilities</H>
          {u.abilities.map((a) => (
            <AbilityBlock key={a.name} ability={a} />
          ))}
        </Section>
      )}
    </>
  );
};

// A variant card or token shown on its unit's page, folded away until opened.
const ExtraUnit = ({ unit: u, note }: { unit: ScUnit; note: string }) => (
  <details className="sc-extra panel" id={`card-${u.index}`}>
    <summary>
      <span className="sc-extra__name">{u.name}</span>
      <span className="sc-extra__meta">
        {note}
        {u.variantOf &&
          u.owned > 0 &&
          ` · ${u.owned} built${u.painted ? `, ${u.painted} painted` : ""}`}
        {u.slot !== "Other" &&
          ` · ${u.slot} · ${u.squads.map((s) => `${s.models} for ${s.minerals}`).join(" / ")} minerals`}
      </span>
    </summary>
    <div className="sc-extra__body">
      <Profile unit={u} level={3} />
    </div>
  </details>
);

/** The order units are browsed in with Previous and Next: the roster's default order. */
const rosterOrder = (units: ScUnit[]) =>
  units
    .filter(scOnRoster)
    .sort(
      (a, b) =>
        SC_FACTIONS.indexOf(a.faction) - SC_FACTIONS.indexOf(b.faction) ||
        SC_SLOTS.indexOf(a.slot) - SC_SLOTS.indexOf(b.slot) ||
        a.name.localeCompare(b.name),
    );

// What I own of a unit: its models and the squads they make, and the boxes its models come in.
/** A box's notes for a unit page: its general note, plus the note about this unit's faction's half
 * of a two-faction box, never the other army's. */
const boxNotes = (b: ScBox, faction: ScFaction): string[] =>
  [b.note, b.factionNotes?.[faction]].filter((n): n is string => !!n);

const Collection = ({
  unit: u,
  units,
  boxes,
}: {
  unit: ScUnit;
  units: ScUnit[];
  boxes: ScBox[];
}) => {
  const mine = boxes.filter((b) => u.boxes.includes(b.index));
  const id = u.variantOf ?? u.index;
  const squads = squadText(u, u.owned);
  const paintedSquads = squadText(u, u.painted);
  // How the models are built: as the unit itself and as each variant card, with the squads each makes.
  const self = builtAsSelf(u);
  const builds = u.builtAs.length
    ? [
        { unit: u, ...self },
        ...u.builtAs.map((b) => ({
          ...b,
          unit: units.find((x) => x.index === b.unit)!,
        })),
      ]
    : [];
  return (
    <section className="section panel" aria-labelledby="h-collection">
      <h2 id="h-collection">Collection</h2>
      <div className="collection-row">
        <span className={`collection-pill owned ${u.owned ? "is-yes" : ""}`}>
          {u.owned
            ? `✓ ${u.owned} ${u.owned === 1 ? "model" : "models"}`
            : "Not owned"}
        </span>
        <span
          className={`collection-pill painted ${u.owned && u.painted === u.owned ? "is-yes" : ""}`}
        >
          {!u.owned
            ? "Unpainted"
            : u.painted === u.owned
              ? "✓ All painted"
              : `${u.painted} of ${u.owned} painted`}
        </span>
        {u.preordered > 0 && (
          <span className="collection-pill preorder is-yes">
            {u.preordered} {u.preordered === 1 ? "model" : "models"} on preorder
          </span>
        )}
      </div>
      {builds.length > 0 && (
        <table className="sc-table sc-builds">
          <thead>
            <tr>
              <th scope="col">Built as</th>
              <th scope="col">Models</th>
              <th scope="col">Painted</th>
              <th scope="col">Enough for</th>
            </tr>
          </thead>
          <tbody>
            {builds.map((b) => (
              <tr key={b.unit.index}>
                <th scope="row">{b.unit.name}</th>
                <td>{b.models}</td>
                <td>{b.painted}</td>
                <td className="sc-builds__squads">
                  {squadText(b.unit, b.models) || "–"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {u.owned > 0 && squads && !builds.length && (
        <p className="sc-squad-count">
          Enough for <strong>{squads}</strong>
          {u.painted > 0 && u.painted < u.owned && paintedSquads && (
            <> · painted: {paintedSquads}</>
          )}
        </p>
      )}
      {mine.length ? (
        <table className="sc-table sc-boxes">
          <thead>
            <tr>
              <th scope="col">Box</th>
              <th scope="col">In the box</th>
              <th scope="col">Owned</th>
              <th scope="col">Painted</th>
            </tr>
          </thead>
          <tbody>
            {mine.map((b) => (
              <tr key={b.index}>
                <th scope="row">
                  {b.name}
                  {b.preordered > 0 && (
                    <span className="flag flag--preorder">
                      {b.preordered} on preorder
                    </span>
                  )}
                  {boxNotes(b, u.faction).map((n) => (
                    <small key={n}>{n}</small>
                  ))}
                </th>
                <td>{b.contents.find((c) => c.unit === id)?.models}</td>
                <td>{b.owned}</td>
                <td>{b.painted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="side-note">
          Archon hasn't listed a box for this unit yet.
        </p>
      )}
    </section>
  );
};

// One StarCraft unit's page, with the variant cards that use its models and the tokens it brings.
const ScUnitScreen = () => {
  const { units, boxes } = useLoaderData<typeof starcraftLoader>();
  const { id } = useParams();
  const location = useLocation();
  const backTo = (location.state as LocationState | null)?.from || "/starcraft";
  const unit = units.find((u) => u.index === id);

  // A link to a variant or token (#card-…) opens its folded panel and scrolls to it, again on a new
  // unit's page even when the #card-… is the same, hence `id`.
  useEffect(() => {
    const el = location.hash
      ? document.getElementById(location.hash.slice(1))
      : null;
    if (el instanceof HTMLDetailsElement) {
      el.open = true;
      el.scrollIntoView({ block: "start" });
    }
    // oxlint-disable-next-line react/exhaustive-effect-dependencies -- `id` is on purpose (above)
  }, [location.hash, id]);

  // Variants and tokens live on another unit's page: send their links there.
  if (unit && !scOnRoster(unit)) {
    const host = unit.variantOf ?? summonersOf(unit, units)[0]?.index;
    if (host)
      return (
        <Navigate
          to={`/starcraft/unit/${host}#card-${unit.index}`}
          state={location.state}
          replace
        />
      );
  }

  if (!unit) {
    return (
      <div className="container">
        <Link to="/starcraft" className="back-link">
          ← Back to units
        </Link>
        <div className="empty-state panel">
          <h2>Unit not found</h2>
          <p>No unit has the ID “{id}”.</p>
        </div>
      </div>
    );
  }

  const variants = variantsOf(unit, units);
  const tokens = [unit, ...variants].flatMap((u) => tokensOf(u, units));
  const order = rosterOrder(units);
  const at = order.indexOf(unit);
  const prev = order[at - 1];
  const next = order[at + 1];

  return (
    <div className={`container sc-faction--${unit.faction.toLowerCase()}`}>
      <Link to={backTo} className="back-link">
        ← Back to units
      </Link>

      <div className="detail">
        <div>
          <div className="detail__art sc-detail-art">
            <ScUnitArt
              unit={unit}
              alt={`${unit.name} miniatures`}
              placeholderSize="8rem"
            />
          </div>
        </div>

        <div>
          <div className="detail__head">
            <span className="code">
              {unit.faction} · {unit.slot}
              {unit.unique ? " · Unique" : ""}
            </span>
            <h1>{unit.name}</h1>
            {unit.subFactions.length > 0 && (
              <p className="alias">
                Only with the {unit.subFactions.join(" or ")} Faction Card
              </p>
            )}
            {unit.excludes.length > 0 && (
              <p className="alias">
                Can't be in the same army as{" "}
                {unit.excludes
                  .map((x) => units.find((u) => u.index === x)?.name ?? x)
                  .join(", ")}
              </p>
            )}
          </div>

          <Collection unit={unit} units={units} boxes={boxes} />

          <Profile unit={unit} level={2} />

          {variants.length > 0 && (
            <section className="section panel" aria-labelledby="h-variants">
              <h2 id="h-variants">Variant cards</h2>
              <p className="side-note">
                These unit cards use the {unit.name}'s models. Models you build
                as one count for that card; the rest count as the {unit.name}.
              </p>
              {variants.map((v) => (
                <ExtraUnit
                  key={v.index}
                  unit={v}
                  note={
                    v.subFactions.length
                      ? `Only with ${v.subFactions.join(" or ")}`
                      : "Any army"
                  }
                />
              ))}
            </section>
          )}

          {tokens.length > 0 && (
            <section className="section panel" aria-labelledby="h-tokens">
              <h2 id="h-tokens">Tokens</h2>
              <p className="side-note">
                Put into play by this unit
                {variants.length ? " or its variants" : ""}.
              </p>
              {tokens.map((t) => (
                <ExtraUnit
                  key={t.index}
                  unit={t}
                  note={`Summoned by ${summonersOf(t, units)
                    .map((s) => s.name)
                    .join(", ")}`}
                />
              ))}
            </section>
          )}
        </div>
      </div>

      <nav className="prev-next" aria-label="Browse units">
        {prev ? (
          <Link
            to={`/starcraft/unit/${prev.index}`}
            state={location.state}
            className="panel prev"
          >
            <small>← Previous · {prev.faction}</small>
            <span>{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/starcraft/unit/${next.index}`}
            state={location.state}
            className="panel next"
          >
            <small>Next · {next.faction} →</small>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default ScUnitScreen;
