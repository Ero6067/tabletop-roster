import { Link, useLoaderData, useParams } from "react-router";
import ScenarioText from "../components/ScenarioText";
import type { ScLevel, ScMission, ScMissionSide } from "../../../shared/starcraft";
import type { starcraftLoader } from "../data";

const LEVELS: { level: ScLevel; title: string; table: string }[] = [
  { level: "standard", title: "Standard Engagement", table: "54×36″ table" },
  { level: "skirmish", title: "Skirmish Level", table: "36×36″ table" },
];

/** One side of the card: its numbers, then its three blocks of rules. */
const Side = ({ side, title, table }: { side: ScMissionSide; title: string; table: string }) => (
  <section className="section panel sc-mission-side" aria-label={title}>
    <h2>{title}</h2>
    <p className="sc-mission-side__table">{table}</p>
    <div className="stat-row sc-stat-row">
      <div className="stat">
        <b>{side.supply}</b>
        <span>Supply</span>
      </div>
      <div className="stat">
        <b>+{side.perRound}</b>
        <span>Per round</span>
      </div>
      <div className="stat">
        <b>{side.gameLength}</b>
        <span>Rounds</span>
      </div>
    </div>
    <h3>Mission parameters</h3>
    <ScenarioText paragraphs={side.parameters} />
    <h3>Scoring conditions</h3>
    <ScenarioText paragraphs={side.scoring} />
    <h3>Additional conditions</h3>
    <ScenarioText paragraphs={side.additional} />
  </section>
);

// One Mission Card, both sides next to each other, and the Deployments to play it on.
const ScMissionScreen = () => {
  const { id } = useParams<"id">();
  const { missions, deployments } = useLoaderData<typeof starcraftLoader>();
  const i = missions.findIndex((m) => m.index === id);
  const mission: ScMission | undefined = missions[i];

  if (!mission) {
    return (
      <div className="container">
        <Link to="/starcraft/scenarios" className="back-link">
          ← Back to Scenarios
        </Link>
        <div className="empty-state panel">
          <h2>Mission not found</h2>
          <p>No Mission Card has the ID “{id}”.</p>
        </div>
      </div>
    );
  }

  const prev = missions[i - 1];
  const next = missions[i + 1];

  return (
    <div className="container">
      <Link to="/starcraft/scenarios" className="back-link">
        ← Back to Scenarios
      </Link>

      <div className="detail__head">
        <span className="code">Wave {mission.wave}</span>
        <h1>{mission.name}</h1>
        <p className="alias">Mission Card</p>
      </div>

      <div className="sc-mission-sides">
        {LEVELS.map((l) => (
          <Side key={l.level} side={mission[l.level]} title={l.title} table={l.table} />
        ))}
      </div>

      <section className="section panel" aria-labelledby="h-play-on">
        <h2 id="h-play-on">Play it on</h2>
        <p className="side-note">
          The Mission and the Deployment are picked separately, so any Deployment on the same side of its card works.
        </p>
        <dl className="tactic-facts">
          {LEVELS.map((l) => (
            <div key={l.level}>
              <dt>{l.title}</dt>
              <dd className="chip-row">
                {deployments
                  .filter((d) => d.level === l.level)
                  .map((d) => (
                    <Link key={d.index} className="chip" to={`/starcraft/scenarios/deployment/${d.index}`}>
                      {d.name}
                    </Link>
                  ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="prev-next" aria-label="Browse Missions">
        {prev ? (
          <Link to={`/starcraft/scenarios/mission/${prev.index}`} className="panel prev">
            <small>← Previous mission</small>
            <span>{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/starcraft/scenarios/mission/${next.index}`} className="panel next">
            <small>Next mission →</small>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default ScMissionScreen;
