import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import type { starcraftLoader } from "../data";
import { CardEffects } from "../components/ScCards";
import ScUnitArt from "../components/ScUnitArt";
import { slotsText } from "../scCards";
import { SC_FACTIONS } from "../scRoster";
import type { ScCard, ScUnit } from "../../../shared/starcraft";
import {
  ARMY_SLOTS,
  SC_SCALES,
  armyIssues,
  cardAllowed,
  cardMatchesSlot,
  slotFilters,
  type SlotFilter,
  unitMatchesSlot,
  emptyArmy,
  gasLimit,
  parseArmy,
  requiredPick,
  resolveArmy,
  unitAllowed,
  unitCost,
  upgradesOf,
  type Army,
  type ArmyUnit,
  type ScScale,
} from "../scBuilder";

const STORAGE_KEY = "sc-army-builder";

type PickerTab = "cards" | "units";

/** The army, saved in this browser so it survives a reload. */
const useSavedArmy = () => {
  const [army, setArmy] = useState<Army>(() => parseArmy(localStorage.getItem(STORAGE_KEY)));
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(army));
  }, [army]);
  return [army, setArmy] as const;
};

const models = (n: number) => `${n} model${n === 1 ? "" : "s"}`;

const newKey = () => Math.random().toString(36).slice(2, 10);

