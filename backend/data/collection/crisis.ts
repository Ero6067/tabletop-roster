import type { YesNo } from '../../../shared/types.ts'

// Which Crisis Cards I own, kept apart from their card data (../crisis.ts), which joins the
// two by index. The name is a copy, there so a card is easy to find; the data check
// makes sure they match.

export interface CrisisCollectionEntry {
  index: string
  name: string
  owned: YesNo
}

const collection: CrisisCollectionEntry[] = [
  { index: 'alien-ship-crashes-in-downtown', name: 'Alien Ship Crashes in Downtown!', owned: 'yes' },
  { index: 'assault-ships-make-sweeping-search', name: 'Assault Ships Make Sweeping Search!', owned: 'no' },
  { index: 'cosmic-invasion-black-order-descends-on-earth', name: 'Cosmic Invasion! Black Order Descends on Earth', owned: 'yes' },
  { index: 'deadline-to-destruction', name: 'Deadline to Destruction', owned: 'no' },
  { index: 'deadly-legacy-virus-cured', name: 'Deadly Legacy Virus Cured?', owned: 'yes' },
  { index: 'deadly-meteors-mutate-civilians', name: 'Deadly Meteors Mutate Civilians', owned: 'yes' },
  { index: 'demons-downtown-has-our-comeuppance-come-due', name: 'Demons Downtown! Has Our Comeuppance Come Due?', owned: 'yes' },
  { index: 'evidence-of-experimental-soldiers-exposed', name: 'Evidence of Experimental Soldiers Exposed', owned: 'no' },
  { index: 'fear-grips-world-as-worthy-terrorize-cities', name: 'Fear Grips World As "Worthy" Terrorize Cities', owned: 'yes' },
  { index: 'gamma-wave-sweeps-across-midwest', name: 'Gamma Wave Sweeps Across Midwest', owned: 'yes' },
  { index: 'guardians-save-shiar-empress-in-style', name: 'Guardians Save Shi\'ar Empress in Style', owned: 'no' },
  { index: 'infinity-formula-goes-missing', name: 'Infinity Formula Goes Missing!', owned: 'yes' },
  { index: 'inhumans-deploy-advanced-weaponry', name: 'Inhumans Deploy Advanced Weaponry', owned: 'no' },
  { index: 'intrusions-open-across-city-as-seals-collapse', name: 'Intrusions Open Across City as Seals Collapse', owned: 'yes' },
  { index: 'jailbreak-leads-to-mass-mutant-escape', name: 'Jailbreak Leads to Mass Mutant Escape!', owned: 'no' },
  { index: 'lockdown-security-systems-stymie-breakout', name: 'Lockdown! Security Systems Stymie Breakout', owned: 'no' },
  { index: 'mkraan-crystal-gets-heroes-home', name: 'M\'Kraan Crystal Gets Heroes Home!', owned: 'no' },
  { index: 'mayor-fisk-vows-to-find-missing-witnesses', name: 'Mayor Fisk Vows to Find Missing Witnesses', owned: 'yes' },
  { index: 'the-montesi-formula-found', name: 'The Montesi Formula Found', owned: 'yes' },
  { index: 'mutant-extremists-target-u-s-senators', name: 'Mutant Extremists Target U.S. Senators!', owned: 'yes' },
  { index: 'mutant-madman-turns-city-into-lethal-amusement-park', name: 'Mutant Madman Turns City Into Lethal Amusement Park', owned: 'yes' },
  { index: 'mystic-wakandan-herbs-fact-or-fiction', name: 'Mystic Wakandan Herbs: Fact or Fiction?', owned: 'yes' },
  { index: 'panic-grips-city-as-evacuation-efforts-continue', name: 'Panic Grips City as Evacuation Efforts Continue!', owned: 'yes' },
  { index: 'paranoia-pummels-populace', name: 'Paranoia Pummels Populace!', owned: 'yes' },
  { index: 'portals-overrun-city-with-spider-people', name: 'Portals Overrun City with Spider-People!', owned: 'yes' },
  { index: 'power-overload-factory-goes-up-in-flames', name: 'Power Overload! Factory Goes Up In Flames', owned: 'no' },
  { index: 'research-station-attacked', name: 'Research Station Attacked!', owned: 'yes' },
  { index: 'riots-spark-over-extremis-3-0', name: 'Riots Spark Over Extremis 3.0', owned: 'yes' },
  { index: 's-w-o-r-d-establishes-base-on-moons-blue-area', name: 'S.W.O.R.D. Establishes Base on Moon\'s Blue Area', owned: 'yes' },
  { index: 'salvaged-supplies-fuel-resistance-efforts', name: 'Salvaged Supplies Fuel Resistance Efforts', owned: 'no' },
  { index: 'scientific-samples-found-in-discovered-universe', name: 'Scientific Samples Found in Discovered Universe', owned: 'no' },
  { index: 'sentinel-schematics-sabotaged', name: 'Sentinel Schematics Sabotaged!', owned: 'no' },
  { index: 'ship-security-breached-in-royal-rescue', name: 'Ship Security Breached in Royal Rescue', owned: 'no' },
  { index: 'skrulls-infiltrate-world-leadership', name: 'Skrulls Infiltrate World Leadership', owned: 'yes' },
  { index: 'spider-infected-invade-manhattan', name: 'Spider-Infected Invade Manhattan', owned: 'yes' },
  { index: 'strike-team-secures-shield-relay', name: 'Strike Team Secures Shield Relay!', owned: 'no' },
  { index: 'struggle-for-the-cube-continues', name: 'Struggle for the Cube Continues', owned: 'yes' },
  { index: 'super-powered-scoundrels-form-sinister-syndicate', name: 'Super-Powered Scoundrels Form Sinister Syndicate!', owned: 'yes' },
  { index: 'surprise-assault-mutant-homes-destroyed', name: 'Surprise Assault! Mutant Homes Destroyed', owned: 'no' },
  { index: 'survivors-search-for-safe-shelter', name: 'Survivors Search For Safe Shelter', owned: 'no' },
  { index: 'terrigen-canisters-fuel-doomsday-device', name: 'Terrigen Canisters Fuel Doomsday Device', owned: 'no' },
  { index: 'terrigen-clouds-sweep-over-city', name: 'Terrigen Clouds Sweep Over City', owned: 'yes' },
  { index: 'unexpected-guests-crash-royal-wedding', name: 'Unexpected Guests Crash Royal Wedding', owned: 'no' },
  { index: 'wedding-party-targeted-in-terrible-attack', name: 'Wedding Party Targeted in Terrible Attack!', owned: 'no' },
  { index: 'x-men-infiltrate-secret-weapons-facility', name: 'X-Men Infiltrate Secret Weapons Facility', owned: 'no' },
]

export default collection
