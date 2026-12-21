import { useEffect, useState } from "react";
import { initials } from "../utils";
import type { ScUnit } from "../../../shared/starcraft";

interface Props {
  unit: Pick<ScUnit, "name" | "image">;
  alt?: string;
  /** Font size of the initials placeholder, e.g. "8rem". */
  placeholderSize?: string;
}

// A StarCraft unit's photo from Archon's shop, or the faction-coloured initials placeholder when
// it has none or the photo fails to load (say Archon moves it). The shop's photos are square, on a
// white background, so the frame turns white and fits the whole photo in (see .sc-photo).
const ScUnitArt = ({ unit, alt = "", placeholderSize }: Props) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [unit.image]);

  if (!unit.image || failed)
    return (
      <div
        className="art-placeholder sc-art"
        aria-hidden="true"
        style={placeholderSize ? { fontSize: placeholderSize } : undefined}
      >
        {initials(unit.name)}
      </div>
    );

  return (
    <img
      className="sc-photo"
      src={unit.image}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
};

export default ScUnitArt;
