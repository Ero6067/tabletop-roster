import type { YesNo } from '../../../shared/types.ts'

// Which StarCraft units I own and have painted. I buy units in full boxes, so ownership is per
// unit, like the Crisis Protocol characters. Kept apart from the unit data (source/), so
// re-importing the official data never touches it. Tokens such as the Auto-Turret aren't listed:
// they come with the unit or Faction Card that brings them. Nor are variant cards like Raptor
// (Zergling): they use another unit's models, so they share that unit's status.

export interface ScCollectionEntry {
  index: string
  name: string
  owned: YesNo
  painted: YesNo
}

const collection: ScCollectionEntry[] = [
  // Terran
  { index: 'firebat', name: 'Firebat', owned: 'no', painted: 'no' },
  { index: 'goliath', name: 'Goliath', owned: 'no', painted: 'no' },
  { index: 'jim-raynor', name: 'Jim Raynor', owned: 'no', painted: 'no' },
  { index: 'marauder', name: 'Marauder', owned: 'no', painted: 'no' },
  { index: 'marine', name: 'Marine', owned: 'no', painted: 'no' },
  { index: 'medic', name: 'Medic', owned: 'no', painted: 'no' },
  { index: 'nova-assault-mode', name: 'Nova Assault Mode', owned: 'no', painted: 'no' },
  { index: 'nova-stealth-mode', name: 'Nova Stealth Mode', owned: 'no', painted: 'no' },
  { index: 'raven', name: 'Raven', owned: 'no', painted: 'no' },
  { index: 'siege-tank', name: 'Siege Tank', owned: 'no', painted: 'no' },
  // Zerg
  { index: 'bile-launcher', name: 'Bile Launcher', owned: 'no', painted: 'no' },
  { index: 'defiler', name: 'Defiler', owned: 'no', painted: 'no' },
  { index: 'hydralisk', name: 'Hydralisk', owned: 'no', painted: 'no' },
  { index: 'infested-goliath', name: 'Infested Goliath', owned: 'no', painted: 'no' },
  { index: 'infested-marine', name: 'Infested Marine', owned: 'no', painted: 'no' },
  { index: 'infested-siege-tank', name: 'Infested Siege Tank', owned: 'no', painted: 'no' },
  { index: 'infested-trooper', name: 'Infested Trooper', owned: 'no', painted: 'no' },
  { index: 'kerrigan', name: 'Kerrigan', owned: 'no', painted: 'no' },
  { index: 'queen', name: 'Queen', owned: 'no', painted: 'no' },
  { index: 'ravager', name: 'Ravager', owned: 'no', painted: 'no' },
  { index: 'roach', name: 'Roach', owned: 'no', painted: 'no' },
  { index: 'stukov', name: 'Stukov', owned: 'no', painted: 'no' },
  { index: 'zagara', name: 'Zagara', owned: 'no', painted: 'no' },
  { index: 'zergling', name: 'Zergling', owned: 'no', painted: 'no' },
  // Protoss
  { index: 'adept', name: 'Adept', owned: 'no', painted: 'no' },
  { index: 'alarak', name: 'Alarak', owned: 'no', painted: 'no' },
  { index: 'artanis', name: 'Artanis', owned: 'no', painted: 'no' },
  { index: 'high-templar', name: 'High Templar', owned: 'no', painted: 'no' },
  { index: 'immortal', name: 'Immortal', owned: 'no', painted: 'no' },
  { index: 'reaver', name: 'Reaver', owned: 'no', painted: 'no' },
  { index: 'sentry', name: 'Sentry', owned: 'no', painted: 'no' },
  { index: 'stalker', name: 'Stalker', owned: 'no', painted: 'no' },
  { index: 'tassadar', name: 'Tassadar', owned: 'no', painted: 'no' },
  { index: 'zealot', name: 'Zealot', owned: 'no', painted: 'no' },
  { index: 'zeratul', name: 'Zeratul', owned: 'no', painted: 'no' },
]

export default collection
