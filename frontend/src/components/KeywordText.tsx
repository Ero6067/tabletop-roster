// Rules text with its keywords marked, from the StarCraft or Crisis Protocol glossary. Hovering a keyword with a mouse, or tapping it on a
// touch screen, shows what it does, in a tooltip drawn above the page so a card's edges never clip
// it. A tap opens it, and tapping anywhere (the keyword again included) or scrolling closes it.
// A scrolling swipe isn't a tap, so the browser never sends a click for it.
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";
import DieIcon from "./DieIcon";
import type { Keyword as KeywordInfo } from "../../../shared/keywords";
import { splitDice } from "../../../shared/mcpDice";
import { splitMcpKeywords, splitMcpPowerName } from "../../../shared/mcpKeywords";
import { splitKeywords } from "../../../shared/scKeywords";

// "crisisPowerName" is for superpower names, where only the keyword superpowers (Flight, Stealth
// and so on) are marked.
const splitters = {
  starcraft: splitKeywords,
  crisis: splitMcpKeywords,
  crisisPowerName: splitMcpPowerName,
};

const GAP = 8; // px between the keyword and its tooltip, and the least gap to the window's edge

const Tooltip = ({
  keyword,
  anchor,
  onClose,
}: {
  keyword: KeywordInfo;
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

const Keyword = ({ word, keyword }: { word: string; keyword: KeywordInfo }) => {
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const span = useRef<HTMLSpanElement>(null);
  // What last pressed the keyword: a click event doesn't say whether it came from a mouse or a finger.
  const pressedWith = useRef("mouse");
  const hide = useCallback(() => setAnchor(null), []);
  const showAt = (el: HTMLElement) => setAnchor(el.getBoundingClientRect());

  // A mouse opens it on hover and closes it on leaving.
  const enter = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "mouse") showAt(e.currentTarget);
  };
  const leave = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "mouse") hide();
  };
  // A finger or pen opens it with a tap, and a second tap closes it.
  const tap = (e: MouseEvent<HTMLSpanElement>) => {
    if (pressedWith.current === "mouse") return;
    if (anchor) hide();
    else showAt(e.currentTarget);
  };

  // While it's open after a tap, a tap anywhere else closes it (and the Escape key, for keyboards).
  useEffect(() => {
    if (!anchor) return;
    const outside = (e: globalThis.PointerEvent) => {
      if (!span.current?.contains(e.target as Node)) hide();
    };
    const escape = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [anchor, hide]);

  return (
    <>
      <span
        ref={span}
        className="kw"
        onPointerEnter={enter}
        onPointerLeave={leave}
        onPointerDown={(e) => (pressedWith.current = e.pointerType)}
        onClick={tap}
      >
        {word}
      </span>
      {anchor && <Tooltip keyword={keyword} anchor={anchor} onClose={hide} />}
    </>
  );
};

// Plain text with the game's keywords marked.
const Keywords = ({ text, game }: { text: string; game: keyof typeof splitters }) => (
  <>
    {splitters[game](text).map((part, i) =>
      typeof part === "string" ? part : <Keyword key={i} word={part.word} keyword={part.keyword} />,
    )}
  </>
);

/**
 * Renders text, turning each of the game's keywords in it into a hoverable, tappable term. In
 * Crisis Protocol text, dice faces written as "[Crit]" become icons too.
 */
const KeywordText = ({ text, game }: { text: string; game: keyof typeof splitters }) =>
  game === "crisis" ? (
    <>
      {splitDice(text).map((part, i) =>
        typeof part === "string" ? (
          <Keywords key={i} text={part} game={game} />
        ) : (
          <DieIcon key={i} face={part.face} />
        ),
      )}
    </>
  ) : (
    <Keywords text={text} game={game} />
  );

export default KeywordText;
