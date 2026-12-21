import { useEffect, useMemo, useState } from "react";
import { Link, useLoaderData } from "react-router";
import type { builderLoader } from "../data";
import { useCharacters } from "../data";
import CharacterArt from "../components/CharacterArt";
import { isYes, compareExpansion } from "../utils";
import { sortName } from "../tactics";
import type { Character, CrisisCard, TacticCard } from "../../../shared/types";
import {
  FORMAT_LABELS,
  MAX_RESTRICTED,
  RESTRICTED,
  ROSTER_LIMITS,
  SQUAD_TACTICS,
  affiliationCounts,
  checkSquad,
  isCasual,
  isLegalCrisis,
  isLegalTactic,
  isPickable,
  leadersOf,
  parseList,
  resolveList,
  rosterIssues,
  tacticLimit,
  tacticNeedsMissing,
  threatLevels,
  totalThreat,
  withFormat,
  type Format,
  type RosterList,
} from "../builder";

const STORAGE_KEY = "list-builder";

type PickerTab = "characters" | "tactics" | "crises";

const PICKER_TABS: Record<PickerTab, string> = {
  characters: "Characters",
  tactics: "Team Tactics",
  crises: "Crisis Cards",
};

/** The list, saved in this browser so it survives a reload. */
const useSavedList = () => {
  const [list, setList] = useState<RosterList>(() =>
    parseList(localStorage.getItem(STORAGE_KEY)),
  );
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }, [list]);
  return [list, setList] as const;
};

const toggle = (ids: string[], id: string) =>
  ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];

