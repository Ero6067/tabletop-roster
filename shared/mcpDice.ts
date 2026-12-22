// The Crisis Protocol dice faces that card text writes in brackets, like "[Wildcard] Bleed:". The
// site shows them as icons (frontend/src/components/DieIcon.tsx), drawn for this project rather
// than copied from AMG's cards. Blanks have no icon on the dice, so card text never brackets them.

export const DIE_FACES = ["Hit", "Crit", "Wildcard", "Block", "Failure"] as const;
export type DieFace = (typeof DIE_FACES)[number];

export type DicePart = string | { face: DieFace };

const pattern = new RegExp(`\\[(${DIE_FACES.join("|")})\\]`, "g");

/** Splits card text into plain strings and the dice faces written in it as [Name]. */
export const splitDice = (text: string): DicePart[] => {
  const parts: DicePart[] = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ face: m[1] as DieFace });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};
