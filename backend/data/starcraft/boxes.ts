import type { ScBox } from '../../../shared/starcraft.ts'

// What comes in each StarCraft box: the unit models, by unit id. Read from the CONTENTS list on each
// product page of Archon Studio's shop (https://starcraft-tmg.com/shop/products), December 2026.
// Only models that have a unit card are counted; bases, templates and tokens are left out.
//
// The two Founders Edition starter sets are no longer sold. Their contents come from Archon's
// assembly manuals for them (StarCraft-2P-Starter-Set-FE_EN.pdf and
// StarCraft-Protoss-Starter-Set-FE_EN.pdf on https://starcraft-tmg.com/downloads).
//
// The Purification two-player starter set (Zerg against Protoss, a one-time run released in
// December 2026) isn't in the shop yet. Its contents come from Frontline Gaming's write-up, which
// matches ICv2's count of 20 miniatures and 57 cards. Its Goliath is taken to be the Infested Goliath,
// since the set has no Terran side.
//
// Not in the shop yet, so in no box: the Wave 4 units Infested Trooper and Infested Siege Tank, and
// the current Terran-Zerg two-player starter set.
// How many of each box I own is in collection.ts.

export type BoxContents = Omit<ScBox, 'owned' | 'painted' | 'preordered' | 'built'>

