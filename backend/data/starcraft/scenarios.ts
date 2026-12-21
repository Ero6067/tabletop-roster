// StarCraft: The Miniatures Game Scenario Cards: the Mission and Deployment cards. They aren't in
// the Command Center data, so they're typed in from Archon's print-and-play card sheets
// (https://starcraft-tmg.com/downloads: each faction's "P2P Card Sheets", waves 1 to 4).
//
// Every card has a Standard Engagement side and a Skirmish Level side. On the sheets the Skirmish
// side of a Deployment Card is printed upside down so the card folds; it's entered here the right
// way up, so every map reads with its name at the top.
//
// The text is as printed, with two small fixes: "Gain 1 VPs" on Media Blitz reads "Gain 1 VP",
// and Fire in the Sky's "Sabotage Action:" is in capitals like the card's other headings.
//
// Map positions are in inches from the table's top-left corner. `npm run check` makes sure every
// zone and marker sits on the table, each Standard map has markers 1–5 and each Skirmish map has
// markers 1, 2 and 5.
import type { ScDeployment, ScMission, ScZone } from "../../../shared/starcraft.ts";

const winBy = (vp: number) =>
  `SPECIAL WINNING CONDITIONS: The game ends immediately if a Player leads by ${vp}+ VPs.`;
const KILLS = "Score VPs equal to Enemy Supply destroyed this Round.";
const ALL_ACTIVE = "All Mission Markers are Activated.";

