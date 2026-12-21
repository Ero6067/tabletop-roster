// A Crisis Card's map, drawn as an SVG whose units are inches: the 36″ battlefield, the coloured
// strip along each player's edge, the map card's orange range rulers and the numbered objective
// tokens. It's redrawn from the measurements in backend/data/crisisMaps.ts, not copied from the
// card, and its colours come from CSS so it follows the light and dark themes.
import {
  BATTLEFIELD,
  EDGE_DEPTH,
  RANGE_INCHES,
  type CrisisMap as CrisisMapData,
  type MapRuler,
} from "../../../shared/crisisMap";
import type { CrisisType } from "../../../shared/types";

const PAD = 3; // room around the battlefield for the size labels, in inches
const RULER = 1.7; // how wide a range ruler is drawn, in inches

/** One ruler as its pieces: a rectangle and a Range number each, laid from the edge inwards. */
// x and y: where the ruler runs across its length (only the one across matters for each direction).
const pieces = (r: MapRuler, x: number, y: number) => {
  let from = 0; // inches from the edge
  return r.ranges.map((n) => {
    const len = n * RANGE_INCHES;
    const start = from;
    from += len;
    // Distance from the edge turned into the piece's place on the battlefield.
    const along =
      r.from === "top" || r.from === "left" ? start : BATTLEFIELD - start - len;
    const vertical = r.from === "top" || r.from === "bottom";
    const rect = vertical
      ? { x: x - RULER / 2, y: along, width: RULER, height: len }
      : { x: along, y: y - RULER / 2, width: len, height: RULER };
    return {
      n,
      rect,
      cx: rect.x + rect.width / 2,
      cy: rect.y + rect.height / 2,
    };
  });
};

interface Props {
  map: CrisisMapData;
  /** Extract tokens are drawn red and Secure tokens blue, like the card's type badge. */
  type?: CrisisType;
}

const CrisisMap = ({ map, type }: Props) => {
  const mid = BATTLEFIELD / 2;
  const tone = type ? type.toLowerCase() : "neutral";
  return (
    <svg
      className="dmap cmap"
      viewBox={`${-PAD} ${-PAD} ${BATTLEFIELD + PAD * 2} ${BATTLEFIELD + PAD * 2}`}
      role="img"
      aria-label={`${map.letter ? `Map ${map.letter}` : "The card's map"}: a ${BATTLEFIELD} inch square battlefield with ${map.tokens.length} objective tokens`}
    >
      <rect
        className="dmap__table"
        x={0}
        y={0}
        width={BATTLEFIELD}
        height={BATTLEFIELD}
      />
      <rect
        className="cmap__band cmap__band--top"
        x={0}
        y={0}
        width={BATTLEFIELD}
        height={EDGE_DEPTH}
      />
      <rect
        className="cmap__band cmap__band--bottom"
        x={0}
        y={BATTLEFIELD - EDGE_DEPTH}
        width={BATTLEFIELD}
        height={EDGE_DEPTH}
      />
      <line
        className="dmap__centre"
        x1={mid}
        y1={0}
        x2={mid}
        y2={BATTLEFIELD}
      />
      <line
        className="dmap__centre"
        x1={0}
        y1={mid}
        x2={BATTLEFIELD}
        y2={mid}
      />
      <rect
        className="dmap__edge"
        x={0}
        y={0}
        width={BATTLEFIELD}
        height={BATTLEFIELD}
      />
      {map.rulers.map((r) => {
        const t = map.tokens[r.token];
        return (
          <g key={`${r.token}-${r.from}`} className="cmap__ruler">
            {pieces(r, r.at ?? t.x, r.at ?? t.y).map((p) => (
              <g key={`${p.rect.x}-${p.rect.y}`}>
                <rect {...p.rect} />
                <text x={p.cx} y={p.cy}>
                  {p.n}
                </text>
              </g>
            ))}
          </g>
        );
      })}
      {map.tokens.map((t, i) => (
        <g key={i} className={`cmap__token cmap__token--${tone}`}>
          <circle cx={t.x} cy={t.y} r={1.25} />
          <text x={t.x} y={t.y}>
            {i + 1}
          </text>
        </g>
      ))}
      <text className="dmap__size" x={mid} y={-1.2}>
        {BATTLEFIELD}″
      </text>
      <text
        className="dmap__size"
        x={-1.2}
        y={mid}
        transform={`rotate(-90 -1.2 ${mid})`}
      >
        {BATTLEFIELD}″
      </text>
    </svg>
  );
};

export default CrisisMap;
