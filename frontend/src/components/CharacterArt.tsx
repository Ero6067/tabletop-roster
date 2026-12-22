import { useState } from "react";
import type { CSSProperties } from "react";
import { initials, imageSrc } from "../utils";
import type { Character } from "../../../shared/types";

interface Props {
  character: Character;
  alt?: string;
  /** Font size of the initials placeholder, e.g. '8rem'. */
  placeholderSize?: string;
}

// Shows a character's photo, or an initials placeholder when there is no image
// or it fails to load (e.g. a linked AMG image that moved or was blocked).
//
// Optional `imageFocus: { x, y, zoom }` on the character frames one figure in a
// shared pack photo: x / y are the centre of the figure (in % of the photo),
// zoom is how far to zoom in (1 = whole photo). A zoom below 1 shrinks the photo
// (e.g. to keep a figure clear of the threat badge). That suits a transparent
// photo as it is; for one with a plain background, `fill` paints that colour
// around it so the frame shows no border. `pan` picks which part of a wide photo
// fills the square first, for a figure near its side; x / y are then % of that square.
const CharacterArt = ({ character, alt = "", placeholderSize }: Props) => {
  const src = imageSrc(character);
  // The photo that failed to load, if any. Remembering which one (not just "failed") means a new
  // character's photo gets its own try, with no effect needed to reset it.
  const [failedSrc, setFailedSrc] = useState<string>();
  const failed = !!src && failedSrc === src;

  if (!src || failed) {
    return (
      <div
        className="art-placeholder"
        aria-hidden="true"
        style={placeholderSize ? { fontSize: placeholderSize } : undefined}
      >
        {initials(character.name)}
      </div>
    );
  }

  // Zoom in and move the focus point (x%, y% of the photo) to the centre of the frame.
  const f = character.imageFocus;
  const style: CSSProperties | undefined = f
    ? {
        transform: `scale(${f.zoom}) translate(${50 - f.x}%, ${50 - f.y}%)`,
        // Which part of a wide / tall photo the square shows before zooming.
        // Only the longer side has room to move, so the same % serves both axes.
        ...(f.pan !== undefined ? { objectPosition: `${f.pan}% ${f.pan}%` } : {}),
        // A shadow far wider than the frame fills the space around a shrunk photo,
        // and an outline drawn just inside its edge hides the photo's slightly
        // grey compression fringe, so no seam shows.
        ...(f.fill
          ? {
              boxShadow: `0 0 0 100vmax ${f.fill}`,
              outline: `3px solid ${f.fill}`,
              outlineOffset: "-3px",
            }
          : {}),
      }
    : undefined;

  return (
    <img
      src={src}
      alt={alt}
      style={style}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
    />
  );
};

export default CharacterArt;
