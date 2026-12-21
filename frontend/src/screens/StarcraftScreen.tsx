import { useMemo } from "react";
import { useLoaderData, useLocation, useSearchParams } from "react-router";
import ScUnitTile from "../components/ScUnitTile";
import ScUnitList from "../components/ScUnitList";
import ViewToggle, { useSavedView } from "../components/ViewToggle";
import { oneOf } from "../roster";
import {
  SC_COLLECTION_FILTERS,
  SC_FACTIONS,
  SC_SLOTS,
  SC_SORTS,
  filterUnits,
  type ScCollectionKey,
} from "../scRoster";
import { scOnRoster, variantsOf, type ScFaction, type ScSlot } from "../../../shared/starcraft";
import type { starcraftLoader } from "../data";

const TITLES: Record<ScCollectionKey, [title: string, subtitle: string]> = {
  all: ["Units", "Every Terran, Zerg and Protoss unit"],
  owned: ["My Collection", "Boxes on your shelf"],
  painted: ["Painted", "Battle-ready"],
  unpainted: ["Unpainted", "Owned but still grey plastic"],
  preorder: ["On Preorder", "Boxes on the way"],
  wanted: ["Not Owned Yet", "Units you don't own yet"],
};

// The StarCraft: The Miniatures Game roster: every unit, with search and filters kept in the URL.
const StarcraftScreen = () => {
  const { units } = useLoaderData<typeof starcraftLoader>();
  const [view, chooseView] = useSavedView("sc-roster-view");
  const [params, setParams] = useSearchParams();
  const location = useLocation();

  const q = params.get("q") || "";
  const faction = (SC_FACTIONS as string[]).includes(params.get("faction") ?? "")
    ? (params.get("faction") as ScFaction)
    : "";
  const slot = (SC_SLOTS as string[]).includes(params.get("slot") ?? "")
    ? (params.get("slot") as ScSlot)
    : "";
  const collection = oneOf(params.get("collection"), SC_COLLECTION_FILTERS, "all");
  const sort = oneOf(params.get("sort"), SC_SORTS, "faction");

  const setParam = (key: string, value: string, fallback = "") => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const results = useMemo(
    () => filterUnits(units, { q, faction, slot, collection, sort }),
    [units, q, faction, slot, collection, sort],
  );
  const total = units.filter(scOnRoster).length;
  const filtered = q || faction || slot || collection !== "all" || sort !== "faction";
  const [title, subtitle] = TITLES[collection];
  const from = location.pathname + location.search;

  return (
    <div className="container">
      <div className="page-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <form className="toolbar panel" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field field--search">
          <label htmlFor="q">Search</label>
          <input
            id="q"
            type="search"
            placeholder="Unit, weapon, ability, tag or sub-faction…"
            value={q}
            onChange={(e) => setParam("q", e.target.value)}
          />
        </div>

        <div className="field field--faction">
          <span className="field__label" id="faction-label">
            Faction
          </span>
          <div className="sc-faction-pick" role="group" aria-labelledby="faction-label">
            {(["", ...SC_FACTIONS] as const).map((f) => (
              <button
                key={f || "all"}
                type="button"
                className={`sc-faction-pick__btn ${f ? `sc-faction--${f.toLowerCase()}` : ""}`}
                aria-pressed={faction === f}
                onClick={() => setParam("faction", f)}
              >
                {f || "All"}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar__filters">
          <div className="field">
            <label htmlFor="slot">Slot</label>
            <select id="slot" value={slot} onChange={(e) => setParam("slot", e.target.value)}>
              <option value="">All slots</option>
              {SC_SLOTS.filter((s) => s !== "Other" && units.some((u) => u.slot === s)).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="collection">Collection</label>
            <select
              id="collection"
              value={collection}
              onChange={(e) => setParam("collection", e.target.value, "all")}
            >
              {Object.entries(SC_COLLECTION_FILTERS).map(([key, f]) => (
                <option key={key} value={key}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="sort">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setParam("sort", e.target.value, "faction")}>
              {Object.entries(SC_SORTS).map(([key, s]) => (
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
          Showing <strong>{results.length}</strong> of <strong>{total}</strong> units
        </span>
        <div className="result-bar__actions">
          {filtered && (
            <button type="button" className="btn-clear" onClick={() => setParams({}, { replace: true })}>
              Clear filters
            </button>
          )}
          <ViewToggle view={view} onChange={chooseView} label="Roster layout" />
        </div>
      </div>

      {!results.length ? (
        <div className="empty-state panel">
          <h2>No units found</h2>
          <p>Try a different search or clear the filters.</p>
        </div>
      ) : view === "list" ? (
        <div className="panel roster-list-wrap">
          <ScUnitList units={results} from={from} />
        </div>
      ) : (
        <div className="roster-grid">
          {results.map((u) => (
            <ScUnitTile
              key={u.index}
              unit={u}
              variants={variantsOf(u, units).length}
              from={from}
              hideOwned={collection !== "all" && collection !== "wanted"}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default StarcraftScreen;
