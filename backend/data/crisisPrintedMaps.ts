import type { CrisisMap } from '../../shared/crisisMap.ts'

// The maps the newer Crisis Cards print on the card itself ("as shown on the map below"), by card
// id. Measured from the card images in the Cerebro fan builder (cerebromcp.com), the same way as the
// lettered map cards in crisisMaps.ts: each position comes from the card's range rulers (Range N is
// 2N″), and a token the card doesn't measure sits opposite a measured one through the centre.
//
// Some cards lay a ruler along a centre line instead of through the token, to show how far in a
// row of tokens sits; `at` says where. A few printed maps are the same as a lettered map card,
// which the app works out and shows (Scientific Samples is Map D, for example).
//
// Where a card's picture and its ruler numbers disagree (the Range 2 pieces are often drawn a
// little long), the token follows the numbers, since that's what's measured on the table.

const Q = '[Crit]', W = '[Wildcard]', H = '[Hit]', B = '[Block]', F = '[Failure]'

const printed: Record<string, Omit<CrisisMap, 'letter' | 'sameAs'>> = {
  'assault-ships-make-sweeping-search': {
    tokens: [{ x: 14, y: 14 }, { x: 28, y: 14 }, { x: 8, y: 22 }, { x: 22, y: 22 }],
    rulers: [
      { token: 1, from: 'top', ranges: [3, 4] },
      { token: 1, from: 'right', ranges: [4] },
      { token: 3, from: 'right', ranges: [4, 3] },
      { token: 3, from: 'bottom', ranges: [4, 3] },
    ],
  },
  'deadline-to-destruction': {
    tokens: [{ x: 18, y: 10 }, { x: 10, y: 18 }, { x: 26, y: 18 }, { x: 18, y: 26 }],
    rulers: [
      { token: 1, from: 'left', ranges: [5] },
      { token: 3, from: 'bottom', ranges: [5] },
    ],
  },
  'evidence-of-experimental-soldiers-exposed': {
    tokens: [{ x: 8, y: 18 }, { x: 18, y: 18 }, { x: 28, y: 18 }],
    rulers: [
      { token: 0, from: 'left', ranges: [4] },
      { token: 2, from: 'right', ranges: [4] },
    ],
  },
  'guardians-save-shiar-empress-in-style': {
    tokens: [{ x: 12, y: 14 }, { x: 24, y: 14 }, { x: 12, y: 22 }, { x: 24, y: 22 }],
    rulers: [
      { token: 2, from: 'left', ranges: [2, 4] },
      { token: 2, from: 'bottom', ranges: [5, 2] },
    ],
  },
  'inhumans-deploy-advanced-weaponry': {
    tokens: [{ x: 6, y: 18 }, { x: 10, y: 18 }, { x: 26, y: 18 }, { x: 30, y: 18 }],
    rulers: [
      { token: 0, from: 'left', ranges: [3] },
      { token: 1, from: 'left', ranges: [5] },
    ],
  },
  'jailbreak-leads-to-mass-mutant-escape': {
    tokens: [{ x: 10, y: 10 }, { x: 26, y: 10 }, { x: 10, y: 26 }, { x: 26, y: 26 }],
    rulers: [
      { token: 1, from: 'top', ranges: [5] },
      { token: 1, from: 'right', ranges: [5] },
    ],
  },
  // Each Prison Block is marked with the die results that pick it; the unmarked one is Blank.
  'lockdown-security-systems-stymie-breakout': {
    tokens: [
      { x: 14, y: 14, note: `Marked ${Q} and ${W}` },
      { x: 22, y: 14, note: `Marked ${H}` },
      { x: 14, y: 22, note: 'Unmarked: Blank' },
      { x: 22, y: 22, note: `Marked ${B} and ${F}` },
    ],
    rulers: [
      { token: 0, from: 'top', ranges: [2, 5], at: 18 },
      { token: 0, from: 'left', ranges: [5, 2], at: 18 },
      { token: 1, from: 'top', ranges: [2, 5], at: 18 },
      { token: 1, from: 'right', ranges: [2, 5], at: 18 },
      { token: 2, from: 'left', ranges: [5, 2], at: 18 },
      { token: 2, from: 'bottom', ranges: [5, 2], at: 18 },
      { token: 3, from: 'right', ranges: [2, 5], at: 18 },
      { token: 3, from: 'bottom', ranges: [5, 2], at: 18 },
    ],
  },
  'mkraan-crystal-gets-heroes-home': {
    tokens: [{ x: 14, y: 14 }, { x: 22, y: 14 }, { x: 14, y: 22 }, { x: 22, y: 22 }],
    rulers: [
      { token: 1, from: 'top', ranges: [4, 3] },
      { token: 1, from: 'right', ranges: [2, 5] },
    ],
  },
  'power-overload-factory-goes-up-in-flames': {
    tokens: [{ x: 18, y: 10 }, { x: 12, y: 16 }, { x: 24, y: 20 }, { x: 18, y: 26 }],
    rulers: [
      { token: 1, from: 'top', ranges: [5, 3] },
      { token: 2, from: 'right', ranges: [4, 2], at: 18 },
      { token: 3, from: 'bottom', ranges: [5] },
    ],
  },
  'salvaged-supplies-fuel-resistance-efforts': {
    tokens: [{ x: 14, y: 16 }, { x: 22, y: 20 }],
    rulers: [
      { token: 0, from: 'top', ranges: [5, 3] },
      { token: 0, from: 'left', ranges: [4, 3], at: 18 },
    ],
  },
  'scientific-samples-found-in-discovered-universe': {
    tokens: [{ x: 18, y: 10 }, { x: 6, y: 18 }, { x: 30, y: 18 }, { x: 18, y: 26 }],
    rulers: [
      { token: 2, from: 'top', ranges: [5, 4] },
      { token: 2, from: 'right', ranges: [3] },
      { token: 3, from: 'left', ranges: [5, 4] },
      { token: 3, from: 'bottom', ranges: [5] },
    ],
  },
  'sentinel-schematics-sabotaged': {
    tokens: [{ x: 14, y: 14 }, { x: 22, y: 14 }, { x: 14, y: 22 }, { x: 22, y: 22 }],
    rulers: [
      { token: 0, from: 'top', ranges: [4, 3] },
      { token: 0, from: 'left', ranges: [4, 3] },
    ],
  },
  'ship-security-breached-in-royal-rescue': {
    tokens: [{ x: 18, y: 16 }, { x: 6, y: 18 }, { x: 30, y: 18 }, { x: 18, y: 20 }],
    rulers: [
      { token: 0, from: 'top', ranges: [3, 5] },
      { token: 2, from: 'right', ranges: [3] },
      { token: 3, from: 'right', ranges: [4, 5] },
    ],
  },
  'strike-team-secures-shield-relay': {
    tokens: [{ x: 18, y: 10 }, { x: 6, y: 18 }, { x: 30, y: 18 }, { x: 18, y: 26 }],
    rulers: [
      { token: 2, from: 'top', ranges: [5, 4] },
      { token: 2, from: 'right', ranges: [3] },
      { token: 3, from: 'left', ranges: [5, 4] },
      { token: 3, from: 'bottom', ranges: [5] },
    ],
  },
  'surprise-assault-mutant-homes-destroyed': {
    tokens: [{ x: 14, y: 16 }, { x: 28, y: 16 }, { x: 8, y: 20 }, { x: 22, y: 20 }],
    rulers: [
      { token: 0, from: 'top', ranges: [3, 5] },
      { token: 0, from: 'left', ranges: [4, 3], at: 18 },
      { token: 1, from: 'top', ranges: [3, 5] },
      { token: 1, from: 'right', ranges: [4], at: 18 },
    ],
  },
  // Not the same turned half a turn: the bottom Shelter mirrors the top one across the centre line.
  'survivors-search-for-safe-shelter': {
    tokens: [{ x: 22, y: 14 }, { x: 14, y: 18 }, { x: 22, y: 22 }],
    rulers: [
      { token: 0, from: 'top', ranges: [2, 5] },
      { token: 1, from: 'left', ranges: [5, 2] },
      { token: 2, from: 'right', ranges: [4, 3] },
    ],
  },
  'terrigen-canisters-fuel-doomsday-device': {
    tokens: [{ x: 10, y: 14 }, { x: 26, y: 14 }, { x: 18, y: 18 }, { x: 10, y: 22 }, { x: 26, y: 22 }],
    rulers: [
      { token: 2, from: 'top', ranges: [4, 5] },
      { token: 2, from: 'left', ranges: [4, 5] },
      { token: 4, from: 'right', ranges: [5] },
      { token: 4, from: 'bottom', ranges: [2, 5] },
    ],
  },
  'unexpected-guests-crash-royal-wedding': {
    tokens: [{ x: 10, y: 14 }, { x: 26, y: 14 }, { x: 10, y: 22 }, { x: 26, y: 22 }],
    rulers: [
      { token: 3, from: 'right', ranges: [5] },
      { token: 3, from: 'bottom', ranges: [2, 5] },
    ],
  },
  'wedding-party-targeted-in-terrible-attack': {
    tokens: [{ x: 10, y: 18 }, { x: 26, y: 18 }],
    rulers: [{ token: 0, from: 'left', ranges: [2, 3] }],
  },
  // Each Grid is drawn with its Arc facing the centre of the battlefield.
  'x-men-infiltrate-secret-weapons-facility': {
    tokens: [
      { x: 18, y: 12, note: 'Arc facing the centre' },
      { x: 12, y: 18, note: 'Arc facing the centre' },
      { x: 24, y: 18, note: 'Arc facing the centre' },
      { x: 18, y: 24, note: 'Arc facing the centre' },
    ],
    rulers: [
      { token: 0, from: 'top', ranges: [4, 2] },
      { token: 1, from: 'left', ranges: [4, 2] },
      { token: 2, from: 'right', ranges: [2, 4] },
      { token: 3, from: 'bottom', ranges: [2, 4] },
    ],
  },
}

export default printed