export const missions: ScMission[] = [
  {
    index: "supply-drop",
    name: "Supply Drop",
    wave: 1,
    standard: {
      supply: 6,
      perRound: 2,
      gameLength: 5,
      parameters: [
        "All Mission Markers are Deactivated.",
        "START OF THE ROUND (1-4): Randomly determine one Deactivated Mission Marker (1-4) and flip it to its Activated side.",
        "START OF THE ROUND 5: Mission Marker 5 is automatically Activated.",
      ],
      scoring: [
        KILLS,
        "FROM THE START OF THE FIRST ROUND: For each activated Controlled Mission Marker, gain VPs equal to the Game Round number in which that Mission Marker was Activated and remove it.",
      ],
      additional: [winBy(12)],
    },
    skirmish: {
      supply: 4,
      perRound: 1,
      gameLength: 4,
      parameters: [
        "All Mission Markers are Deactivated.",
        "START OF THE ROUND (2-4): Randomly determine one Deactivated Mission Marker (1,2,5) and flip it to its Activated side.",
      ],
      scoring: [
        KILLS,
        "FROM THE START OF THE SECOND ROUND: For each activated Controlled Mission Marker, gain VPs equal to the Game Round number in which that Mission Marker was Activated and remove it.",
      ],
      additional: [winBy(8)],
    },
  },
  {
    index: "hold-position",
    name: "Hold Position",
    wave: 1,
    standard: {
      supply: 6,
      perRound: 2,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "FROM THE START OF THE SECOND ROUND:",
        "Gain 1 VP for each Controlled Mission Marker that is Neutral or associated with your colour.",
        "Gain 2 VPs for each Controlled Mission Marker associated with the Opponent colour.",
      ],
      additional: [winBy(10)],
    },
    skirmish: {
      supply: 3,
      perRound: 1,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "FROM THE START OF THE SECOND ROUND:",
        "Gain 1 VP for each Controlled Mission Marker that is Neutral or associated with your colour.",
        "Gain 2 VPs for each Controlled Mission Marker associated with the Opponent colour.",
      ],
      additional: [winBy(8)],
    },
  },
  {
    index: "frontlines",
    name: "Frontlines",
    wave: 1,
    standard: {
      supply: 6,
      perRound: 2,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "FROM THE START OF THE SECOND ROUND:",
        "Gain 1 VP for each Controlled Mission Marker.",
        "Gain an additional 2 VPs for a Marker if you gained Control of it from the Opponent this Round.",
      ],
      additional: [winBy(10)],
    },
    skirmish: {
      supply: 3,
      perRound: 1,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "FROM THE START OF THE SECOND ROUND:",
        "Gain 1 VP for each Controlled Mission Marker.",
        "Gain an additional 2 VPs for a Marker if you gained Control of it from the Opponent this Round.",
      ],
      additional: [winBy(8)],
    },
  },
  {
    index: "gather-the-resources",
    name: "Gather the Resources",
    wave: 1,
    standard: {
      supply: 6,
      perRound: 2,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "FROM THE START OF THE SECOND ROUND:",
        "Gain 2 VPs for each Controlled Mission Marker associated with the Opponent colour.",
      ],
      additional: [
        'ASSAULT PHASE: If an Unengaged Unit is Within 3" of a Controlled Neutral Mission Marker or associated with the Opponent, this unit may perform the Gather Action instead of a standard action.',
        "GATHER ACTION: Gain 1 VP.",
        winBy(10),
      ],
    },
    skirmish: {
      supply: 3,
      perRound: 1,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "FROM THE START OF THE SECOND ROUND:",
        "Gain 2 VPs for each Controlled Mission Marker associated with the Opponent colour.",
      ],
      additional: [
        'ASSAULT PHASE: If an Unengaged Unit is Within 3" of a Controlled Neutral Mission Marker or associated with the Opponent, this unit may perform the Gather Action instead of a standard action.',
        "GATHER ACTION: Gain 1 VP.",
        winBy(8),
      ],
    },
  },
  {
    index: "divide-and-conquer",
    name: "Divide and Conquer",
    wave: 1,
    standard: {
      supply: 8,
      perRound: 2,
      gameLength: 4,
      parameters: [
        ALL_ACTIVE,
        "Split the Battlefield in four quarters as shown on the Deployment Card.",
      ],
      scoring: [
        KILLS,
        "FROM THE START OF THE FIRST ROUND:",
        "Calculate Total Current Supply in each battlefield quarter.",
        "Gain 1 VP for each quarter where your Total Current Supply is higher than the Opponent's.",
        "Only Units Wholly Within a quarter contribute their Supply to this check.",
        "If a Unit controls a Mission Marker, that Unit is worth 1 extra Supply for controlling quarters.",
        "Gain 2 VP for Controlling Mission Marker 5.",
      ],
      additional: [winBy(10)],
    },
    skirmish: {
      supply: 4,
      perRound: 1,
      gameLength: 4,
      parameters: [
        ALL_ACTIVE,
        "Split the Battlefield in four quarters as shown on the Deployment Card.",
      ],
      scoring: [
        KILLS,
        "FROM THE START OF THE FIRST ROUND:",
        "Calculate Total Current Supply in each battlefield quarter.",
        "Gain 1 VP for each quarter where your Total Current Supply is higher than the Opponent's.",
        "Only Units Wholly Within a quarter contribute their Supply to this check.",
        "If a Unit controls a Mission Marker, that Unit is worth 1 extra Supply for controlling quarters.",
        "Gain 2 VP for Controlling Mission Marker 5.",
      ],
      additional: [winBy(8)],
    },
  },
  {
    index: "artefact-hunt",
    name: "Artefact Hunt",
    wave: 2,
    standard: {
      supply: 6,
      perRound: 2,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "END OF ROUND 5: Gain 4 VP for each Friendly Unit that CLAIM Mission Marker and it is Wholly Within Friendly Zone of Influence.",
        "Gain 2 VP for each Mission Marker associated with your colour that is not currently CLAIM by an Enemy Unit.",
      ],
      additional: artefactRules(),
    },
    skirmish: {
      supply: 3,
      perRound: 1,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: [
        KILLS,
        "END OF ROUND 5: Gain 3 VP for each Friendly Unit that CLAIM Mission Marker and it is Wholly Within Friendly Zone of Influence.",
        "Gain 1 VP for each Mission Marker associated with your colour that is not currently CLAIM by an Enemy Unit.",
      ],
      additional: artefactRules(),
    },
  },
  {
    index: "fire-in-the-sky",
    name: "Fire in the Sky",
    wave: 3,
    standard: {
      supply: 5,
      perRound: 3,
      gameLength: 5,
      parameters: sabotageSetup(),
      scoring: sabotageScoring(),
      additional: [...sabotageAction(), winBy(10)],
    },
    skirmish: {
      supply: 3,
      perRound: 2,
      gameLength: 5,
      parameters: sabotageSetup(),
      scoring: sabotageScoring(),
      additional: [...sabotageAction(), winBy(8)],
    },
  },
  {
    index: "media-blitz",
    name: "Media Blitz",
    wave: 4,
    standard: {
      supply: 6,
      perRound: 2,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: mediaBlitzScoring(),
      additional: [winBy(10)],
    },
    skirmish: {
      supply: 3,
      perRound: 1,
      gameLength: 5,
      parameters: [ALL_ACTIVE],
      scoring: mediaBlitzScoring(),
      additional: [winBy(8)],
    },
  },
];

