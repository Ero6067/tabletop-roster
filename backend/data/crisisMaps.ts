import type { CrisisMap } from '../../shared/crisisMap.ts'

// The lettered map cards the older Crisis Cards use ("as shown on Map E"). Maps D to L are
// measured from AMG's Crisis Cards 2022 print-and-play PDF (page 4). Maps A, B and C came with the
// original Core Set and aren't in any AMG document; they're measured from the map card images in
// the Cerebro fan builder (cerebromcp.com): a scan of the Core Set's Map A, and B and C as reprinted.
//
// Each token's place comes from the orange range rulers printed on the map card: Range N is 2N″,
// so a ruler of Range 5 + 4 from the top edge puts its token 18″ down. Tokens the card doesn't
// measure are placed by the map's symmetry: every map looks the same turned half a turn, so an
// unmeasured token sits opposite a measured one through the centre. On Map G two tokens have no
// measured partner either; the picture shows them squared up with the other two.
//
// Map C is the one map that isn't the same turned half a turn: Range 4 from the left edge but
// Range 3 from the right, as printed. On the Map A scan the Range 2 pieces are drawn a little long,
// so its tokens follow the ruler numbers, not the picture.
//
// Cards that print their own map ("as shown on the map below") aren't here either.

const maps: CrisisMap[] = [
  {
    letter: 'A',
    tokens: [{ x: 6, y: 14 }, { x: 8, y: 16 }, { x: 28, y: 20 }, { x: 30, y: 22 }],
    rulers: [
      { token: 0, from: 'top', ranges: [2, 5] },
      { token: 0, from: 'left', ranges: [3] },
      { token: 1, from: 'top', ranges: [3, 5] },
      { token: 1, from: 'left', ranges: [4] },
      { token: 2, from: 'right', ranges: [4] },
      { token: 2, from: 'bottom', ranges: [3, 5] },
      { token: 3, from: 'right', ranges: [3] },
      { token: 3, from: 'bottom', ranges: [2, 5] },
    ],
  },
  {
    letter: 'B',
    tokens: [{ x: 8, y: 14 }, { x: 28, y: 14 }, { x: 8, y: 22 }, { x: 28, y: 22 }],
    rulers: [
      { token: 1, from: 'top', ranges: [2, 5] },
      { token: 1, from: 'right', ranges: [4] },
    ],
  },
  {
    letter: 'C',
    tokens: [{ x: 8, y: 18 }, { x: 18, y: 18 }, { x: 30, y: 18 }],
    rulers: [
      { token: 0, from: 'left', ranges: [4] },
      { token: 1, from: 'left', ranges: [4, 5] },
      { token: 2, from: 'top', ranges: [5, 4] },
      { token: 2, from: 'right', ranges: [3] },
    ],
  },
  {
    letter: 'D',
    tokens: [{ x: 18, y: 10 }, { x: 6, y: 18 }, { x: 30, y: 18 }, { x: 18, y: 26 }],
    rulers: [
      { token: 2, from: 'top', ranges: [5, 4] },
      { token: 2, from: 'right', ranges: [3] },
      { token: 3, from: 'left', ranges: [5, 4] },
      { token: 3, from: 'bottom', ranges: [5] },
    ],
  },
  {
    letter: 'E',
    tokens: [{ x: 18, y: 10 }, { x: 18, y: 18 }, { x: 18, y: 26 }],
    rulers: [
      { token: 0, from: 'top', ranges: [5] },
      { token: 1, from: 'top', ranges: [5, 4] },
      { token: 1, from: 'left', ranges: [5, 4] },
      { token: 2, from: 'bottom', ranges: [5] },
    ],
  },
  {
    letter: 'F',
    tokens: [{ x: 10, y: 14 }, { x: 26, y: 14 }, { x: 18, y: 18 }, { x: 10, y: 22 }, { x: 26, y: 22 }],
    rulers: [
      { token: 2, from: 'top', ranges: [4, 5] },
      { token: 2, from: 'left', ranges: [4, 5] },
      { token: 4, from: 'right', ranges: [5] },
      { token: 4, from: 'bottom', ranges: [2, 5] },
    ],
  },
  {
    letter: 'G',
    tokens: [{ x: 14, y: 14 }, { x: 22, y: 14 }, { x: 14, y: 22 }, { x: 22, y: 22 }],
    rulers: [
      { token: 1, from: 'top', ranges: [4, 3] },
      { token: 1, from: 'right', ranges: [2, 5] },
    ],
  },
  {
    letter: 'H',
    tokens: [{ x: 14, y: 18 }, { x: 22, y: 18 }],
    rulers: [
      { token: 1, from: 'top', ranges: [4, 5] },
      { token: 1, from: 'right', ranges: [2, 5] },
    ],
  },
  {
    letter: 'I',
    tokens: [{ x: 10, y: 16 }, { x: 18, y: 18 }, { x: 26, y: 20 }],
    rulers: [
      { token: 0, from: 'top', ranges: [3, 5] },
      { token: 0, from: 'left', ranges: [5] },
      { token: 1, from: 'top', ranges: [4, 5] },
      { token: 1, from: 'right', ranges: [5, 4] },
    ],
  },
  {
    letter: 'J',
    tokens: [{ x: 18, y: 16 }, { x: 6, y: 18 }, { x: 30, y: 18 }, { x: 18, y: 20 }],
    rulers: [
      { token: 0, from: 'top', ranges: [3, 5] },
      { token: 2, from: 'right', ranges: [3] },
      { token: 3, from: 'right', ranges: [4, 5] },
    ],
  },
  {
    letter: 'K',
    tokens: [{ x: 8, y: 18 }, { x: 16, y: 18 }, { x: 20, y: 18 }, { x: 28, y: 18 }],
    rulers: [
      { token: 1, from: 'left', ranges: [5, 3] },
      { token: 1, from: 'bottom', ranges: [4, 5] },
      { token: 3, from: 'right', ranges: [4] },
    ],
  },
  {
    letter: 'L',
    tokens: [
      { x: 14, y: 16 }, { x: 18, y: 16 }, { x: 22, y: 16 },
      { x: 14, y: 20 }, { x: 18, y: 20 }, { x: 22, y: 20 },
    ],
    rulers: [
      { token: 0, from: 'left', ranges: [2, 5] },
      { token: 1, from: 'right', ranges: [4, 5] },
      { token: 3, from: 'bottom', ranges: [3, 5] },
    ],
  },
]

export default maps
