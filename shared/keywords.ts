// Finding rules keywords in card text, for the hover and tap tooltips. Each game has its own
// glossary (scKeywords.ts for StarCraft, mcpKeywords.ts for Crisis Protocol); this file holds what
// they share: the entry shape and the splitter that finds a glossary's words in text.

export interface Keyword {
  /** The keyword as the rulebook writes it, like "PRECISION (X)" or "Bleed". */
  term: string;
  /** A one- or two-sentence summary of what it does. */
  text: string;
  /** Where the full rule is: a rulebook page, or the card that defines it. */
  source: string;
}

export type KeywordPart = string | { word: string; keyword: Keyword };

export interface Glossary {
  /** Keyed by the words exactly as card text writes them (matching is case-sensitive). */
  entries: Record<string, Keyword>;
  /** Other spellings, like "Pushed" for "Push", mapped to their key in entries. */
  variants?: Record<string, string>;
  /**
   * Words that only count when what follows doesn't match: a regular expression for the text
   * after the word. "Place" followed by " 4" places tokens on a Crisis Card, not a character.
   */
  notBefore?: Record<string, string>;
  /** The same, for every word: " attack" after a word means it's part of a name, like "Shield Throw attack". */
  notBeforeAny?: string;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&");

/** Makes a function that splits text into plain strings and the glossary's keywords. */
export const keywordSplitter = ({
  entries,
  variants = {},
  notBefore = {},
  notBeforeAny,
}: Glossary) => {
  const words = [...Object.keys(entries), ...Object.keys(variants)]
    // Longest first, so "NON-LETHAL DAMAGE" wins over "NON-LETHAL".
    .sort((a, b) => b.length - a.length)
    .map((w) => {
      const not = [notBefore[w], notBeforeAny].filter(Boolean);
      return escape(w) + (not.length ? `(?!${not.join("|")})` : "");
    });
  // Whole words only, so a keyword inside a longer word never matches.
  const pattern = new RegExp(
    `(?<![A-Za-z'’-])(?:${words.join("|")})(?![A-Za-z'’-])`,
    "g",
  );

  return (text: string): KeywordPart[] => {
    const parts: KeywordPart[] = [];
    let last = 0;
    for (const m of text.matchAll(pattern)) {
      const word = m[0];
      if (m.index > last) parts.push(text.slice(last, m.index));
      parts.push({ word, keyword: entries[variants[word] ?? word] });
      last = m.index + word.length;
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts;
  };
};
