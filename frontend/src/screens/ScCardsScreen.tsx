import { useMemo } from "react";
import { useLoaderData, useLocation, useSearchParams } from "react-router";
import { oneOf } from "../roster";
import { SC_FACTIONS } from "../scRoster";
import { SC_CARD_SORTS, filterCards, type ScCardKind, type ScCardSortKey } from "../scCards";
import ViewToggle, { useSavedView } from "../components/ViewToggle";
import { ScCardGrid, ScCardList } from "../components/ScCards";
import type { ScFaction } from "../../../shared/starcraft";
import type { starcraftLoader } from "../data";

const PAGES: Record<ScCardKind, { title: string; subtitle: string; search: string }> = {
  tactical: {
    title: "Tactical Cards",
    subtitle: "Buildings and upgrades bought with Vespene Gas",
    search: "Card name, faction, slot or effect…",
  },
  faction: {
    title: "Faction Cards",
    subtitle: "Each army's sub-faction: its slots and special rules",
    search: "Faction, slot or effect…",
  },
};

// Every StarCraft Tactical Card (at /starcraft/tactical) or Faction Card (/starcraft/factions),
// with search and filters kept in the URL, like the unit roster.
const ScCardsScreen = () => {
  const { cards } = useLoaderData<typeof starcraftLoader>();
  const location = useLocation();
  const kind: ScCardKind = location.pathname.includes("/factions") ? "faction" : "tactical";
  const page = PAGES[kind];
  const [view, chooseView] = useSavedView(`sc-${kind}-view`);
  const [params, setParams] = useSearchParams();
  const from = location.pathname + location.search;

  // Faction Cards have no gas cost, so they only sort by faction or name.
  const sorts = Object.fromEntries(
    Object.entries(SC_CARD_SORTS).filter(([key]) => kind === "tactical" || !key.startsWith("gas")),
  ) as Partial<typeof SC_CARD_SORTS>;

  const q = params.get("q") || "";
  const faction = (SC_FACTIONS as string[]).includes(params.get("faction") ?? "")
    ? (params.get("faction") as ScFaction)
    : "";
  // The Faction Cards that have Tactical Cards of their own, for the "Faction Card" filter.
  const subFactions = useMemo(
    () =>
      [
        ...new Set(
          cards
            .filter((c) => c.kind === "tactical" && (!faction || c.faction === faction))
            .flatMap((c) => c.subFactions),
        ),
      ].sort(),
    [cards, faction],
  );
  const subParam = params.get("sub") ?? "";
  const subFaction = kind === "tactical" && (subParam === "any" || subFactions.includes(subParam)) ? subParam : "";
  const sort = oneOf(params.get("sort"), sorts as typeof SC_CARD_SORTS, "faction") as ScCardSortKey;

  const setParam = (key: string, value: string, fallback = "") => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const results = useMemo(
    () => filterCards(cards, kind, { q, faction, subFaction, sort }),
    [cards, kind, q, faction, subFaction, sort],
  );
  const total = cards.filter((c) => c.kind === kind).length;
  const filtered = q || faction || subFaction || sort !== "faction";

  return (
    <div className="container">
      <div className="page-title">
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
      </div>

      <form className="toolbar panel" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field field--search">
          <label htmlFor="q">Search</label>
          <input
            id="q"
            type="search"
            placeholder={page.search}
            value={q}
            onChange={(e) => setParam("q", e.target.value)}
          />
        </div>

        <div className="toolbar__filters">
          <div className="field">
            <label htmlFor="faction">Faction</label>
            <select id="faction" value={faction} onChange={(e) => setParam("faction", e.target.value)}>
              <option value="">All factions</option>
              {SC_FACTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          {kind === "tactical" && (
            <div className="field">
              <label htmlFor="sub">Faction Card</label>
              <select id="sub" value={subFaction} onChange={(e) => setParam("sub", e.target.value)}>
                <option value="">Any</option>
                <option value="any">Open to every army</option>
                {subFactions.map((s) => (
                  <option key={s} value={s}>
                    Only with {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="field">
            <label htmlFor="sort">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setParam("sort", e.target.value, "faction")}>
              {Object.entries(sorts).map(([key, s]) => (
                <option key={key} value={key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      <div className="result-bar" aria-live="polite">
        <span>
          Showing <strong>{results.length}</strong> of <strong>{total}</strong> cards
        </span>
        <div className="result-bar__actions">
          {filtered && (
            <button type="button" className="btn-clear" onClick={() => setParams({}, { replace: true })}>
              Clear filters
            </button>
          )}
          <ViewToggle view={view} onChange={chooseView} label="Card layout" />
        </div>
      </div>

      {!results.length ? (
        <div className="empty-state panel">
          <h2>No cards found</h2>
          <p>Try a different search or clear the filters.</p>
        </div>
      ) : view === "list" ? (
        <ScCardList cards={results} from={from} />
      ) : (
        <ScCardGrid cards={results} from={from} />
      )}
    </div>
  );
};

export default ScCardsScreen;