const boxes: BoxContents[] = [
  // Founders Edition
  { index: 'two-player-starter-set-founders-edition', name: 'Two-Player Starter Set (Founders Edition)', faction: 'Mixed', kind: 'starter', contents: [{ unit: 'marine', models: 12 }, { unit: 'marauder', models: 2 }, { unit: 'medic', models: 3 }, { unit: 'jim-raynor', models: 1 }, { unit: 'point-defense-drone', models: 1 }, { unit: 'zergling', models: 24 }, { unit: 'roach', models: 3 }, { unit: 'roachling', models: 3 }, { unit: 'queen', models: 1 }, { unit: 'kerrigan', models: 1 }, { unit: 'omega-worm', models: 1 }], factionNotes: { Zerg: 'Each Zergling builds as a Raptor or a Swarmling, and each Roach as a Roach or a Corpser.', Terran: 'Marines have rifle, pistol, grenade launcher and grenade options; Jim Raynor a rifle or a sniper rifle.' } },
  { index: 'protoss-starter-set-founders-edition', name: 'Protoss Starter Set (Founders Edition)', faction: 'Protoss', kind: 'starter', contents: [{ unit: 'zealot', models: 6 }, { unit: 'adept', models: 4 }, { unit: 'sentry', models: 2 }, { unit: 'artanis', models: 1 }, { unit: 'pylon', models: 1 }], note: 'Also has an Adept Shade and two Force Fields.' },
  // Two-player starter sets
  { index: 'purification-two-player-starter-set', name: 'Purification Two-Player Starter Set', faction: 'Mixed', kind: 'starter', contents: [{ unit: 'alarak', models: 1 }, { unit: 'taldarim-pylon', models: 1 }, { unit: 'reaver', models: 1 }, { unit: 'zealot', models: 3 }, { unit: 'high-templar', models: 4 }, { unit: 'stukov', models: 1 }, { unit: 'infested-marine', models: 6 }, { unit: 'infested-missile-turret', models: 1 }, { unit: 'infested-goliath', models: 1 }, { unit: 'defiler', models: 1 }], note: 'Contents from retailer and news listings: Archon\'s shop doesn\'t list this set yet.' },
  // Terran
  { index: 'terran-starter-set', name: 'Terran Starter Set', faction: 'Terran', kind: 'starter', contents: [{ unit: 'marine', models: 9 }, { unit: 'marauder', models: 4 }, { unit: 'medic', models: 3 }, { unit: 'goliath', models: 1 }] },
  { index: 'jim-raynor-point-defense-drone', name: 'Jim Raynor & Point Defense Drone', faction: 'Terran', kind: 'hero', contents: [{ unit: 'jim-raynor', models: 1 }, { unit: 'point-defense-drone', models: 1 }] },
  { index: 'nova-terra', name: 'Nova Terra', faction: 'Terran', kind: 'hero', contents: [{ unit: 'nova-stealth-mode', models: 1 }, { unit: 'nova-assault-mode', models: 1 }, { unit: 'sabotage-drone', models: 1 }, { unit: 'holo-decoy', models: 1 }], note: 'One Nova miniature, used for both her Stealth Mode and Assault Mode cards.' },
  { index: 'marine', name: 'Marine', faction: 'Terran', kind: 'unit', contents: [{ unit: 'marine', models: 9 }] },
  { index: 'marauder', name: 'Marauder', faction: 'Terran', kind: 'unit', contents: [{ unit: 'marauder', models: 4 }] },
  { index: 'medic', name: 'Medic', faction: 'Terran', kind: 'unit', contents: [{ unit: 'medic', models: 3 }] },
  { index: 'firebat', name: 'Firebat', faction: 'Terran', kind: 'unit', contents: [{ unit: 'firebat', models: 6 }] },
  { index: 'goliath', name: 'Goliath', faction: 'Terran', kind: 'unit', contents: [{ unit: 'goliath', models: 1 }] },
  { index: 'siege-tank', name: 'Siege Tank', faction: 'Terran', kind: 'unit', contents: [{ unit: 'siege-tank', models: 1 }] },
  { index: 'raven', name: 'Raven', faction: 'Terran', kind: 'unit', contents: [{ unit: 'raven', models: 1 }, { unit: 'auto-turret', models: 1 }] },
  // Zerg
  { index: 'zerg-starter-set', name: 'Zerg Starter Set', faction: 'Zerg', kind: 'starter', contents: [{ unit: 'zergling', models: 18 }, { unit: 'hydralisk', models: 4 }, { unit: 'roach', models: 3 }, { unit: 'queen', models: 1 }] },
  { index: 'kerrigan-omega-worm', name: 'Kerrigan & Omega Worm', faction: 'Zerg', kind: 'hero', contents: [{ unit: 'kerrigan', models: 1 }, { unit: 'omega-worm', models: 1 }] },
  { index: 'zagara', name: 'Zagara', faction: 'Zerg', kind: 'hero', contents: [{ unit: 'zagara', models: 1 }, { unit: 'bile-launcher', models: 1 }] },
  { index: 'zergling', name: 'Zergling', faction: 'Zerg', kind: 'unit', contents: [{ unit: 'zergling', models: 18 }], note: 'Comes with Raptor and Swarmling unit cards.' },
  { index: 'roach', name: 'Roach', faction: 'Zerg', kind: 'unit', contents: [{ unit: 'roach', models: 3 }, { unit: 'roachling', models: 3 }], note: 'Each Roach builds as a Roach, a Vile or a Corpser.' },
  { index: 'hydralisk', name: 'Hydralisk', faction: 'Zerg', kind: 'unit', contents: [{ unit: 'hydralisk', models: 4 }] },
  { index: 'ravager', name: 'Ravager', faction: 'Zerg', kind: 'unit', contents: [{ unit: 'ravager', models: 2 }] },
  { index: 'queen', name: 'Queen', faction: 'Zerg', kind: 'unit', contents: [{ unit: 'queen', models: 1 }] },
  { index: 'defiler', name: 'Defiler', faction: 'Zerg', kind: 'unit', contents: [{ unit: 'defiler', models: 1 }] },
  // Protoss
  { index: 'protoss-starter-set', name: 'Protoss Starter Set', faction: 'Protoss', kind: 'starter', contents: [{ unit: 'zealot', models: 6 }, { unit: 'adept', models: 4 }, { unit: 'sentry', models: 2 }, { unit: 'stalker', models: 2 }] },
  { index: 'artanis-pylon', name: 'Artanis & Pylon', faction: 'Protoss', kind: 'hero', contents: [{ unit: 'artanis', models: 1 }, { unit: 'pylon', models: 1 }] },
  { index: 'tassadar', name: 'Tassadar', faction: 'Protoss', kind: 'hero', contents: [{ unit: 'tassadar', models: 1 }] },
  { index: 'zeratul', name: 'Zeratul', faction: 'Protoss', kind: 'hero', contents: [{ unit: 'zeratul', models: 1 }], note: 'Comes with two Zeratul miniatures: a standard one and a clear one.' },
  { index: 'zealot', name: 'Zealot', faction: 'Protoss', kind: 'unit', contents: [{ unit: 'zealot', models: 3 }] },
  { index: 'adept', name: 'Adept', faction: 'Protoss', kind: 'unit', contents: [{ unit: 'adept', models: 4 }], note: 'Also has an Adept Shade miniature.' },
  { index: 'sentry', name: 'Sentry', faction: 'Protoss', kind: 'unit', contents: [{ unit: 'sentry', models: 2 }], note: 'Also has two Force Field miniatures.' },
  { index: 'stalker', name: 'Stalker', faction: 'Protoss', kind: 'unit', contents: [{ unit: 'stalker', models: 2 }] },
  { index: 'high-templar', name: 'High Templar', faction: 'Protoss', kind: 'unit', contents: [{ unit: 'high-templar', models: 4 }] },
  { index: 'immortal', name: 'Immortal', faction: 'Protoss', kind: 'unit', contents: [{ unit: 'immortal', models: 1 }] },
]

export default boxes
