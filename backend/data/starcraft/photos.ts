import type { ScPhoto } from '../../../shared/starcraft.ts'

// A photo for each unit, linked from Archon's own site (https://starcraft-tmg.com), not copied into
// the repo, as the Crisis Protocol photos are.
//
// Most are the shop's shot of the painted miniatures on a white background, picked by hand from
// the product's gallery. A token or second miniature that comes with a hero, like the Pylon with
// Artanis, uses that box's photo, which shows both.
//
// The Purification Two-Player Starter Set isn't in the shop yet, so its units' photos are the
// battlefield scenes from Archon's preview articles, at the only size the site offers (1920 × 1080,
// about 190 to 460 KB). Where a scene has other miniatures in it, `focus` frames this unit.
//
// A variant card, like Raptor (Zergling), uses its base unit's photo (see index.ts). The Infested
// Missile Turret isn't in any of Archon's photos, and units with no box yet have none: they keep
// the faction-coloured placeholder.

/** A product photo in Archon's shop, by gallery folder and file name, at the 736px square size
 * the shop's own gallery shows (the full-size files are 2048px and around 450 KB each). */
const archon = (folder: string, file: string) =>
  `https://starcraft-tmg.com/files/thumbs/products/${encodeURIComponent(folder)}/${encodeURIComponent(file)}/736_736_crop.webp`

const w1 = (name: string, file: string) => archon(`StarCraft® ${name}`, file)

/** A full-size scene from one of Archon's news articles, by article slug and file name. */
const news = (article: string, file: string, focus?: ScPhoto['focus']): ScPhoto => ({
  src: `https://starcraft-tmg.com/files/scaled-thumbs/news/${article}/${encodeURIComponent(file)}/1920_1080.webp`,
  scene: true,
  ...(focus && { focus }),
})
const purification = 'double-the-action-with-the-new-starcraft-tabletop-miniatures-game-2-player-starter-set'
const wave4 = 'starcraft-tabletop-miniatures-game-wave-4-pre-orders-now-open'

const shop: Record<string, string> = {
  // Terran
  marine: w1('Marine', 'Marine - 8.jpg'),
  marauder: w1('Marauder', 'Marauder - 8.jpg'),
  medic: w1('Medic', 'Medic - 8.jpg'),
  goliath: w1('Goliath', 'Goliath - 8.jpg'),
  'jim-raynor': archon('StarCraft®  Jim Raynor & Point Defense Drone', 'Terran Jim Raynor - 8.jpg'),
  'point-defense-drone': archon('StarCraft®  Jim Raynor & Point Defense Drone', 'Terran Jim Raynor - 8.jpg'),
  firebat: archon('FIREBAT TERRAN EXPANSION SET', 'Firebat 4.jpg'),
  'siege-tank': archon('W2 Siege tank', 'Siege Tank - 8.jpg'),
  raven: archon('StarCraft (R) Raven', 'Raven - 6.png'),
  'auto-turret': archon('StarCraft (R) Raven', 'Raven - 6.png'),
  'nova-stealth-mode': archon('StarCraft (R) Nova Terra', 'Nova Terra-5.jpg'),
  'nova-assault-mode': archon('StarCraft (R) Nova Terra', 'Nova Terra-5.jpg'),
  'sabotage-drone': archon('StarCraft (R) Nova Terra', 'Nova Terra-5.jpg'),
  'holo-decoy': archon('StarCraft (R) Nova Terra', 'Nova Terra-5.jpg'),
  // Zerg
  zergling: w1('Zergling', 'Zergling - 8.jpg'),
  roach: w1('Roach', 'Roach - 8.jpg'),
  roachling: w1('Roach', 'Roach - 8.jpg'),
  hydralisk: w1('Hydralisk', 'Hydralisk - 7.jpg'),
  queen: w1('Queen', 'Queen - 7.jpg'),
  kerrigan: w1('Kerrigan & Omega Worm', 'Kerrigan - 7.jpg'),
  'omega-worm': w1('Kerrigan & Omega Worm', 'Kerrigan - 7.jpg'),
  ravager: archon('W2 Ravager', 'Ravager - 7.jpg'),
  defiler: archon('StarCraft (R) Defiler', 'Defiler 6.jpg'),
  zagara: archon('STARCRAFT ® ZAGARA', 'Zegara 6.jpg'),
  'bile-launcher': archon('STARCRAFT ® ZAGARA', 'Zegara 6.jpg'),
  // Protoss
  zealot: w1('Zealot', 'Zealot - 7.jpg'),
  adept: w1('Adept', 'Adept3.jpg'),
  sentry: w1('Sentry', 'Sentry - 7.jpg'),
  stalker: w1('Stalker', 'Stalker - 7.jpg'),
  artanis: w1('Artanis & Pylon', 'Artanis - 7.jpg'),
  pylon: w1('Artanis & Pylon', 'Artanis - 7.jpg'),
  immortal: archon('W2 Immortal', 'Immortal - 6.jpg'),
  zeratul: archon('W2 Zeratul', 'Zeratul - 6.jpg'),
  'high-templar': archon('STARCRAFT ® HIGH TEMPLAR', 'High Templar 6.jpg'),
  tassadar: archon('STARCRAFT ® TASSADAR', '6.jpg'),
}

const photos: Record<string, ScPhoto> = {
  ...Object.fromEntries(Object.entries(shop).map(([id, src]) => [id, { src }])),
  // The Purification Two-Player Starter Set
  stukov: news(purification, '3 w4 - content - 16x9.png.jpg', { x: 52, y: 50, zoom: 1.2 }),
  'infested-marine': news(wave4, 'Grafika-5.png'),
  'infested-goliath': news(purification, '4 w4 - content - 16x9.png.jpg', { x: 66, y: 50, zoom: 1.5 }),
  alarak: news(purification, '9 w4 - content - 16x9.png.jpg'),
  reaver: news(purification, '10 w4 - content - 16x9.png.jpg'),
  'taldarim-pylon': news(purification, '8 w4 - content - 16x9.png.jpg'),
}

export default photos