// Text both sides of a card share. These are functions so each side gets its own copy.
function artefactRules(): string[] {
  return [
    'SCORING PHASE: From the Start of the Second Round, if a Unit is Within 3" of a Controlled Mission Marker that is Neutral or associated with the Opponent colour, that Unit may CLAIM it.',
    "CLAIM: Place the Mission Marker on the Unit Card. A Unit carrying a Mission Marker must DROP it if:",
    "• It has its Current Supply Value reduced.",
    "• Before it resolves a PLACE effect.",
    "• It is Engaged with Enemies having a greater combined Current Supply Value.",
    "• It is Destroyed, removed from the battlefield, or returned to Reserves.",
    'When a Unit DROP a Mission Marker, the Opponent places the Mission Marker Within 2" of the Unit or its last model removed.',
    "Unit may CLAIM only one Mission Marker at a time.",
  ];
}
function sabotageSetup(): string[] {
  return [
    ALL_ACTIVE,
    "During battlefield setup, place a D6 next to each Mission Marker to track its Sabotage Level. Set the starting Sabotage Level of each Mission Marker to 1.",
  ];
}
function sabotageScoring(): string[] {
  return [
    KILLS,
    "FROM THE START OF THE SECOND ROUND: Gain VP for each Controlled Mission Marker that is Neutral or associated with the Opponent colour. The VP gained is equal to the Sabotage Level on the marker.",
    "• Sabotage Level 3 = 3 VP",
    "• Sabotage Level 2 = 2 VP",
    "• Sabotage Level 1 = 1 VP",
  ];
}
function sabotageAction(): string[] {
  return [
    'ASSAULT PHASE: If an Unengaged Unit is Within 3" of a Controlled Mission Marker, this unit may perform Sabotage Action instead of a standard action.',
    "SABOTAGE ACTION: Decrease or Increase that Mission Marker's Sabotage Level by 1 (to a minimum of 1 or maximum of 3).",
  ];
}
function mediaBlitzScoring(): string[] {
  return [
    KILLS,
    "END OF ROUND 2 & 3:",
    "• Gain 1 VP for each Controlled Mission Marker that is associated with your colour.",
    "• Gain 2 VPs for each Controlled Mission Marker that is associated with Opponent colour.",
    "• Gain 3 VPs for each Controlled Mission Marker that is Neutral.",
    "END OF ROUND 4 & 5:",
    "• Gain 1 VP for each Controlled Mission Marker that is associated with Opponent colour.",
    "• Gain 2 VPs for each Controlled Mission Marker that is Neutral.",
  ];
}

// Shorthands for the maps: a red or blue rectangle.
const red = (x: number, y: number, w: number, h: number): ScZone => ({ team: "red", x, y, w, h });
const blue = (x: number, y: number, w: number, h: number): ScZone => ({ team: "blue", x, y, w, h });

