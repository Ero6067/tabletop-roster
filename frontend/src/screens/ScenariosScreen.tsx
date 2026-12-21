import { Link, useLoaderData } from "react-router";
import DeploymentMap from "../components/DeploymentMap";
import type { ScDeployment, ScMission } from "../../../shared/starcraft";
import type { starcraftLoader } from "../data";

/** "Supply 6, +2 a round · 5 rounds", from one side of a Mission Card. */
const sideText = (s: ScMission["standard"]) =>
  `Supply ${s.supply}, +${s.perRound} a round · ${s.gameLength} rounds`;

const MissionTile = ({ mission: m }: { mission: ScMission }) => (
  <Link to={`/starcraft/scenarios/mission/${m.index}`} className="tactic-tile sc-mission-tile">
    <div className="tactic-tile__top">
      <span className="tactic-tile__kind">Mission</span>
      <span className="sc-wave">Wave {m.wave}</span>
    </div>
    <h3 className="tactic-tile__name">{m.name}</h3>
    <dl className="sc-mission-tile__sides">
      <div>
        <dt>Standard</dt>
        <dd>{sideText(m.standard)}</dd>
      </div>
      <div>
        <dt>Skirmish</dt>
        <dd>{sideText(m.skirmish)}</dd>
      </div>
    </dl>
  </Link>
);

/** One Deployment Card: its Standard map and the Skirmish map on its back. */
const DeploymentCard = ({ standard, skirmish }: { standard: ScDeployment; skirmish?: ScDeployment }) => (
  <div className="panel sc-deploy-card">
    {[standard, skirmish].filter((d): d is ScDeployment => !!d).map((d) => (
      <Link key={d.index} to={`/starcraft/scenarios/deployment/${d.index}`} className="sc-deploy-card__side">
        <DeploymentMap deployment={d} compact />
        <span className="sc-deploy-card__name">{d.name}</span>
        <span className="sc-deploy-card__meta">
          {d.level === "standard" ? "Standard" : "Skirmish"} · {d.width}×{d.height}″ · Wave {d.wave}
        </span>
      </Link>
    ))}
  </div>
);

// Every Scenario Card: the Missions (how you score) and the Deployment Cards (where the armies
// set up and where the Mission Markers go), each with a Standard and a Skirmish side.
const ScenariosScreen = () => {
  const { missions, deployments } = useLoaderData<typeof starcraftLoader>();
  const cards = deployments
    .filter((d) => d.level === "standard")
    .map((s) => ({ standard: s, skirmish: deployments.find((d) => d.index === s.otherSide) }));

  return (
    <div className="container">
      <div className="page-title">
        <h1>Scenarios</h1>
        <p>Mission and Deployment Cards</p>
      </div>

      <p className="side-note sc-scenario-intro">
        Before a game, pick a Mission and a Deployment. Every card has two sides:{" "}
        <strong>Standard Engagement</strong> for a 54×36″ table and <strong>Skirmish Level</strong> for
        a smaller 36×36″ one.
      </p>

      <section aria-labelledby="h-missions" className="sc-scenario-section">
        <h2 id="h-missions">Missions</h2>
        <div className="tactic-grid">
          {missions.map((m) => (
            <MissionTile key={m.index} mission={m} />
          ))}
        </div>
      </section>

      <section aria-labelledby="h-deployments" className="sc-scenario-section">
        <h2 id="h-deployments">Deployments</h2>
        <div className="sc-deploy-grid">
          {cards.map((c) => (
            <DeploymentCard key={c.standard.index} {...c} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ScenariosScreen;
