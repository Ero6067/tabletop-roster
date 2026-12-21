// How many of each StarCraft box I own, and how many of those are fully painted. I buy units in
// full boxes, so the app works out the models (and how many squads they make) from what's in each
// box (boxes.ts). A box on preorder goes in `preordered` until it arrives, then moves to `owned`.
//
// A variant card like Raptor (Zergling) uses its base unit's models. `built` says how many models,
// across every copy of the box, I built as each variant, by the variant's id: for example
// built: { 'raptor-zergling': 12, 'swarmling-zergling': 12 }. The rest count as the unit itself.
// Kept apart from the official unit data (source/), so re-importing it never touches this.

export interface ScCollectionEntry {
  box: string
  name: string
  /** Boxes owned. */
  owned: number
  /** Of those, boxes fully painted. */
  painted: number
  /** Boxes preordered and not here yet. They show a Preorder tag but don't count as owned. */
  preordered?: number
  /** Models built as a variant card, by the variant's id. */
  built?: Record<string, number>
}

const collection: ScCollectionEntry[] = [
  // Founders Edition
  { box: 'two-player-starter-set-founders-edition', name: 'Two-Player Starter Set (Founders Edition)', owned: 1, painted: 0, built: { 'raptor-zergling': 6, 'swarmling-zergling': 6, 'corpser-roach': 1 } },
  { box: 'protoss-starter-set-founders-edition', name: 'Protoss Starter Set (Founders Edition)', owned: 0, painted: 0 },
  // Two-player starter sets
  { box: 'purification-two-player-starter-set', name: 'Purification Two-Player Starter Set', owned: 0, painted: 0, preordered: 1 },
  // Terran
  { box: 'terran-starter-set', name: 'Terran Starter Set', owned: 0, painted: 0 },
  { box: 'jim-raynor-point-defense-drone', name: 'Jim Raynor & Point Defense Drone', owned: 0, painted: 0 },
  { box: 'nova-terra', name: 'Nova Terra', owned: 0, painted: 0 },
  { box: 'marine', name: 'Marine', owned: 0, painted: 0 },
  { box: 'marauder', name: 'Marauder', owned: 0, painted: 0 },
  { box: 'medic', name: 'Medic', owned: 0, painted: 0 },
  { box: 'firebat', name: 'Firebat', owned: 0, painted: 0 },
  { box: 'goliath', name: 'Goliath', owned: 1, painted: 0 },
  { box: 'siege-tank', name: 'Siege Tank', owned: 1, painted: 0 },
  { box: 'raven', name: 'Raven', owned: 0, painted: 0 },
  // Zerg
  { box: 'zerg-starter-set', name: 'Zerg Starter Set', owned: 0, painted: 0 },
  { box: 'kerrigan-omega-worm', name: 'Kerrigan & Omega Worm', owned: 0, painted: 0 },
  { box: 'zagara', name: 'Zagara', owned: 0, painted: 0 },
  { box: 'zergling', name: 'Zergling', owned: 0, painted: 0 },
  { box: 'roach', name: 'Roach', owned: 0, painted: 0 },
  { box: 'hydralisk', name: 'Hydralisk', owned: 1, painted: 0 },
  { box: 'ravager', name: 'Ravager', owned: 1, painted: 0 },
  { box: 'queen', name: 'Queen', owned: 0, painted: 0 },
  { box: 'defiler', name: 'Defiler', owned: 0, painted: 0 },
  // Protoss
  { box: 'protoss-starter-set', name: 'Protoss Starter Set', owned: 0, painted: 0 },
  { box: 'artanis-pylon', name: 'Artanis & Pylon', owned: 0, painted: 0 },
  { box: 'tassadar', name: 'Tassadar', owned: 0, painted: 0 },
  { box: 'zeratul', name: 'Zeratul', owned: 1, painted: 0 },
  { box: 'zealot', name: 'Zealot', owned: 0, painted: 0 },
  { box: 'adept', name: 'Adept', owned: 0, painted: 0 },
  { box: 'sentry', name: 'Sentry', owned: 0, painted: 0 },
  { box: 'stalker', name: 'Stalker', owned: 1, painted: 0 },
  { box: 'high-templar', name: 'High Templar', owned: 0, painted: 0 },
  { box: 'immortal', name: 'Immortal', owned: 1, painted: 0 },
]

export default collection
