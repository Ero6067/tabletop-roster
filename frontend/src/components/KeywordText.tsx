// StarCraft rules text with its keywords marked. Hovering a keyword with a mouse shows what it
// does, in a tooltip drawn above the page so a card's edges never clip it. Touch screens see plain
// text: there's no hover there, and a tap would be easy to trigger by accident while scrolling.
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { splitKeywords, type ScKeyword } from "../../../shared/scKeywords";

const GAP = 8; // px between the keyword and its tooltip, and the least gap to the window's edge

const Tooltip = ({
  keyword,
  anchor,
  onClose,
}: {
  keyword: ScKeyword;
  anchor: DOMRect;
  onClose: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  // Measure the tooltip once it's drawn, then centre it over the keyword, kept inside the window.
  // It goes above the keyword, or below when there isn't room above.
  useLayoutEffect(() => {
    const tip = ref.current!.getBoundingClientRect();
    const centre = anchor.left + anchor.width / 2 - tip.width / 2;
    const left = Math.min(Math.max(centre, GAP), window.innerWidth - tip.width - GAP);
    const above = anchor.top - tip.height - GAP;
    setPos({ left, top: above >= GAP ? above : anchor.bottom + GAP });
  }, [anchor]);

  // Scrolling moves the keyword but not the tooltip, so close it rather than leave it behind.
  useEffect(() => {
    window.addEventListener("scroll", onClose, { capture: true, passive: true });
    return () => window.removeEventListener("scroll", onClose, { capture: true });
  }, [onClose]);

  return createPortal(
    <div
      ref={ref}
      role="tooltip"
      className="kw-tip"
      style={pos ? { left: pos.left, top: pos.top } : { visibility: "hidden" }}
    >
      <strong className="kw-tip__term">{keyword.term}</strong>
      <span>{keyword.text}</span>
      <span className="kw-tip__source">{keyword.source}</span>
    </div>,
    document.body,
  );
};

const Keyword = ({ word, keyword }: { word: string; keyword: ScKeyword }) => {
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const hide = () => setAnchor(null);
  const show = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "mouse") setAnchor(e.currentTarget.getBoundingClientRect());
  };
  return (
    <>
      <span className="kw" onPointerEnter={show} onPointerLeave={hide}>
        {word}
      </span>
      {anchor && <Tooltip keyword={keyword} anchor={anchor} onClose={hide} />}
    </>
  );
};

/** Renders text, turning each StarCraft keyword in it into a hoverable term. */
const KeywordText = ({ text }: { text: string }) => (
  <>
    {splitKeywords(text).map((part, i) =>
      typeof part === "string" ? part : <Keyword key={i} word={part.word} keyword={part.keyword} />,
    )}
  </>
);

export default KeywordText;