/** A Standard Engagement map: 54×36″ with markers 1–5. */
const standard = (
  d: Omit<ScDeployment, "level" | "width" | "height">,
): ScDeployment => ({ ...d, level: "standard", width: 54, height: 36 });
/** A Skirmish Level map: 36×36″ with markers 1, 2 and 5. */
const skirmish = (
  d: Omit<ScDeployment, "level" | "width" | "height">,
): ScDeployment => ({ ...d, level: "skirmish", width: 36, height: 36 });

export const deployments: ScDeployment[] = [
  // ---- Wave 1: the four cards in every faction's original card sheet ----
  standard({
    index: "gauntlet",
    name: "Gauntlet",
    wave: 1,
    otherSide: "abandoned-camp",
    zones: [red(0, 0, 54, 6), blue(0, 30, 54, 6)],
    markers: [
      { n: 1, x: 12, y: 12 },
      { n: 3, x: 36, y: 12 },
      { n: 4, x: 18, y: 24 },
      { n: 2, x: 42, y: 24 },
      { n: 5, x: 27, y: 18 },
    ],
  }),
  skirmish({
    index: "abandoned-camp",
    name: "Abandoned Camp",
    wave: 1,
    otherSide: "gauntlet",
    zones: [blue(0, 0, 36, 6), red(0, 30, 36, 6)],
    markers: [
      { n: 1, x: 6, y: 18 },
      { n: 2, x: 30, y: 18 },
      { n: 5, x: 18, y: 18 },
    ],
  }),
  standard({
    index: "acropolis",
    name: "Acropolis",
    wave: 1,
    otherSide: "dirt-side",
    zones: [red(0, 0, 18, 6), blue(36, 0, 18, 6), blue(0, 30, 18, 6), red(36, 30, 18, 6)],
    markers: [
      { n: 1, x: 12, y: 12 },
      { n: 2, x: 42, y: 12 },
      { n: 4, x: 12, y: 24 },
      { n: 3, x: 42, y: 24 },
      { n: 5, x: 27, y: 18 },
    ],
  }),
  skirmish({
    index: "dirt-side",
    name: "Dirt Side",
    wave: 1,
    otherSide: "acropolis",
    zones: [red(0, 0, 12, 6), red(0, 0, 6, 12), blue(24, 30, 12, 6), blue(30, 24, 6, 12)],
    markers: [
      { n: 1, x: 6, y: 18 },
      { n: 2, x: 30, y: 18 },
      { n: 5, x: 18, y: 18 },
    ],
  }),
  standard({
    index: "proving-grounds",
    name: "Proving Grounds",
    wave: 1,
    otherSide: "frontier",
    zones: [red(0, 0, 6, 36), red(48, 0, 6, 36), blue(18, 0, 18, 6)],
    markers: [
      { n: 1, x: 12, y: 12 },
      { n: 5, x: 27, y: 12 },
      { n: 3, x: 42, y: 12 },
      { n: 4, x: 18, y: 24 },
      { n: 2, x: 36, y: 24 },
    ],
  }),
  skirmish({
    index: "frontier",
    name: "Frontier",
    wave: 1,
    otherSide: "proving-grounds",
    zones: [red(12, 0, 12, 6), red(12, 30, 12, 6), blue(0, 12, 6, 12), blue(30, 12, 6, 12)],
    markers: [
      { n: 1, x: 6, y: 30 },
      { n: 2, x: 30, y: 6 },
      { n: 5, x: 18, y: 18 },
    ],
  }),
  standard({
    index: "breach",
    name: "Breach",
    wave: 1,
    otherSide: "char-plains",
    zones: [blue(0, 0, 6, 36), red(48, 0, 6, 36)],
    markers: [
      { n: 1, x: 18, y: 6 },
      { n: 2, x: 36, y: 6 },
      { n: 4, x: 18, y: 30 },
      { n: 3, x: 36, y: 30 },
      { n: 5, x: 27, y: 18 },
    ],
  }),
  skirmish({
    index: "char-plains",
    name: "Char Plains",
    wave: 1,
    otherSide: "breach",
    zones: [blue(18, 0, 18, 6), red(18, 30, 18, 6)],
    markers: [
      { n: 1, x: 6, y: 30 },
      { n: 2, x: 6, y: 6 },
      { n: 5, x: 24, y: 18 },
    ],
  }),
  // ---- Wave 2: the Protoss sheet ----
  standard({
    index: "meeting-engagement",
    name: "Meeting Engagement",
    wave: 2,
    otherSide: "green-valleys",
    zones: [blue(18, 0, 18, 6), red(18, 30, 18, 6), blue(0, 12, 6, 12), red(48, 12, 6, 12)],
    markers: [
      { n: 1, x: 12, y: 12 },
      { n: 3, x: 42, y: 12 },
      { n: 4, x: 12, y: 24 },
      { n: 2, x: 42, y: 24 },
      { n: 5, x: 27, y: 18 },
    ],
  }),
  skirmish({
    index: "green-valleys",
    name: "Green Valleys",
    wave: 2,
    otherSide: "meeting-engagement",
    zones: [red(0, 0, 6, 6), blue(0, 12, 6, 12), red(30, 12, 6, 12), blue(30, 30, 6, 6)],
    markers: [
      { n: 1, x: 12, y: 30 },
      { n: 2, x: 24, y: 6 },
      { n: 5, x: 18, y: 18 },
    ],
  }),
  // ---- Wave 3: every faction's sheet ----
  standard({
    index: "one-bridge-too-close",
    name: "One Bridge Too Close",
    wave: 3,
    otherSide: "power-lines",
    zones: [blue(0, 0, 27, 6), blue(0, 0, 6, 36), red(27, 0, 27, 6), red(48, 0, 6, 36)],
    markers: [
      { n: 2, x: 18, y: 15 },
      { n: 1, x: 36, y: 15 },
      { n: 4, x: 12, y: 30 },
      { n: 5, x: 27, y: 30 },
      { n: 3, x: 42, y: 30 },
    ],
  }),
  skirmish({
    index: "power-lines",
    name: "Power Lines",
    wave: 3,
    otherSide: "one-bridge-too-close",
    zones: [blue(0, 0, 18, 6), blue(0, 0, 6, 36), red(18, 0, 18, 6), red(30, 0, 6, 36)],
    markers: [
      { n: 2, x: 12, y: 15 },
      { n: 1, x: 24, y: 15 },
      { n: 5, x: 18, y: 30 },
    ],
  }),
  // ---- Wave 4: the Protoss and Zerg sheets ----
  standard({
    index: "the-long-march-for-aiur",
    name: "The Long March for Aiur",
    wave: 4,
    credit: "Dark Swarm",
    otherSide: "blood-bath",
    zones: [red(0, 0, 18, 6), red(0, 0, 6, 9), blue(0, 30, 18, 6), blue(0, 27, 6, 9)],
    markers: [
      { n: 1, x: 24, y: 6 },
      { n: 3, x: 42, y: 12 },
      { n: 5, x: 12, y: 18 },
      { n: 4, x: 42, y: 24 },
      { n: 2, x: 24, y: 30 },
    ],
  }),
  skirmish({
    index: "blood-bath",
    name: "Blood Bath",
    wave: 4,
    otherSide: "the-long-march-for-aiur",
    zones: [
      red(0, 0, 12, 6),
      red(0, 0, 6, 12),
      blue(24, 0, 12, 6),
      blue(30, 0, 6, 12),
      blue(0, 30, 12, 6),
      blue(0, 24, 6, 12),
      red(24, 30, 12, 6),
      red(30, 24, 6, 12),
    ],
    markers: [
      { n: 1, x: 6, y: 18 },
      { n: 5, x: 18, y: 18 },
      { n: 2, x: 30, y: 18 },
    ],
  }),
];
