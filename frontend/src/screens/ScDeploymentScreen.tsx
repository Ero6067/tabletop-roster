import { Link, useLoaderData, useParams } from "react-router";
import DeploymentMap from "../components/DeploymentMap";
import { markerOwner, markerPosition } from "../scCards";
import { markerTeam } from "../../../shared/starcraft";
import type { starcraftLoader } from "../data";

const LEVEL_NAMES = { standard: "Standard Engagement", skirmish: "Skirmish Level" };

// One Deployment Card side: the map, where each Mission Marker goes, and the map on its back.
// Previous / Next step through every map, card by card.
const ScDeploymentScreen = () => {
  const { id } = useParams<"id">();
  const { deployments } = useLoaderData<typeof starcraftLoader>();
  const i = deployments.findIndex((d) => d.index === id);
  const d = deployments[i];

  if (!d) {
    return (
      <div className="container">
        <Link to="/starcraft/scenarios" className="back-link">
          ← Back to Scenarios
        </Link>
        <div className="empty-state panel">
          <h2>Deployment not found</h2>
          <p>No Deployment Card has the ID “{id}”.</p>
        </div>
      </div>
    );
  }

  const back = deployments.find((x) => x.index === d.otherSide);
  const prev = deployments[i - 1];
  const next = deployments[i + 1];
  const markers = [...d.markers].sort((a, b) => a.n - b.n);

  return (
    <div className="container">
      <Link to="/starcraft/scenarios" className="back-link">
        ← Back to Scenarios
      </Link>

      <div className="detail__head">
        <span className="code">
          {d.width}×{d.height}″
        </span>
        <h1>{d.name}</h1>
        <p className="alias">
          Deployment Card · {LEVEL_NAMES[d.level]}
          {d.credit && ` · created by ${d.credit}`}
        </p>
      </div>

      <div className="sc-deploy-layout">
        <section className="section panel sc-deploy-map" aria-labelledby="h-map">
          <h2 id="h-map">Map</h2>
          <DeploymentMap deployment={d} />
          <p className="side-note">
            Faint lines every 6″; the dashed lines cross at the centre. Each player deploys in their colour's zone.
          </p>
        </section>

        <div>
          <section className="section panel" aria-labelledby="h-markers">
            <h2 id="h-markers">Mission Markers</h2>
            <table className="sc-table sc-markers">
              <thead>
                <tr>
                  <th scope="col">Marker</th>
                  <th scope="col">Colour</th>
                  <th scope="col">Where</th>
                </tr>
              </thead>
              <tbody>
                {markers.map((m) => (
                  <tr key={m.n}>
                    <th scope="row">
                      <span className={`sc-marker-dot sc-marker-dot--${markerTeam(m)}`}>{m.n}</span>
                    </th>
                    <td>{markerOwner(m)}</td>
                    <td>{markerPosition(d, m)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="section panel" aria-labelledby="h-card">
            <h2 id="h-card">Card</h2>
            <dl className="tactic-facts">
              <div>
                <dt>Side</dt>
                <dd>{LEVEL_NAMES[d.level]}</dd>
              </div>
              <div>
                <dt>Table</dt>
                <dd>
                  {d.width}×{d.height}″
                </dd>
              </div>
              <div>
                <dt>Released</dt>
                <dd>Wave {d.wave}</dd>
              </div>
              {back && (
                <div>
                  <dt>On the back</dt>
                  <dd>
                    <Link className="chip" to={`/starcraft/scenarios/deployment/${back.index}`}>
                      {back.name}
                    </Link>{" "}
                    ({LEVEL_NAMES[back.level]})
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>
      </div>

      <nav className="prev-next" aria-label="Browse Deployments">
        {prev ? (
          <Link to={`/starcraft/scenarios/deployment/${prev.index}`} className="panel prev">
            <small>← Previous deployment</small>
            <span>{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/starcraft/scenarios/deployment/${next.index}`} className="panel next">
            <small>Next deployment →</small>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default ScDeploymentScreen;
