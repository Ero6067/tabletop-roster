// A Deployment Card's map, drawn as an SVG whose units are inches: the table, a faint 6″ grid,
// both players' deployment zones and the numbered Mission Markers. Colours come from CSS, so the
// map follows the light and dark themes.
import { markerTeam, type ScDeployment, type ScZone } from "../../../shared/starcraft";

const PAD = 3; // room around the table for the size labels, in inches

/** Whether two rectangles overlap or touch. */
const touches = (a: ScZone, b: ScZone) =>
  a.x <= b.x + b.w && b.x <= a.x + a.w && a.y <= b.y + b.h && b.y <= a.y + a.h;

/** One label per zone area: an L-shaped zone is two touching rectangles, so it's labelled once,
 * in its bigger rectangle. */
const labelled = (zones: ScZone[]): ScZone[] => {
  const out: ScZone[] = [];
  const bySize = [...zones].sort((a, b) => b.w * b.h - a.w * a.h);
  for (const z of bySize)
    if (!out.some((o) => o.team === z.team && touches(o, z))) out.push(z);
  return out;
};

interface Props {
  deployment: ScDeployment;
  /** A small version for lists: no grid or size labels. */
  compact?: boolean;
}

const DeploymentMap = ({ deployment: d, compact = false }: Props) => {
  const pad = compact ? 0.5 : PAD;
  // A line every 6″, plus the centre lines (27″ across a 54″ table isn't on the 6″ grid).
  const grid: number[][] = [];
  for (let x = 6; x < d.width; x += 6) if (x !== d.width / 2) grid.push([x, 0, x, d.height]);
  for (let y = 6; y < d.height; y += 6) if (y !== d.height / 2) grid.push([0, y, d.width, y]);
  const centre = [
    [d.width / 2, 0, d.width / 2, d.height],
    [0, d.height / 2, d.width, d.height / 2],
  ];
  const markers = [...d.markers].sort((a, b) => a.n - b.n);

  return (
    <svg
      className={`dmap${compact ? " dmap--compact" : ""}`}
      viewBox={`${-pad} ${-pad} ${d.width + pad * 2} ${d.height + pad * 2}`}
      role="img"
      aria-label={`${d.name} map: a ${d.width} by ${d.height} inch table with ${markers.length} Mission Markers`}
    >
      <rect className="dmap__table" x={0} y={0} width={d.width} height={d.height} />
      {!compact &&
        [...grid.map((l) => ["grid", l] as const), ...centre.map((l) => ["centre", l] as const)].map(
          ([kind, [x1, y1, x2, y2]]) => (
            <line
              key={`${x1}-${y1}-${x2}-${y2}`}
              className={`dmap__${kind}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
            />
          ),
        )}
      {/* Each team's zones are one see-through layer, so where an L shape's two rectangles
          overlap the corner isn't drawn twice as dark. */}
      {(["red", "blue"] as const).map((team) => (
        <g key={team} className={`dmap__zone dmap__zone--${team}`}>
          {d.zones
            .filter((z) => z.team === team)
            .map((z, i) => (
              <rect key={i} x={z.x} y={z.y} width={z.w} height={z.h} />
            ))}
        </g>
      ))}
      {!compact &&
        labelled(d.zones).map((z) => (
          <text
            key={`${z.team}-${z.x}-${z.y}`}
            className={`dmap__zone-label dmap__zone-label--${z.team}`}
            x={z.x + z.w / 2}
            y={z.y + z.h / 2}
            // Tall, narrow zones read better with their label turned on its side.
            transform={z.h > z.w * 1.5 ? `rotate(-90 ${z.x + z.w / 2} ${z.y + z.h / 2})` : undefined}
          >
            {z.team === "red" ? "Red" : "Blue"}
          </text>
        ))}
      <rect className="dmap__edge" x={0} y={0} width={d.width} height={d.height} />
      {markers.map((m) => (
        <g key={m.n} className={`dmap__marker dmap__marker--${markerTeam(m)}`}>
          <circle cx={m.x} cy={m.y} r={compact ? 1.8 : 1.5} />
          <text x={m.x} y={m.y}>
            {m.n}
          </text>
        </g>
      ))}
      {!compact && (
        <>
          <text className="dmap__size" x={d.width / 2} y={-1.2}>
            {d.width}″
          </text>
          <text className="dmap__size" x={-1.2} y={d.height / 2} transform={`rotate(-90 -1.2 ${d.height / 2})`}>
            {d.height}″
          </text>
        </>
      )}
    </svg>
  );
};

export default DeploymentMap;