// Builds a Roster (10 characters, 10 Team Tactics, 5 Secure and 5 Extract Crisis Cards)
// and previews a squad from it at a chosen Maximum Threat. In the Beer and Pretzel format the list
// is the squad itself: characters up to a Threat value, 5 Team Tactics and no Crisis Cards.
const BuilderScreen = () => {
  const allCharacters = useCharacters();
  const [allTactics, allCrises] = useLoaderData<typeof builderLoader>();
  const [list, setList] = useSavedList();
  const [chosenTab, setTab] = useState<PickerTab>("characters");
  const [q, setQ] = useState("");
  const [ownedOnly, setOwnedOnly] = useState(false);

  const data = useMemo(
    () => ({ characters: allCharacters, tactics: allTactics, crises: allCrises }),
    [allCharacters, allTactics, allCrises],
  );
  const casual = isCasual(list.format);
  const maxTactics = tacticLimit(list.format);
  // Crisis Cards already on the list are kept, just hidden, in case the format is switched back.
  const tabs = (Object.keys(PICKER_TABS) as PickerTab[]).filter(
    (k) => !casual || k !== "crises",
  );
  const tab = tabs.includes(chosenTab) ? chosenTab : "characters";
  const roster = resolveList(list, data);
  const threat = totalThreat(roster.characters);
  const issues = rosterIssues(list, data);
  const update = (patch: Partial<RosterList>) =>
    setList((l) => ({ ...l, ...patch }));

  const secure = roster.crises.filter((c) => c.type === "Secure");
  const extract = roster.crises.filter((c) => c.type === "Extract");
  const restrictedCount = roster.tactics.filter((t) =>
    RESTRICTED.includes(t.index),
  ).length;

  const needle = q.trim().toLowerCase();
  const matches = (...fields: (string | undefined)[]) =>
    !needle || fields.join(" ").toLowerCase().includes(needle);

  const pickCharacters = allCharacters
    .filter((c) => isPickable(c, allCharacters))
    .filter((c) => !ownedOnly || isYes(c.owned))
    .filter((c) => matches(c.name, c.alias, c.expansion, ...c.affiliation))
    .sort((a, b) => compareExpansion(a.expansion, b.expansion));
  const pickTactics = allTactics
    .filter((t) => isLegalTactic(t, list.format))
    .filter((t) => !ownedOnly || isYes(t.owned))
    .filter((t) => matches(t.name, t.affiliation, t.characters, t.pack))
    .sort((a, b) => sortName(a.name).localeCompare(sortName(b.name)));
  const pickCrises = allCrises
    .filter((c) => isLegalCrisis(c, list.format))
    .filter((c) => !ownedOnly || isYes(c.owned))
    .filter((c) => matches(c.name, c.type, c.pack))
    .sort(
      (a, b) =>
        (a.type ?? "").localeCompare(b.type ?? "") ||
        (a.threat ?? 0) - (b.threat ?? 0) ||
        sortName(a.name).localeCompare(sortName(b.name)),
    );

  // Squad preview: only Roster characters count, at the chosen Maximum Threat.
  // In Beer and Pretzel the whole list is the squad.
  const squad = casual
    ? roster.characters
    : roster.characters.filter((c) => list.squad.includes(c.index));
  const squadCheck = checkSquad(squad, list.threat);
  const rosterThreats = [
    ...new Set(roster.crises.map((c) => c.threat).filter((t) => !!t)),
  ] as number[];

  const removeCharacter = (id: string) =>
    update({
      characters: list.characters.filter((x) => x !== id),
      squad: list.squad.filter((x) => x !== id),
    });

  const characterFull = (c: Character) =>
    casual
      ? threat + (c.statistics.points ?? 0) > list.threat
      : list.characters.length >= ROSTER_LIMITS.characters;

  const crisisFull = (c: CrisisCard) =>
    (c.type === "Secure" ? secure.length : extract.length) >=
    ROSTER_LIMITS.secure;

  return (
    <div className="container builder">
      <div className="page-title">
        <h1>List Builder</h1>
        <p>
          {casual ? (
            <>
              Build a squad of up to {list.threat} Threat with {maxTactics} Team
              Tactics. No Crisis Cards needed.
            </>
          ) : (
            <>
              Build a Roster of {ROSTER_LIMITS.characters} characters,{" "}
              {ROSTER_LIMITS.tactics} Team Tactics and {ROSTER_LIMITS.secure} +{" "}
              {ROSTER_LIMITS.extract} Crisis Cards
            </>
          )}
        </p>
      </div>

      <div className="toolbar panel builder__toolbar">
        <div className="field builder__name">
          <label htmlFor="list-name">List name</label>
          <input
            id="list-name"
            placeholder="Untitled roster"
            value={list.name}
            onChange={(e) => update({ name: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="format">Format</label>
          <select
            id="format"
            value={list.format}
            onChange={(e) => {
              const format = e.target.value as Format;
              setList((l) => withFormat(l, format));
            }}
          >
            {(Object.keys(FORMAT_LABELS) as Format[]).map((f) => (
              <option key={f} value={f}>
                {FORMAT_LABELS[f]}
              </option>
            ))}
          </select>
        </div>
        {casual && (
          <div className="field">
            <label htmlFor="threat">Threat value</label>
            <select
              id="threat"
              value={list.threat}
              onChange={(e) => update({ threat: Number(e.target.value) })}
            >
              {threatLevels(list.format).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}
        <label className="builder__check">
          <input
            type="checkbox"
            checked={ownedOnly}
            onChange={(e) => setOwnedOnly(e.target.checked)}
          />
          Only what I own
        </label>
        <button
          type="button"
          className="btn-clear"
          onClick={() => {
            if (confirm("Clear this list?"))
              setList((l) => ({ ...l, name: "", characters: [], tactics: [], crises: [], squad: [] }));
          }}
        >
          Clear list
        </button>
      </div>

      <div className="builder__layout">
        {/* ---------- the Roster ---------- */}
        <section className="panel builder__roster" aria-label="Roster">
          <div
            className={`builder__status ${issues.length ? "is-bad" : "is-good"}`}
          >
            {issues.length ? (
              <>
                <strong>Roster not legal yet</strong>
                <ul>
                  {issues.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </>
            ) : (
              <strong>✓ Legal {FORMAT_LABELS[list.format]} Roster</strong>
            )}
          </div>

          <RosterSection
            title="Characters"
            have={casual ? threat : roster.characters.length}
            need={casual ? list.threat : ROSTER_LIMITS.characters}
            unit={casual ? "Threat" : undefined}
          >
            {roster.characters.map((c) => (
              <li key={c.index} className="builder__row">
                <span className="builder__thumb">
                  <CharacterArt character={c} placeholderSize="1rem" />
                </span>
                <Link to={`/mcp/character/${c.index}`} className="builder__row-name">
                  {c.name}
                  {c.alias && <small>{c.alias}</small>}
                </Link>
                <span className="builder__threat" title="Threat">
                  {c.statistics.points}
                </span>
                <RemoveButton onClick={() => removeCharacter(c.index)} />
              </li>
            ))}
          </RosterSection>

          {roster.characters.length > 0 && (
            <div className="builder__affiliations">
              {affiliationCounts(roster.characters)
                .slice(0, 8)
                .map((a) => (
                  <span key={a.name} className="chip chip--small">
                    {a.name} ×{a.count}
                  </span>
                ))}
            </div>
          )}

          <RosterSection
            title="Team Tactics"
            have={roster.tactics.length}
            need={maxTactics}
            note={
              list.format === "standard"
                ? `${restrictedCount} of ${MAX_RESTRICTED} Restricted`
                : undefined
            }
          >
            {roster.tactics.map((t) => (
              <li key={t.index} className="builder__row">
                <Link to={`/mcp/tactics/${t.index}`} className="builder__row-name">
                  {t.name}
                  <small>
                    {t.characters || t.affiliation || ""}
                    {RESTRICTED.includes(t.index) && " · Restricted"}
                  </small>
                </Link>
                {tacticNeedsMissing(t, roster.characters) && (
                  <span
                    className="builder__warn"
                    title={`No ${t.affiliation} character on the Roster`}
                  >
                    No {t.affiliation}
                  </span>
                )}
                <RemoveButton
                  onClick={() =>
                    update({ tactics: list.tactics.filter((x) => x !== t.index) })
                  }
                />
              </li>
            ))}
          </RosterSection>

          {!casual && (["Secure", "Extract"] as const).map((type) => {
            const cards = type === "Secure" ? secure : extract;
            return (
              <RosterSection
                key={type}
                title={`${type} Crises`}
                have={cards.length}
                need={ROSTER_LIMITS.secure}
              >
                {cards.map((c) => (
                  <li key={c.index} className="builder__row">
                    <Link to={`/mcp/crisis/${c.index}`} className="builder__row-name">
                      {c.name}
                    </Link>
                    <span className="builder__threat" title="Maximum Threat">
                      {c.threat ?? "—"}
                    </span>
                    <RemoveButton
                      onClick={() =>
                        update({ crises: list.crises.filter((x) => x !== c.index) })
                      }
                    />
                  </li>
                ))}
              </RosterSection>
            );
          })}
        </section>

        {/* ---------- the picker ---------- */}
        <section className="panel builder__picker" aria-label="Add to roster">
          <div className="builder__tabs" role="tablist">
            {tabs.map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tab === k}
                className={tab === k ? "active" : ""}
                onClick={() => setTab(k)}
              >
                {PICKER_TABS[k]}
              </button>
            ))}
          </div>
          <div className="field">
            <label htmlFor="pick-q">Search {PICKER_TABS[tab]}</label>
            <input
              id="pick-q"
              type="search"
              placeholder="Name, affiliation, pack…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          <ul className="builder__pick-list">
            {tab === "characters" &&
              pickCharacters.map((c) => (
                <CharacterPick
                  key={c.index}
                  c={c}
                  on={list.characters.includes(c.index)}
                  full={characterFull(c)}
                  onToggle={() =>
                    list.characters.includes(c.index)
                      ? removeCharacter(c.index)
                      : update({ characters: [...list.characters, c.index] })
                  }
                />
              ))}
            {tab === "tactics" &&
              pickTactics.map((t) => (
                <TacticPick
                  key={t.index}
                  t={t}
                  on={list.tactics.includes(t.index)}
                  full={list.tactics.length >= maxTactics}
                  restricted={list.format === "standard" && RESTRICTED.includes(t.index)}
                  onToggle={() => update({ tactics: toggle(list.tactics, t.index) })}
                />
              ))}
            {tab === "crises" &&
              pickCrises.map((c) => {
                const on = list.crises.includes(c.index);
                return (
                  <li key={c.index} className="builder__row">
                    <span className="builder__row-name">
                      {c.name}
                      <small>
                        {c.type} · Threat {c.threat ?? "—"}
                        {isYes(c.owned) ? " · Owned" : ""}
                      </small>
                    </span>
                    <AddButton
                      on={on}
                      disabled={!on && crisisFull(c)}
                      onClick={() => update({ crises: toggle(list.crises, c.index) })}
                    />
                  </li>
                );
              })}
          </ul>
        </section>
      </div>

      {/* ---------- squad preview ---------- */}
      <section
        className="panel builder__squad"
        aria-label={casual ? "Squad check" : "Squad preview"}
      >
        <div className="builder__squad-head">
          <h2>{casual ? "Squad check" : "Squad preview"}</h2>
          {!casual && <div className="field">
            <label htmlFor="threat">Maximum Threat</label>
            <select
              id="threat"
              value={list.threat}
              onChange={(e) => update({ threat: Number(e.target.value) })}
            >
              {threatLevels(list.format).map((t) => (
                <option key={t} value={t}>
                  {t}
                  {rosterThreats.includes(t) ? " (on your Roster)" : ""}
                </option>
              ))}
            </select>
          </div>}
          <div
            className={`builder__meter ${
              squadCheck.threat > list.threat ? "is-over" : ""
            }`}
          >
            <strong>{squadCheck.threat}</strong> / {list.threat} Threat
          </div>
        </div>
        <p className="builder__hint">
          {casual ? (
            <>
              Everyone on your list plays. Their Threat must add up to no more
              than the Threat value, and no two can share an Alter Ego.
            </>
          ) : (
            <>
              Pick characters from your Roster for one game. Their Threat must
              add up to no more than the Crisis's Maximum Threat, and no two can
              share an Alter Ego. You'll also pick up to {SQUAD_TACTICS} of your
              Team Tactics.
            </>
          )}{" "}
          A leader's Leadership{casual ? "" : " (★)"} is active only when more than half the
          squad shares its affiliation.
        </p>
        {roster.characters.length === 0 ? (
          <p className="builder__hint">Add characters to the Roster first.</p>
        ) : casual ? null : (
          <div className="builder__squad-picks">
            {roster.characters.map((c) => (
              <label
                key={c.index}
                className={`builder__squad-pick ${
                  list.squad.includes(c.index) ? "on" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={list.squad.includes(c.index)}
                  onChange={() => update({ squad: toggle(list.squad, c.index) })}
                />
                {c.name}
                {leadersOf(c).length > 0 && (
                  <span
                    className="builder__leader"
                    title={`Leadership: ${leadersOf(c)
                      .map((l) => l.affiliation)
                      .join(", ")}`}
                  >
                    ★
                  </span>
                )}
                <span className="builder__threat">{c.statistics.points}</span>
              </label>
            ))}
          </div>
        )}
        {squad.length > 0 && (
          <div className="builder__squad-result">
            {squadCheck.issues.map((i) => (
              <p key={i} className="builder__warn">
                {i}
              </p>
            ))}
            {squadCheck.options.length === 0 ? (
              <p>
                No affiliation is shared by more than half the squad, so no
                Leadership is active.
              </p>
            ) : (
              <ul className="builder__leadership">
                {squadCheck.options.map((o) => (
                  <li key={o.name}>
                    <strong>{o.name}</strong>
                    {o.forced ? " (required by its leader)" : ""}:{" "}
                    {o.leaders.length === 0 ? (
                      <span className="builder__warn">
                        no {o.name} leader in the squad, so no Leadership is
                        active.
                      </span>
                    ) : o.leaders.length === 1 ? (
                      <span className="builder__good">
                        {o.leaders[0].character.name}'s {o.leaders[0].power}{" "}
                        Leadership is active.
                      </span>
                    ) : (
                      <span>
                        pick one Leadership to use:{" "}
                        {o.leaders
                          .map((l) => `${l.character.name}'s ${l.power}`)
                          .join(", or ")}
                        .
                      </span>
                    )}
                  </li>
                ))}
                {squadCheck.options.length > 1 && (
                  <li className="builder__hint">
                    The squad can choose one of these as its Squad Affiliation.
                  </li>
                )}
              </ul>
            )}
            {squadCheck.inactive.length > 0 && (
              <p className="builder__hint">
                Inactive Leadership:{" "}
                {squadCheck.inactive
                  .map(
                    (l) =>
                      `${l.character.name}'s ${l.power} (needs ${l.affiliation})`,
                  )
                  .join("; ")}
                .
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

const RosterSection = ({
  title,
  have,
  need,
  unit,
  note,
  children,
}: {
  title: string;
  have: number;
  need: number;
  /** What's being counted, when it isn't the number of rows. */
  unit?: string;
  note?: string;
  children: React.ReactNode;
}) => (
  <div className="builder__section">
    <h2>
      {title}{" "}
      <span className={have === need ? "is-good" : have > need ? "is-bad" : ""}>
        {have}/{need}
        {unit && ` ${unit}`}
      </span>
      {note && <small>{note}</small>}
    </h2>
    {have === 0 ? (
      <p className="builder__hint">None yet.</p>
    ) : (
      <ul className="builder__rows">{children}</ul>
    )}
  </div>
);

const RemoveButton = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="builder__btn" onClick={onClick} aria-label="Remove">
    ✕
  </button>
);

const AddButton = ({
  on,
  disabled,
  onClick,
}: {
  on: boolean;
  disabled: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    className={`builder__btn ${on ? "is-on" : ""}`}
    disabled={disabled}
    onClick={onClick}
    aria-pressed={on}
  >
    {on ? "✓ Added" : "Add"}
  </button>
);

const CharacterPick = ({
  c,
  on,
  full,
  onToggle,
}: {
  c: Character;
  on: boolean;
  full: boolean;
  onToggle: () => void;
}) => (
  <li className="builder__row">
    <span className="builder__thumb">
      <CharacterArt character={c} placeholderSize="1rem" />
    </span>
    <span className="builder__row-name">
      {c.name}
      <small>
        {c.affiliation.filter((a) => a !== "TBD").slice(0, 2).join(" · ")}
        {isYes(c.owned) ? " · Owned" : ""}
      </small>
    </span>
    <span className="builder__threat" title="Threat">
      {c.statistics.points}
    </span>
    <AddButton on={on} disabled={!on && full} onClick={onToggle} />
  </li>
);

const TacticPick = ({
  t,
  on,
  full,
  restricted,
  onToggle,
}: {
  t: TacticCard;
  on: boolean;
  full: boolean;
  restricted: boolean;
  onToggle: () => void;
}) => (
  <li className="builder__row">
    <span className="builder__row-name">
      {t.name}
      <small>
        {t.characters || t.affiliation || "—"}
        {restricted ? " · Restricted" : ""}
        {isYes(t.owned) ? " · Owned" : ""}
      </small>
    </span>
    <AddButton on={on} disabled={!on && full} onClick={onToggle} />
  </li>
);

export default BuilderScreen;
