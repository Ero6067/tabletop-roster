import { useState } from "react";
import { initials } from "../utils";
import type { CSSProperties } from "react";
import type { ScUnit } from "../../../shared/starcraft";

interface Props {
  unit: Pick<ScUnit, "name" | "photo">;
  alt?: string;
  /** Font size of the initials placeholder, e.g. "8rem". */
  placeholderSize?: string;
}

// A StarCraft unit's photo from Archon, or the faction-coloured initials placeholder when it has
// none or the photo fails to load (say Archon moves it). The shop's photos are square, on a white
// background, so the frame turns white and fits the whole photo in (see .sc-photo). A battlefield
// scene fills the frame instead, zoomed in on the unit when `focus` says where it is: the photo
// is scaled up, then moved so that point sits in the centre, as CharacterArt does for MCP.
const ScUnitArt = ({ unit, alt = "", placeholderSize }: Props) => {
  const photo = unit.photo;
  // The photo that failed to load, if any: a new unit's photo gets its own try (see CharacterArt).
  const [failedSrc, setFailedSrc] = useState<string>();
  const failed = photo !== undefined && failedSrc === photo.src;

  if (!photo || failed)
    return (
      <div
        className="art-placeholder sc-art"
        aria-hidden="true"
        style={placeholderSize ? { fontSize: placeholderSize } : undefined}
      >
        {initials(unit.name)}
      </div>
    );

  const f = photo.focus;
  const style: CSSProperties | undefined = f
    ? { transform: `scale(${f.zoom}) translate(${50 - f.x}%, ${50 - f.y}%)` }
    : undefined;

  return (
    <img
      className={photo.scene ? "sc-photo sc-photo--scene" : "sc-photo"}
      src={photo.src}
      style={style}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(photo.src)}
    />
  );
};

export default ScUnitArt;
