// A Crisis Protocol dice face as an icon, sized to sit inline in card text. The five shapes are
// drawn for this project (an explosion, "!", a swirl, a shield and a skull), not traced from
// AMG's icons. They're drawn in currentColor, so they follow the text colour in dark and light
// mode, and each one carries its name for screen readers.
import type { ReactNode } from "react";
import type { DieFace } from "../../../shared/mcpDice";

const shapes: Record<DieFace, ReactNode> = {
  Hit: (
    <path d="M12 1.5 13.39 8.22 17.29 5.22 15.64 9.85 22.46 9.1 16.5 12.5 20.56 15.28 15.64 15.15 18.17 21 13.39 16.78 12 21.5 10.61 16.78 5.83 21 8.36 15.15 3.44 15.28 7.5 12.5 1.54 9.1 8.36 9.85 6.71 5.22 10.61 8.22Z" />
  ),
  Crit: (
    <>
      <path d="M9.5 4a2.5 2.5 0 0 1 5 0l-.9 10.4a1.6 1.6 0 0 1-3.2 0Z" />
      <circle cx="12" cy="19.6" r="2.4" />
    </>
  ),
  // Four half-circles, each 2.25 bigger than the last, so the turns stay apart at text size.
  Wildcard: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      d="M12 10.9A2.25 2.25 0 0 1 16.5 10.9 4.5 4.5 0 0 1 7.5 10.9 6.75 6.75 0 0 1 21 10.9 9 9 0 0 1 3 10.9"
    />
  ),
  Block: <path d="M12 1.5 20.5 4.8V11c0 5.4-3.6 9.6-8.5 11.5C7.1 20.6 3.5 16.4 3.5 11V4.8Z" />,
  // The eyes and nose are holes (evenodd), so the background shows through them.
  Failure: (
    <path
      fillRule="evenodd"
      d="M12 2C6.5 2 3 5.8 3 10.5c0 2.7 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1.5v1.5h2V20h3v1.5h2V20H17a1 1 0 0 0 1-1v-2.7c1.8-1.2 3-3.1 3-5.8C21 5.8 17.5 2 12 2ZM6.3 11a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0ZM13.3 11a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0ZM12 13.6l-1.3 2.4h2.6Z"
    />
  ),
};

const DieIcon = ({ face }: { face: DieFace }) => (
  <svg className="die-icon" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label={face}>
    <title>{face}</title>
    {shapes[face]}
  </svg>
);

export default DieIcon;