// Builds an army by the rulebook's Army Building steps (Part 9.1): pick a Faction Card, buy
// Tactical Cards with Vespene Gas for more Army Slots, then fill the slots with units and upgrades
// paid for in Minerals.
const ScBuilderScreen = () => {
  const data = useLoaderData<typeof starcraftLoader>();
  const [army, setArmy] = useSavedArmy();
  const [tab, setTab] = useState<PickerTab>("cards");
  // Each tab keeps its own search and slot filter, so switching tabs and back finds them as left.
  const [filters, setFilters] = useState<Record<PickerTab, { q: string; slot: SlotFilter }>>({
    cards: { q: "", slot: "all" },
    units: { q: "", slot: "all" },
  });
  const [ownedOnly, setOwnedOnly] = useState(false);
  const setFilter = (patch: Partial<{ q: string; slot: SlotFilter }>) =>
    setFilters((f) => ({ ...f, [tab]: { ...f[tab], ...patch } }));

  const update = (patch: Partial<Army>) => setArmy((a) => ({ ...a, ...patch }));
  const r = resolveArmy(army, data);
  const issues = armyIssues(army, data);
  const faction = r.faction;
  const gas = gasLimit(army.minerals);
  const pick = faction ? requiredPick(faction) : null;

  const factions = data.cards.filter((c) => c.kind === "faction");
  /** Search a tab's items, then offer slot filters for what the search found. A slot the search
   * (or the faction) no longer offers falls back to showing everything. */
  const filterTab = <T,>(
    t: PickerTab,
    items: T[],
    fields: (item: T) => string[],
    matchesSlot: (item: T, filter: SlotFilter) => boolean,
  ) => {
    const needle = filters[t].q.trim().toLowerCase();
    const searched = items.filter((i) => !needle || fields(i).join(" ").toLowerCase().includes(needle));
    const options = slotFilters(searched, matchesSlot);
    const active = options.some((o) => o.filter === filters[t].slot) ? filters[t].slot : "all";
    return { options, active, shown: searched.filter((i) => matchesSlot(i, active)) };
  };

  const unitTab = filterTab(
    "units",
    faction
      ? data.units
          .filter((u) => unitAllowed(u, faction))
          .filter((u) => !ownedOnly || u.owned > 0)
          .sort((a, b) => ARMY_SLOTS.indexOf(a.slot as never) - ARMY_SLOTS.indexOf(b.slot as never) || a.name.localeCompare(b.name))
      : [],
    (u) => [u.name, u.slot, ...u.tags],
    unitMatchesSlot,
  );
  const cardTab = filterTab(
    "cards",
    faction
      ? data.cards.filter((c) => cardAllowed(c, faction)).sort((a, b) => a.name.localeCompare(b.name))
      : [],
    (c) => [c.name, ...c.effects.map((e) => e.name)],
    cardMatchesSlot,
  );
  const pickUnits = unitTab.shown;
  const pickCards = cardTab.shown;
  const current = tab === "units" ? unitTab : cardTab;

  /** Choosing another Faction Card drops what it can't take, after asking. */
  const chooseFaction = (id: string) => {
    const next = factions.find((c) => c.index === id);
    if (!next) return update({ faction: null });
    const units = army.units.filter((a) => {
      const u = data.units.find((x) => x.index === a.unit);
      return u && unitAllowed(u, next);
    });
    const cards = army.cards.filter((cid) => {
      const c = data.cards.find((x) => x.index === cid);
      return c && cardAllowed(c, next);
    });
    const dropped = army.units.length - units.length + army.cards.length - cards.length;
    if (dropped && !confirm(`${dropped} unit${dropped === 1 ? "" : "s"} or card${dropped === 1 ? "" : "s"} can't be taken with ${next.name} and will be removed.`))
      return;
    update({ faction: id, units, cards });
  };

  // Each change builds on the latest army (a functional update), so quick clicks don't overwrite
  // each other.
  const addUnit = (u: ScUnit) =>
    setArmy((x) => ({ ...x, units: [...x.units, { key: newKey(), unit: u.index, squad: 0, upgrades: [] }] }));
  const changeUnit = (key: string, patch: Partial<ArmyUnit>) =>
    setArmy((x) => ({ ...x, units: x.units.map((a) => (a.key === key ? { ...a, ...patch } : a)) }));
  const removeUnit = (key: string) => setArmy((x) => ({ ...x, units: x.units.filter((a) => a.key !== key) }));
  const addCard = (id: string) => setArmy((x) => ({ ...x, cards: [...x.cards, id] }));
  const removeCard = (i: number) => setArmy((x) => ({ ...x, cards: x.cards.filter((_, j) => j !== i) }));

  return (
    <div className="container builder">
      <div className="page-title">
        <h1>Army Builder</h1>
        <p>
          Choose a Faction Card, buy Tactical Cards with Vespene Gas, then fill your Army Slots with
          units and upgrades paid for in Minerals.
        </p>
      </div>

      <div className="toolbar panel builder__toolbar">
        <div className="field builder__name">
          <label htmlFor="army-name">Army name</label>
          <input
            id="army-name"
            placeholder="Untitled army"
            value={army.name}
            onChange={(e) => update({ name: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="scale">Engagement Scale</label>
          <select
            id="scale"
            value={army.scale}
            onChange={(e) => {
              const scale = e.target.value as ScScale;
              update({ scale, minerals: SC_SCALES[scale].minerals });
            }}
          >
            {(Object.keys(SC_SCALES) as ScScale[]).map((s) => (
              <option key={s} value={s}>
                {SC_SCALES[s].label}
              </option>
            ))}
          </select>
        </div>
        {army.scale === "grand" && (
          <div className="field">
            <label htmlFor="minerals">Mineral limit</label>
            <input
              id="minerals"
              type="number"
              min={2001}
              step={100}
              value={army.minerals}
              onChange={(e) => update({ minerals: Math.max(2001, Number(e.target.value) || 2001) })}
            />
          </div>
        )}
        <div className="field">
          <label htmlFor="faction">Faction Card</label>
          <select id="faction" value={army.faction ?? ""} onChange={(e) => chooseFaction(e.target.value)}>
            <option value="">Choose…</option>
            {SC_FACTIONS.map((race) => (
              <optgroup key={race} label={race}>
                {factions
                  .filter((c) => c.faction === race)
                  .map((c) => (
                    <option key={c.index} value={c.index}>
                      {c.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="btn-clear"
          onClick={() => {
            if (confirm("Clear this army?")) setArmy(emptyArmy());
          }}
        >
          Clear army
        </button>
      </div>

      <div className="builder__layout">
        {/* ---------- the army ---------- */}
        <section className="panel builder__roster" aria-label="Army">
          <div className={`builder__status ${issues.length ? "is-bad" : "is-good"}`}>
            {issues.length ? (
              <>
                <strong>Army not legal yet</strong>
                <ul>
                  {issues.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </>
            ) : (
              <strong>✓ Legal {SC_SCALES[army.scale].label.split(" (")[0]} army</strong>
            )}
          </div>

          <div className="sc-army__totals">
            <Meter label="Minerals" have={r.minerals} limit={army.minerals} />
            <Meter label="Vespene Gas" have={r.gas} limit={gas} />
          </div>

          {faction && (
            <section
              className={`sc-faction-panel sc-faction--${faction.faction.toLowerCase()}`}
              aria-label="Faction Card"
            >
              <header className="sc-faction-panel__head">
                <div>
                  <span className="sc-faction-panel__eyebrow">Faction Card · {faction.faction}</span>
                  <h3 className="sc-faction-panel__name">
                    <Link to={`/starcraft/factions/${faction.index}`}>{faction.name}</Link>
                  </h3>
                </div>
                <div className="sc-faction-panel__slots" aria-label="Army Slots used">
                  {ARMY_SLOTS.filter((s) => r.slots[s].have || r.slots[s].used).map((s) => {
                    const { have, used } = r.slots[s];
                    return (
                      <span
                        key={s}
                        className={`sc-slot ${used > have ? "is-bad" : used === have ? "is-good" : ""}`}
                      >
                        <span className="sc-slot__name">{s}</span>
                        <span className="sc-slot__count">
                          {used}/{have}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </header>
              <div className="sc-faction-panel__body">
                {pick && <PickNote label={pick.label} chosen={r.cards.filter((c) => pick.ids.includes(c.index))} />}
                <CardEffects card={faction} />
              </div>
            </section>
          )}

          <Section title="Tactical Cards" tone="gas" items={r.cards.length} count={`${r.gas} / ${gas} Gas`}>
            {r.cards.map((c, i) => (
              <li key={`${c.index}-${i}`} className="sc-army__unit">
                <div className="builder__row">
                  <Link to={`/starcraft/tactical/${c.index}`} className="builder__row-name">
                    {c.name}
                    <small>{cardNote(c, pick?.ids)}</small>
                  </Link>
                  <span className="builder__threat" title="Vespene Gas">
                    {c.gas}
                  </span>
                  <RemoveButton onClick={() => removeCard(i)} />
                </div>
                <CardEffects card={c} />
              </li>
            ))}
          </Section>

          <Section
            title="Units"
            tone="minerals"
            items={r.units.length}
            count={`${r.minerals} / ${army.minerals} Minerals`}
          >
            {r.units.map((a) => (
              <ArmyUnitRow
                key={a.key}
                a={a}
                u={a.data}
                onChange={(patch) => changeUnit(a.key, patch)}
                onRemove={() => removeUnit(a.key)}
              />
            ))}
          </Section>
        </section>

        {/* ---------- the picker ---------- */}
        <section className="panel builder__picker" aria-label="Add to army">
          {!faction ? (
            <p className="builder__hint">Choose a Faction Card to see the units and cards it can take.</p>
          ) : (
            <>
              <div className="builder__tabs" role="tablist">
                {(["cards", "units"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={tab === k}
                    className={tab === k ? "active" : ""}
                    onClick={() => setTab(k)}
                  >
                    {k === "units" ? "Units" : "Tactical Cards"}
                  </button>
                ))}
              </div>
              <div className="field">
                <label htmlFor="pick-q">Search {tab === "units" ? "units" : "Tactical Cards"}</label>
                <input
                  id="pick-q"
                  type="search"
                  placeholder={tab === "units" ? "Name, slot, tag…" : "Name, effect…"}
                  value={filters[tab].q}
                  onChange={(e) => setFilter({ q: e.target.value })}
                />
              </div>
              <div className="field">
                <span className="field__label" id="slot-filter-label">
                  {tab === "units" ? "Fills a slot" : "Adds a slot"}
                </span>
                <div className="sc-slot-pick" role="group" aria-labelledby="slot-filter-label">
                  {current.options.map(({ filter, count }) => (
                    <button
                      key={filter}
                      type="button"
                      className="sc-faction-pick__btn"
                      aria-pressed={current.active === filter}
                      onClick={() => setFilter({ slot: filter })}
                    >
                      {filter === "all" ? "All" : filter === "none" ? "No slot" : filter} <small>{count}</small>
                    </button>
                  ))}
                </div>
              </div>
              {tab === "units" && (
                <label className="builder__check">
                  <input type="checkbox" checked={ownedOnly} onChange={(e) => setOwnedOnly(e.target.checked)} />
                  Only units I own
                </label>
              )}
              <ul className="builder__pick-list">
                {tab === "units" &&
                  pickUnits.map((u) => {
                    const taken = army.units.some((a) => a.unit === u.index);
                    return (
                      <li key={u.index} className="builder__row">
                        <span className="builder__thumb">
                          <ScUnitArt unit={u} placeholderSize="1rem" />
                        </span>
                        <span className="builder__row-name">
                          {u.name}
                          <small>
                            {u.slot} · {u.squads.map((s) => `${s.models} for ${s.minerals}`).join(" or ")}
                            {u.unique ? " · Unique" : ""}
                            {u.owned ? ` · ${u.owned} owned` : ""}
                          </small>
                        </span>
                        <AddButton
                          label={taken && !u.unique ? "Add another" : undefined}
                          on={taken && u.unique}
                          disabled={taken && u.unique}
                          onClick={() => addUnit(u)}
                        />
                      </li>
                    );
                  })}
                {tab === "cards" &&
                  pickCards.map((c) => {
                    const count = army.cards.filter((x) => x === c.index).length;
                    return (
                      <li key={c.index} className="sc-army__unit">
                        <div className="builder__row">
                          <Link to={`/starcraft/tactical/${c.index}`} className="builder__row-name">
                            {c.name}
                            <small>{cardNote(c, pick?.ids)}</small>
                          </Link>
                          <span className="builder__threat" title="Vespene Gas">
                            {c.gas}
                          </span>
                          <AddButton
                            label={count && !c.unique ? "Add another" : undefined}
                            on={count > 0 && c.unique}
                            disabled={count > 0 && c.unique}
                            onClick={() => addCard(c.index)}
                          />
                        </div>
                        <CardEffects card={c} />
                      </li>
                    );
                  })}
              </ul>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

/** A Tactical Card's slots, or that it's the faction's Creep or Virus Card. */
const cardNote = (c: ScCard, pickIds: string[] | undefined) =>
  [
    Object.keys(c.slots).length ? `+${slotsText(c.slots)}` : pickIds?.includes(c.index) ? "Pick exactly one" : "",
    c.unique ? "Unique" : "",
  ]
    .filter(Boolean)
    .join(" · ");

const Meter = ({ label, have, limit }: { label: string; have: number; limit: number }) => (
  <div className={`sc-meter ${have > limit ? "is-over" : ""}`}>
    <span className="sc-meter__label">{label}</span>
    <span className="sc-meter__value">
      <strong>{have}</strong> / {limit}
    </span>
  </div>
);

/** A Faction Card's "pick exactly one" rule (a Creep or Virus Card) and where the army stands on
 * it: still needed, met (naming the card), or too many. The slot badges can't show this. */
const PickNote = ({ label, chosen }: { label: string; chosen: { index: string; name: string }[] }) => {
  const state = chosen.length === 1 ? "is-good" : chosen.length ? "is-bad" : "";
  return (
    <p className={`sc-pick-note ${state}`}>
      {chosen.length === 1 ? (
        <>
          ✓ {label}: <strong>{chosen[0].name}</strong>
        </>
      ) : chosen.length ? (
        <>
          {chosen.length} {label}s taken: needs exactly one
        </>
      ) : (
        <>Needs exactly one {label}</>
      )}
    </p>
  );
};

/** One part of the army list (Units, Tactical Cards): a header strip edged in the resource it's
 * paid for with, then its rows. */
const Section = ({
  title,
  tone,
  items,
  count,
  children,
}: {
  title: string;
  tone: "minerals" | "gas";
  items: number;
  count: string;
  children: React.ReactNode;
}) => (
  <section className={`sc-army__section sc-army__section--${tone}`} aria-label={title}>
    <header className="sc-army__section-head">
      <h2>
        {title} <span className="sc-army__section-items">{items}</span>
      </h2>
      <small>{count}</small>
    </header>
    {items ? <ul className="builder__rows">{children}</ul> : <p className="builder__hint">None yet.</p>}
  </section>
);

/** A unit in the army: its squad size, cost and upgrades. */
const ArmyUnitRow = ({
  a,
  u,
  onChange,
  onRemove,
}: {
  a: ArmyUnit;
  u: ScUnit;
  onChange: (patch: Partial<ArmyUnit>) => void;
  onRemove: () => void;
}) => {
  const upgrades = upgradesOf(u);
  const squad = u.squads[a.squad] ?? u.squads[0];
  return (
    <li className="sc-army__unit">
      <div className="builder__row">
        <span className="builder__thumb">
          <ScUnitArt unit={u} placeholderSize="1rem" />
        </span>
        <Link to={`/starcraft/unit/${u.index}`} className="builder__row-name">
          {u.name}
          <small>
            {u.slot} · {squad.supply} slot{squad.supply === 1 ? "" : "s"}
          </small>
        </Link>
        {u.squads.length > 1 ? (
          <select
            className="sc-army__squad"
            aria-label={`${u.name} squad size`}
            value={a.squad}
            onChange={(e) => onChange({ squad: Number(e.target.value) })}
          >
            {u.squads.map((s, i) => (
              <option key={i} value={i}>
                {models(s.models)} · {s.minerals}
              </option>
            ))}
          </select>
        ) : (
          <span className="sc-army__squad">{models(squad.models)}</span>
        )}
        <span className="builder__threat" title="Minerals">
          {unitCost(u, a)}
        </span>
        <RemoveButton onClick={onRemove} />
      </div>
      {upgrades.length > 0 && (
        <details className="sc-army__upgrades" open={a.upgrades.length > 0}>
          <summary>
            Upgrades{a.upgrades.length ? ` (${a.upgrades.length})` : ""}
          </summary>
          {upgrades.map((x) => {
            const cost = a.squad > 0 ? x.large : x.small;
            return (
              <label key={x.name}>
                <input
                  type="checkbox"
                  checked={a.upgrades.includes(x.name)}
                  onChange={() =>
                    onChange({
                      upgrades: a.upgrades.includes(x.name)
                        ? a.upgrades.filter((n) => n !== x.name)
                        : [...a.upgrades, x.name],
                    })
                  }
                />
                <span>
                  {x.name}
                  {x.specialist && <small> Specialist</small>}
                  {x.replaces && <small> for {x.replaces}</small>}
                </span>
                <span className="sc-army__cost">+{cost}</span>
              </label>
            );
          })}
        </details>
      )}
    </li>
  );
};

const RemoveButton = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="builder__btn" onClick={onClick} aria-label="Remove">
    ✕
  </button>
);

const AddButton = ({
  on,
  disabled,
  label,
  onClick,
}: {
  on: boolean;
  disabled: boolean;
  label?: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    className={`builder__btn ${on ? "is-on" : ""}`}
    disabled={disabled}
    onClick={onClick}
  >
    {on ? "✓ Added" : (label ?? "Add")}
  </button>
);

export default ScBuilderScreen;
