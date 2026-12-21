import type { Character } from '../../shared/types.ts'
import collection from './collection/characters.ts'

// Every Crisis Protocol character's card data. Whether I own and have painted each one is in
// collection/characters.ts, joined on at the bottom of this file.

/** A character's card data, without my collection. */
export type CharacterCard = Omit<Character, 'owned' | 'painted'>

const cards: CharacterCard[] = [
  {
    index: 'baron-zemo',
    name: 'Baron Zemo',
    alias: 'Helmut Zemo',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Sword Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Steel Rush',
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Counter-Strike',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved, it may use this superpower. If the attacker is within Range 3, roll 4 dice. Deal 1 damage to the attacker for each [Crit] and each [Wildcard] rolled.',
      },
      {
        name: 'Master Swordsman',
        type: 'Reactive',
        cost: 3,
        text: 'When it is the target of a Physical attack or targets a character with a Physical attack, this character may use this superpower. If the enemy character is within Range 2, this character may reroll any number of its attack or defense dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Tactical Insight',
        type: 'Reactive',
        cost: 1,
        text: 'While this character or another allied character within Range 2 is attacking or defending, during the Modify Dice step, this character may use this superpower. That allied character may reroll 1 die in their roll. This superpower can be used only once per Turn.',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP142-Product-Image.webp',
    imageFocus: {
      x: 75,
      y: 18,
      zoom: 2.4,
    },
    expansion: 'CP01',
  },
  {
    index: 'black-widow',
    name: 'Black Widow',
    alias: 'Natasha Romanova',
    statistics: {
      health: 4,
      speed: 'L',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 3,
      energy: 2,
      mystic: 4,
    },

    affiliation: ['A-Force', 'Avengers', 'Mighty Avengers', 'S.H.I.E.L.D.', 'Winter Guard'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Widow's Sting: After this attack is resolved, the defender loses 1 power.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: "Widow's Sting",
            text: "Widow's Sting: After this attack is resolved, the defender loses 1 power.",
          },
        ],
      },
      {
        name: 'Pistol',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [],
      },
      {
        name: 'Mixed Technique',
        range: 2,
        damage: 4,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Stagger special condition.',
          '[Wildcard] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Counter-Strike',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved, it may use this superpower. If the attacker is within Range 3, roll 4 dice. Deal 1 damage to the attacker for each [Crit] and [Wildcard] result rolled.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP141-Product-Image.webp',
    imageFocus: {
      x: 23.8,
      y: 21.1,
      zoom: 2.49,
    },
    expansion: 'CP01',
  },
  {
    index: 'captain-america',
    name: 'Captain America',
    alias: 'Steve Rogers',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Avengers'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Shield Throw',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          '[Wildcard] Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This additional attack must target another character within Range 3 of the original defender and may be any distance from this character. This additional attack does not have the Ricochet special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Ricochet',
            text: 'Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This additional attack must target another character within Range 3 of the original defender and may be any distance from this character. This additional attack does not have the Ricochet special rule.',
          },
        ],
      },
      {
        name: 'Shield Slam',
        range: 2,
        damage: 6,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'A Day Unlike Any Other (Affiliation: Avengers)',
        type: 'Leadership',
        text: 'The first time each Turn that each allied character spends power to use a superpower, after the power is spent, that allied character gains 1 power.',
      },
      {
        name: 'Bodyguard',
        type: 'Reactive',
        cost: 2,
        text: 'When another allied character within Range 2 is targeted by an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Vibranium Shield',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll.",
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
      superpowers: [
        {
          name: 'A Day Unlike Any Other (Affiliation: Avengers)',
          type: 'Leadership',
          text: 'The first time each Turn that each allied character spends power to use a superpower, after the power is spent, that allied character gains 1 power.',
        },
        {
          name: 'Bodyguard',
          type: 'Reactive',
          cost: 2,
          text: 'When another allied character within Range 2 is targeted by an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
        },
        {
          name: 'Vibranium Shield',
          type: 'Reactive',
          cost: 2,
          text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll.",
        },
        {
          name: 'I Can Do This All Day',
          type: 'Passive',
          text: 'When defending against attacks, this character adds Blanks in its defense roll to its total successes.',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP141-Product-Image.webp',
    imageFocus: {
      x: 73.7,
      y: 24.3,
      zoom: 2.1,
    },
    expansion: 'CP01',
  },

  {
    index: 'captain-marvel-carol-danvers',
    name: 'Captain Marvel',
    alias: 'Carol Danvers',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Avengers', 'A-Force'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Energy Blast',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'This character may reroll any number of attack dice for this attack.',
        ],
      },
      {
        name: 'Rocket Punch',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Binary Form',
        type: 'Active',
        cost: 4,
        text: "Until the start of this character's next Activation, it adds 2 dice to its attack and defense rolls.",
      },
      {
        name: "Danvers' Special",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Energy Absorption',
        type: 'Passive',
        text: "When this character is defending against an Energy attack, for each [Wildcard] in the defense roll, it may change 1 of the attacker's [Crit],[Wildcard], or [Hit] results to a Blank. This character gains 1 power for each die changed in this way.",
      },
      {
        name: 'Flight, Immunity [Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP141-Product-Image.webp',
    imageFocus: {
      x: 24.1,
      y: 69.5,
      zoom: 1.66,
    },
    expansion: 'CP01',
  },
  {
    index: 'crossbones',
    name: 'Crossbones',
    alias: 'Brock Rumlow',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Hydra', 'Intelligencia'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Overpower',
        range: 3,
        damage: 5,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, place this character within Range 1 of the target.',
          '[Wildcard] Throw: If the target character is Size 2 or less, before damage is dealt, this character may Throw it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: If the target character is Size 2 or less, before damage is dealt, this character may Throw it Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Haymaker',
        type: 'Active',
        cost: 4,
        text: 'The next Strike or Overpower attack made by this character this turn adds three dice to its attack roll.',
      },
      {
        name: 'Inured to Pain',
        type: 'Reactive',
        cost: 1,
        text: 'If this character would suffer damage, it may use this superpower. Reduce the amount of damage suffered by 1.',
      },
      {
        name: 'Aggressive',
        type: 'Passive',
        text: 'After an attack targeting this character is resolved, if this character suffered damage, it may Advance Short Toward the attacking character.',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP142-Product-Image.webp',
    imageFocus: {
      x: 71.5,
      y: 67.4,
      zoom: 2.6,
    },
    expansion: 'CP01',
  },
  {
    index: 'doctor-octopus',
    name: 'Doctor Octopus',
    alias: 'Otto Octavius',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Spider-Foes'],
    attacks: [
      {
        name: 'Strike',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Flurry of Arms: When making this attack, each [Wildcard] in the attack roll counts as 2 successes.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Flurry of Arms',
            text: 'Flurry of Arms: When making this attack, each [Wildcard] in the attack roll counts as 2 successes.',
          },
        ],
      },
      {
        name: 'Arm Lasers',
        range: 4,
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "Ock's Clutches",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 2 or less and within Range 3, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Scientific Hubris',
        type: 'Passive',
        text: 'When this character rolls dice, after the effect is resolved, if the roll contained 1 or more [Crit] results, this character gains 1 power.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP148-Product-Image.webp',
    imageFocus: {
      x: 74.4,
      y: 70.8,
      zoom: 2.17,
    },
    expansion: 'CP01',
  },
  {
    index: 'iron-man',
    name: 'Iron Man',
    alias: 'Tony Stark',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Mighty Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Repulsor Blast',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, Push the defender Away Short.',
          },
        ],
      },
      {
        name: 'Homing Rockets',
        range: 5,
        damage: 5,
        cost: 2,
        type: 'Physical',
        desc: [
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Friday Ai',
        type: 'Active',
        cost: 2,
        text: 'During the next attack action made by this character this Turn, add 2 dice to its attack rolls.',
      },
      {
        name: 'Invincible Iron Man',
        type: 'Passive',
        text: 'When this character would suffer damage, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      attacks: [
        {
          name: 'Repulsor Blast',
          range: 4,
          damage: 4,
          cost: 0,
          type: 'Energy',
          desc: [
            'After this attack is resolved, this character gains power equal to the damage dealt.',
            '[Wildcard] Push: Before damage is dealt, Push the defender Away Short.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Push',
              text: 'Push: Before damage is dealt, Push the defender Away Short.',
            },
          ],
        },
        {
          name: 'Homing Rockets',
          range: 5,
          damage: 5,
          cost: 2,
          type: 'Physical',
          desc: [
            'This attack ignores LOS, and the defender does not benefit from Cover.',
            '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Explosive',
              text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
            },
          ],
        },
        {
          name: 'Unibeam',
          range: 'B5',
          damage: 6,
          cost: 4,
          type: 'Energy',
          desc: [
            'This attack ignores LOS, and the defender does not benefit from Cover.',
          ],
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP141-Product-Image.webp',
    imageFocus: {
      x: 73,
      y: 72.2,
      zoom: 2.08,
    },
    expansion: 'CP01',
  },
  {
    index: 'red-skull',
    name: 'Red Skull',
    alias: 'Johann Schmidt',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before power is dealt, this character may Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before power is dealt, this character may Push the defender Away Short.',
          },
        ],
      },
      {
        name: 'Cosmic Blast',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          '[Wildcard] Sap Power: Before power is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before power is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Unleash the Cube',
        range: 4,
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          'After this attack is resolved, if it dealt damage, this character may Throw the defender Short.',
          '[Wildcard] Reality Warp: After this attack is resolved, the defender and each other character within Range 1 of it gain the Stun special condition. This character is not affected by Reality Warp.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Reality Warp',
            text: 'Reality Warp: After this attack is resolved, the defender and each other character within Range 1 of it gain the Stun special condition. This character is not affected by Reality Warp.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Master of Evil (Affiliation: Cabal)',
        type: 'Leadership',
        text: 'Each time an allied character damages an enemy character with an attack, after the attack is resolved, the attacker gains 1 power.',
      },
      {
        name: 'Cosmic Cube',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 3 power. Roll five dice. If the roll contains any [Failure] results, this character suffers 2 damage. This superpower can be used only once per Turn.',
      },
      {
        name: 'Master of the Cube',
        type: 'Active',
        cost: 3,
        text: 'Choose this character or another allied character within Range 4. Place the chosen character within Range 2 of its current position. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'Hail Hydra',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack, it may use this superpower. Choose another allied character within Range 2 to become the new target of the attack regardless of Range or LOS.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP142-Product-Image.webp',
    imageFocus: {
      x: 28.4,
      y: 20.7,
      zoom: 2.42,
    },
    expansion: 'CP01',
  },
  {
    index: 'ultron',
    name: 'Ultron',
    alias: 'Ultron',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
        ],
      },
      {
        name: 'Energy Blast',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Metallic Fury',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character may choose whether this attack's type is Physical or Energy.",
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Kinetic Field Generator',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'All Will Be Metal',
        type: 'Passive',
        text: 'When defending against Mystic attacks, count each [Wildcard] result in the defense roll as 2 successes.',
      },
      {
        name: 'Analyze and Annihilate',
        type: 'Passive',
        text: 'While attacking, this character may reroll 1 of its attack dice for each [Crit] in the opposing defense roll.',
      },
      {
        name: 'Flight, Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP142-Product-Image.webp',
    imageFocus: {
      x: 29.5,
      y: 69.5,
      zoom: 1.9,
    },
    expansion: 'CP01',
  },
  {
    index: 'spiderman',
    name: 'Spider-Man',
    alias: 'Peter Parker',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Web Warriors', 'Defenders'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Impact Webbing',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Taser Webs',
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Energy',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Stun special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Web Line',
        type: 'Active',
        cost: 2,
        text: 'Push an enemy character within Range 4 Toward this character Short. A character can be Pushed by this superpower only once per Turn.',
      },
      {
        name: 'Web-A-Pult',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 2 or less and within Range 3, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Spider-Sense',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'images/home/CP01_Spiderman.jpg',
    imageFocus: {
      x: 48.6,
      y: 55,
      zoom: 1.3,
    },
    expansion: 'CP01',
  },
  {
    index: '1hulk',
    name: 'Hulk',
    alias: 'Bruce Banner',
    statistics: {
      health: 20,
      speed: 'S',
      height: 4,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Defenders'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 7,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, this character may Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, this character may Push the defender Away Short.',
          },
        ],
      },
      {
        name: 'Thunder Clap',
        range: 'B3',
        damage: 5,
        cost: 3,
        type: 'Energy',
        desc: [],
      },
      {
        name: 'Hulk Smash!',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'Before damage is dealt, this character may Throw the defender Short.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Gamma Leap',
        type: 'Active',
        cost: 4,
        text: 'Place this character within Range 2 of its current location. This superpower can be used only once per Turn.',
      },
      {
        name: 'Strongest One There Is',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 2 and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: 'Hulk Not Puny Banner',
        type: 'Reactive',
        cost: 4,
        text: 'While this character is defending against a Physical or Energy attack, during the Modify Dice step, it may use this superpower. This character may reroll any number of its defense dice, including [Failure] results.',
      },
      {
        name: 'Inner Rage',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 2 additional power.',
      },
      {
        name: "You Won't Like Me When I'm Angry",
        type: 'Passive',
        text: "Add 1 die to this character's attack rolls for every 4 damage it has. Additionally, if this character would flip its Stat Card to the Injured side, it is KO'd instead.",
      },
      {
        name: 'Immunity [Poison, Stun], Peerless',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP04-Product-Image.webp',
    imageFocus: {
      x: 50,
      y: 49.1,
      zoom: 1.19,
    },
    expansion: 'CP04',
  },
  {
    index: 'modok',
    name: 'M.O.D.O.K.',
    alias: 'George Charleton',
    statistics: {
      health: 10,
      speed: 'S',
      height: 4,
      points: 5,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Psionic Blast',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Doomsday Chair',
        range: 4,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'Whirling Blades: After this attack is resolved, this character may make an additional Doomsday Chair attack without paying the power cost. The additional attack must target another character within Range 2 of the original defender and does not have the Whirling Blades special rule.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Bow to the Will of M.O.D.O.K.!',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3. Advance the chosen character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Imbecile! All the World is a Weapon to M.O.D.O.K.!',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 3 or less within Range 3 and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: "Pea-Brain! M.O.D.O.K.'s Genius is Infinite!",
        type: 'Reactive',
        cost: 'X',
        text: 'While this character is attacking or defending, during the Modify Dice step of the attack, it may spend any amount of power to use this superpower. For each power spent, this character may reroll 1 of its attack or defense dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Psionic Force Field',
        type: 'Passive',
        text: 'When defending against an attack, this character changes [Wildcard] results in the attack roll to Blanks.',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
      superpowers: [
        {
          name: 'Bow to the Will of M.O.D.O.K.!',
          type: 'Active',
          cost: 2,
          text: 'Choose an enemy character within Range 3. Advance the chosen character Short. This superpower can be used only once per Turn.',
        },
        {
          name: 'Imbecile! All the World is a Weapon to M.O.D.O.K.!',
          type: 'Active',
          cost: 2,
          text: 'Choose an interactive terrain feature of Size 3 or less within Range 3 and Throw it Long. This superpower can be used only once per Turn.',
        },
        {
          name: "Pea-Brain! M.O.D.O.K.'s Genius is Infinite!",
          type: 'Reactive',
          cost: 'X',
          text: 'While this character is attacking or defending, during the Modify Dice step of the attack, it may spend any amount of power to use this superpower. For each power spent, this character may reroll 1 of its attack or defense dice. This superpower can be used only once per Turn.',
        },
      ],
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/10/CP05_Modok-1.webp',
    expansion: 'CP05',
  },
  {
    index: '13',
    name: 'Black Panther',
    alias: "T'Challa",
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Wakanda'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'Before damage is dealt, if the defender is Size 3 or less, Push it Away Short.',
        ],
      },
      {
        name: 'Kinetic Burst',
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          'When making this attack, during the Pay power Cost step of the attack, this character may spend up to 3 additional power. Add 1 die to this attack for each power spent in this way.',
          '[Wildcard] Explosive Force: After this attack is resolved, Push each other character within Range 2 Away from this character Short. Pushed characters suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive Force',
            text: 'Explosive Force: After this attack is resolved, Push each other character within Range 2 Away from this character Short. Pushed characters suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'King of Wakanda (Affiliation: Wakanda)',
        type: 'Leadership',
        text: 'While an allied character is attacking, defending, or dodging, during the Modify Dice step, it may spend 1 power. If it does, it may reroll 1 of its dice.',
      },
      {
        name: 'Mantle of the Black Panther',
        type: 'Active',
        cost: 2,
        text: 'When making attacks this turn, this character may reroll any number of its attack dice.',
      },
      {
        name: 'Pounce',
        type: 'Active',
        cost: 2,
        text: 'Throw this character Short. It does not suffer damage if it collides with another character or terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'Vibranium Armor',
        type: 'Passive',
        text: 'When defending against Physical or Energy attacks, this character adds Blanks in its defense roll to its total successes.',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
      superpowers: [
        {
          name: 'King of Wakanda (Affiliation: Wakanda)',
          type: 'Leadership',
          text: 'While an allied character is attacking, defending, or dodging, during the Modify Dice step, it may spend 1 power. If it does, it may reroll 1 of its dice.',
        },
        {
          name: 'Mantle of the Black Panther',
          type: 'Active',
          cost: 2,
          text: 'When making attacks this turn, this character may reroll any number of its attack dice.',
        },
        {
          name: 'Pounce',
          type: 'Active',
          cost: 2,
          text: 'Throw this character Short. It does not suffer damage if it collides with another character or terrain feature. This superpower can be used only once per Turn.',
        },
        {
          name: 'Vibranium Armor',
          type: 'Reactive',
          cost: 2,
          text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/BlackPantherGlamour-e1667437816561.webp',
    imageFocus: {
      x: 41.4,
      y: 50,
      zoom: 1.8,
      pan: 37,
    },
    expansion: 'CP07',
  },
  {
    index: 'killmonger',
    name: 'Killmonger',
    alias: "N'Jadaka",
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Wakanda', 'Intelligencia'],
    attacks: [
      {
        name: 'Vibranium Weapons',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Black Ops Strike',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, Place this character within Range 1 of the defender.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Special Forces',
        type: 'Reactive',
        cost: 1,
        text: 'While this character is attacking, during the Calculate Success step of the attack, it may use this superpower. This character counts [Block] results as successes instead of [Hit] results.',
      },
      {
        name: 'Focused on the Kill',
        type: 'Passive',
        text: 'If this character makes an attack against a character it has already made an attack against this Turn, add 2 dice to the attack roll.',
      },
      {
        name: 'Kill Count',
        type: 'Passive',
        text: "When this character Dazes or KO's an enemy character, it gains a Kill Count token. While this character is attacking, it may reroll 1 die in its attack roll for each Kill Count token it has.",
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CP07-2.webp',
    imageFocus: {
      x: 50,
      y: 51.5,
      zoom: 1.8,
      pan: 33,
    },
    expansion: 'CP07',
  },
  {
    index: 'okoye',
    name: 'Okoye',
    alias: 'Okoye',
    statistics: {
      health: 4,
      speed: 'M',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Wakanda'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Vibranium Spear Blast',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [],
      },
      {
        name: 'Vibranium Spear Thrust',
        range: 2,
        damage: 5,
        cost: 4,
        type: 'Physical',
        desc: [
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] Flurry: After this attack is resolved, this character may make a Strike attack.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Flurry',
            text: 'Flurry: After this attack is resolved, this character may make a Strike attack.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Bodyguard',
        type: 'Reactive',
        cost: 2,
        text: 'When another allied character within Range 2 of this character is targeted by an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'General of the Dora Milaje',
        type: 'Passive',
        text: 'This character may reroll 1 die in its defense rolls.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP08_Okoye.jpg',
    imageFocus: {
      x: 46.2,
      y: 49.1,
      zoom: 1.13,
    },
    expansion: 'CP08',
  },
  {
    index: 'shuri',
    name: 'Shuri',
    alias: 'Shuri',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Wakanda'],
    attacks: [
      {
        name: 'Panther Gauntlets',
        range: 5,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'If this attack would deal 1 or more damage, it deals 1 damage instead.',
          'After this attack is resolved, if the defender is Size 3 or less, Push it Away Short.',
        ],
      },
      {
        name: 'Sonic Crush',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Stun special condition.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Super Genius',
        type: 'Reactive',
        cost: 1,
        text: 'When this character is attacking, it may use this superpower during the Calculate Success step of the attack. If it does, it counts [Block] results as successes instead of [Hit] results.',
      },
      {
        name: 'Upgrades',
        type: 'Reactive',
        cost: 'X',
        text: 'While another allied character within Range 4 is attacking or defending, during the Modify Dice step of the attack, this character may spend up to 3 power to use this superpower. For each power spent, the allied attacking or defending character may reroll 1 of their attack or defense dice.',
      },
      {
        name: 'Head of Wakanda R&D',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least one [Failure].',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP08_Shuri.jpg',
    imageFocus: {
      x: 43.7,
      y: 47.9,
      zoom: 1.13,
    },
    expansion: 'CP08',
  },
  {
    index: 'venom',
    name: 'Venom',
    alias: 'Eddie Brock',
    statistics: {
      health: 8,
      speed: 'S',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Spider-Foes', 'Web Warriors'],
    attacks: [
      {
        name: 'Symbiote Tendrils',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, the defender gains the Bleed special condition.',
        ],
      },
      {
        name: 'We Are Venom',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character removes 1 damage from itself for each 1 damage inflicted.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Klyntar Rage',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Web Snare',
        type: 'Active',
        cost: 2,
        text: 'Push an enemy character within Range 4 Toward this character Medium. A character can be Pushed by this superpower only once per Turn.',
      },
      {
        name: 'So Many Snacks',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved, it may use this superpower. If the attacker is within Range 3, this character may make an attack against the attacker. This superpower can be used only once per Turn.',
      },
      {
        name: 'Symbiotic Instincts',
        type: 'Passive',
        text: 'When this character is attacking, the defender cannot modify their defense dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '50mm',
    image: 'images/home/CP09_Venom.jpg',
    imageFocus: {
      x: 48.6,
      y: 53.5,
      zoom: 1.25,
    },
    expansion: 'CP09',
  },
  {
    index: 'spiderman-miles-morales',
    name: 'Spider-Man',
    alias: 'Miles Morales',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Webline Kick',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 3 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 3 or less, this character may Throw it Away Short.',
          },
        ],
      },
      {
        name: 'Venom Blast',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          'After the attack is resolved, the defender drops all objective tokens they are holding.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Great Responsibility (Affiliation: Web Warriors)',
        type: 'Leadership',
        text: 'Allied characters may re-roll 1 defense die. Additionally, they may modify and reroll [Failure] results while they are holding or Contesting an objective token.',
      },
      {
        name: 'Web Swing',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 3 of its current position. The next time it makes a Web Line Kick attack this Turn, add 2 dice to that attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Spider-Sense',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Stealth, Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP10_Spiderman.jpg',
    imageFocus: {
      x: 47.2,
      y: 50.4,
      zoom: 1.21,
    },
    expansion: 'CP10',
  },
  {
    index: 'ghost-spider',
    name: 'Ghost-Spider',
    alias: 'Gwen Stacy (Earth-65)',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Spider Technique',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If this character has already attacked the defender during its Activation this Turn, add 3 dice to this attack roll.',
          'After this attack is resolved, if this character has Advanced or been Placed during its Activation this Turn, it may Advance Long.',
        ],
      },
      {
        name: 'Impact Webbing',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, If the defender is Size 2 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, If the defender is Size 2 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Freestyle Beatdown',
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, If it dealt damage and the defender is Size 3 or less, this character may Throw it Away Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Web Line',
        type: 'Active',
        cost: 2,
        text: 'Push an enemy character within Range 4 and in LOS Toward this character Short. A character can be Pushed by this superpower only once per Turn.',
      },
      {
        name: 'Life Saver',
        type: 'Reactive',
        cost: 2,
        text: "When an enemy character targets another allied character with an attack, if the defender is within LOS and Range 4, this character may use this superpower. Push the defender Toward this character Short. If, at the end of the Push, the defender is outside of the attack's Range or the attacker's LOS, the attack ends. If it is the attacker's Activation and the attack did not target multiple characters, it may make another action. This superpower can be used only once per Turn.",
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'images/home/CP10_GhostSpider.jpg',
    imageFocus: {
      x: 49.5,
      y: 48.3,
      zoom: 1.08,
    },
    expansion: 'CP10',
  },
  {
    index: 'thor',
    name: 'Thor',
    alias: 'Thor Odinson',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Asgard', 'Avengers'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
          },
        ],
      },
      {
        name: 'Hammer Throw',
        range: 5,
        damage: 5,
        cost: 1,
        type: 'Physical',
        desc: [
          'After this attack is resolved, the defender gains the Shock special condition.',
        ],
      },
      {
        name: 'God of Thunder',
        range: 'A2',
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          'After each attack is resolved, the defender gains the Shock special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Prince of Asgard (Affiliation: Asgard)',
        type: 'Leadership',
        text: 'At the start of each of your Turns, 1 allied character may spend 1 power. If it does, remove 1 damage or 1 special condition from that character. Each allied character may use this Leadership only once per Round.',
      },
      {
        name: 'For Asgard!',
        type: 'Active',
        cost: 3,
        text: 'Action: This character immediately makes a move action followed by a Strike attack. After this attack is resolved, If it dealt damage, the defender gains the Stagger special condition. This superpower can be used only once per Turn.',
      },
      {
        name: 'Strongest Avenger',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight, Immunity [Shock, Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Thorsolo.webp',
    imageFocus: {
      x: 50,
      y: 55.2,
      zoom: 1.25,
      pan: 50,
    },
    expansion: 'CP11',
  },
  {
    index: 'valkyrie',
    name: 'Valkyrie',
    alias: 'Brunhilde',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Asgard', 'A-Force', 'Defenders'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Dragon Fang',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, the defender gains the Bleed special condition.',
          '[Crit] [Wildcard] Flurry: After this attack is resolved, this character may make a Strike attack.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Flurry',
            text: 'Flurry: After this attack is resolved, this character may make a Strike attack.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Asgardian Might',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 2 or less and within Range 2, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Warrior of Legend',
        type: 'Active',
        cost: 2,
        text: 'During the next attack made by this character this turn, it may change one die to a [Hit] for each [Crit] or [Wildcard] in its attack roll.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP11_valkyrie.jpg',
    imageFocus: {
      x: 43.8,
      y: 47.1,
      zoom: 1.11,
    },
    expansion: 'CP11',
  },
  {
    index: 'hela-queen-of-hel',
    name: 'Hela, Queen of Hel',
    alias: 'Hela',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Asgard'],
    attacks: [
      {
        name: 'Hel-Forged Blade',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Claim Soul',
        range: 4,
        damage: 6,
        cost: 1,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, If it dealt damage, this character gains 1 Captured Soul token.',
        ],
      },
      {
        name: 'Rain of Hel',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'If the defender has the Bleed special condition, it does not count [Wildcard] results as successes when defending against this attack.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Army of Hel',
        type: 'Active',
        cost: 0,
        text: 'Spend 1 or more Captured Soul tokens. During the next Hel-Forged Blade or Rain of Hel attack made by this character this Turn, add 1 die to its attack roll for each Captured Soul token that was spent. If a Captured Soul token was spent, after the attack is resolved, the defender gains the Bleed special condition. This superpower can be used only once per Turn.',
      },
      {
        name: "Death's Embrace",
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3. Advance this character Toward the chosen character Short. Then, if this character is within Range 1 of the chosen character, roll 4 dice. For each [Crit] and [Wildcard] in the result, the chosen character suffers 1 damage. For each damage suffered this way, this character may remove 1 damage from itself. This superpower can be used only once per Turn.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Goddess of Death',
        type: 'Passive',
        text: "When another character is Dazed or KO'd, this character gains 1 Captured Soul token. This character may have a maximum of 3 Captured Soul tokens at any time.",
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
      superpowers: [
        {
          name: 'Army of Hel',
          type: 'Active',
          cost: 0,
          text: 'Spend 1 or more Captured Soul tokens. During the next Hel-Forged Blade or Rain of Hel attack made by this character this Turn, add 1 die to its attack roll for each Captured Soul token that was spent. If a Captured Soul token was spent, after the attack is resolved, the defender gains the Bleed special condition. This superpower can be used only once per Turn.',
        },
        {
          name: 'Queen of Hel',
          type: 'Reactive',
          cost: 0,
          text: "When this charcter would be KO'd, If it has 3 Captured Soul tokens, it may use this superpower. Remove all damage and Captured Soul tokens from this character. It is not KO'd.",
        },
        {
          name: 'Asgardian',
          type: 'Passive',
          text: 'During the Power Phase, this character gains 1 additional power.',
        },
        {
          name: 'Goddess of Death',
          type: 'Passive',
          text: "When another character is Dazed or KO'd, this character gains 1 Captured Soul token. This character may have a maximum of 3 Captured Soul tokens at any time.",
        },
      ],
    },
    baseType: '50mm',
    image: 'images/home/CP12_hela.jpg',
    imageFocus: {
      x: 51,
      y: 49.8,
      zoom: 1.11,
    },
    expansion: 'CP12',
  },
  {
    index: 'loki-gof-of-mischief',
    name: 'Loki, God of Mischief',
    alias: 'Loki Laufeyson',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Asgard', 'Cabal'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Frost Blast',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, if it dealt damage, the defender gains the Slow special condition.',
        ],
      },
      {
        name: 'Illusions',
        range: 4,
        damage: 6,
        cost: 3,
        type: 'Mystic',
        desc: [
          '[Wildcard] [Wildcard] Mesmerize: After this attack is resolved, this character may advance the defender its Speed. After the Advance is resolved, all other characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Mesmerize',
            text: 'Mesmerize: After this attack is resolved, this character may advance the defender its Speed. After the Advance is resolved, all other characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Iam a God!',
        type: 'Reactive',
        cost: 2,
        text: 'Before rolling attack or defense dice, this character may use this superpower. During this attack, this character adds Blanks in its attack or defense roll to its total successes.',
      },
      {
        name: 'Trickster',
        type: 'Reactive',
        cost: 3,
        text: "When this character is targeted by an attack, it may use this superpower. This character makes a Short Advance. If at the end of the Advance this character is outside of the attack's Range or the attacker's LOS, the attack ends. If it is the attacker's Activation and the attack did not target multiple characters, the attacker may make another action. This superpower can be used only once per Turn.",
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'God of Mischief',
        type: 'Passive',
        text: 'While within Range 4 of this character, enemy characters must spend 1 power before using an Active or Reactive superpower.',
      },
      {
        name: 'Gem Bearer [Mind, Space]',
        type: 'Passive',
      },
    ],
    injured: {
      superpowers: [
        {
          name: 'Iam a God!',
          type: 'Reactive',
          cost: 2,
          text: 'Before rolling attack or defense dice, this character may use this superpower. During this attack, this character adds Blanks in its attack or defense roll to its total successes.',
        },
        {
          name: 'Trickster',
          type: 'Reactive',
          cost: 3,
          text: "When this character is targeted by an attack, it may use this superpower. This character makes a Short Advance. If at the end of the Advance this character is outside of the attack's Range or the attacker's LOS, the attack ends. If it is the attacker's Activation and the attack did not target multiple characters, the attacker may make another action. This superpower can be used only once per Turn.",
        },
        {
          name: 'Asgardian',
          type: 'Passive',
          text: 'During the Power Phase, this character gains 1 additional power.',
        },
        {
          name: 'God of Mischief',
          type: 'Passive',
          text: 'While within Range 4 of this character, enemy characters must spend 1 power before using an Active or Reactive superpower. Additionally, while within Range 4 of this character, enemy characters do not roll additional dice for [Crit] results.',
        },
        {
          name: 'Gem Bearer [Mind, Space]',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/ThorLoki_FB.webp',
    imageFocus: {
      x: 50,
      y: 65,
      zoom: 1.6,
      pan: 75,
    },
    expansion: 'CP12',
  },
  {
    index: 'vision',
    name: 'Vision',
    alias: 'Victor Shade',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 4,
    },

    affiliation: ['Avengers'],
    attacks: [
      {
        name: 'Solar Energy Beam',
        range: 'B4',
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Synthezoid Avenger',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'The defender does not add [Crit] results in its defense roll to its total successes and cannot add additional dice to their defense roll as a result of [Crit] results.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Calculated Trajectory',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Synthesis',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 2 power.',
      },
      {
        name: 'Rapid Phase',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an enemy attack, this character may use this superpower. Remove the current Phasing Type then choose a new Phasing type.',
      },
      {
        name: 'Phasing',
        type: 'Passive',
        text: 'During the Power Phase, this character chooses a Phasing type: Enhanced Density: This character rolls 3 additional dice when defending against Physical attacks and cannot be Pushed until the start of the next Power Phase. Phased: This character rolls 3 additional dice when defending against Energy attacks and does not suffer collision damage until the start of the next Power Phase.',
      },
      {
        name: 'Flight, Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP13_Vision.jpg',
    imageFocus: {
      x: 47.2,
      y: 47.9,
      zoom: 1.1,
    },
    expansion: 'CP13',
  },
  {
    index: 'winter-soldier',
    name: 'Winter Soldier',
    alias: 'James "Bucky" Barnes',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Assault Rifle',
        range: 5,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          '[Wildcard] Rapid Fire: After this attack is resolved, this character may make 1 additional Assault Rifle attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make 1 additional Assault Rifle attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
      {
        name: 'Red Fury',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if the defender is Size 3 or less, Push it Away from this character Short. Then, if the defender was Pushed, immediately make an Assault Rifle attack targeting it.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hydra Tactics',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 2 of this character. Place this character within Range 1 of the chosen character.',
      },
      {
        name: 'Got Your Back',
        type: 'Reactive',
        cost: 3,
        text: "If an allied character is Dazed or KO'd by an enemy effect, after the effect is resolved, this character may use this superpower. This character makes an Assault Rifle attack against the enemy character that caused the effect.",
      },
      {
        name: 'Rogue Agent',
        type: 'Passive',
        text: 'One character with Rogue Agent counts as an affiliated character during Squad building.',
      },
      {
        name: 'Spetsnaz Training',
        type: 'Passive',
        text: 'This character may reroll 1 die when either attacking or being attacked by a character that is within Range 1.',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP13_WinterSoldier.jpg',
    imageFocus: {
      x: 46.1,
      y: 46.7,
      zoom: 1.1,
    },
    expansion: 'CP13',
  },
  {
    index: 'corvus-glaive',
    name: 'Corvus Glaive',
    alias: 'Corvus Glaive',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Black Order'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Atom Splitter',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Pursuit: After this attack is resolved, this character may Advance Toward the defender Short.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: After this attack is resolved, this character may Advance Toward the defender Short.',
          },
        ],
      },
      {
        name: 'Death Blow',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] [Block] Flurry: After this attack is resolved, this character may make a Strike attack.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Flurry',
            text: 'Flurry: After this attack is resolved, this character may make a Strike attack.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "Glaive's Edge",
        type: 'Active',
        cost: 3,
        text: 'Action: Place this character within Range 1 of its current position. Then this character may make a Strike or Death Blow attack. During that attack, this character adds Blanks in its attack roll to its total successes.',
      },
      {
        name: 'Husband of Proxima Midnight',
        type: 'Reactive',
        cost: 1,
        text: "At the end of this character's Activation, if it is within Range 3 of an allied Proxima Midnight, this character may use this superpower. If the allied Proxima Midnight does not have an activated token, she may Activate before your Turn ends.",
      },
      {
        name: 'Glaive of Immortality',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Gem Bearer [Reality, Time]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '50mm',
    image: 'images/home/CP15_CorvusGlaive.jpg',
    imageFocus: {
      x: 48.6,
      y: 52.1,
      zoom: 1.07,
    },
    expansion: 'CP15',
  },
  {
    index: 'proxima-midnight',
    name: 'Proxima Midnight',
    alias: 'Proxima Midnight',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Black Order'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Spear Throw',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          '[Wildcard] Poison: After this attack is resolved, the defender gains the Poison special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Poison',
            text: 'Poison: After this attack is resolved, the defender gains the Poison special condition.',
          },
        ],
      },
      {
        name: 'Quantum Starburst',
        range: 4,
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Bleed, Poison, and Stun special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Martial Prowess',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack within Range 2, it may use this superpower. Instead of rolling dice equal to its Defense, it rolls five defense dice. If this character suffers no damage from the attack, after the attack is resolved, the attacker suffers 2 damage.',
      },
      {
        name: 'Wife of Corvus Glaive',
        type: 'Reactive',
        cost: 1,
        text: "At the end of this character's activation, if it is within Range 3 of an allied Corvus Glaive, this character may use this superpower. If the allied Corvus Glaive does not have an activated token, he may Activate before your Turn ends.",
      },
      {
        name: 'Invulnerability',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'images/home/CP15_ProximaMidnight.jpg',
    imageFocus: {
      x: 47.2,
      y: 50.8,
      zoom: 1.08,
    },
    expansion: 'CP15',
  },
  {
    index: 'gamora',
    name: 'Gamora',
    alias: 'Gamora',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Guardians of the Galaxy'],
    attacks: [
      {
        name: 'God Slayer',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if it dealt damage, the defender gains the Bleed special condition.',
        ],
      },
      {
        name: 'Cosmic Assassin',
        range: 3,
        damage: 6,
        cost: 4,
        type: 'Physical',
        desc: [
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          'Rapid Strike: After this attack is resolved, this character may make an additional Cosmic Assassin attack without paying the power cost. The additional attack must target another character within Range 2 of the original target character and may be any distance from this character. This additional attack does not have the Rapid Strike special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Assassin Leap',
        type: 'Active',
        cost: 2,
        text: 'Throw this character Short. This character does not suffer damage if it collides with another character or terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'Martial Prowess',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack within Range 2, it may use this superpower. Instead of rolling dice equal to its Defense, it rolls 5 defense dice. If this character suffers no damage from the attack, after the attack is resolved, the attacker suffers 2 damage.',
      },
      {
        name: 'Deadliest Woman in the Galaxy',
        type: 'Passive',
        text: 'When this character makes an attack, it may change 1 die result to a [Hit] for each [Wildcard] in the attack roll.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP223-Product-Image.webp',
    imageFocus: {
      x: 72.8,
      y: 26.6,
      zoom: 2.26,
    },
    expansion: 'CP16',
  },
  {
    index: 'nebula',
    name: 'Nebula',
    alias: 'Nebula',
    statistics: {
      health: 4,
      speed: 'L',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['Guardians of the Galaxy', 'Black Order'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Blaster Pistol',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
        ],
      },
      {
        name: 'Shock Sword Assault',
        range: 3,
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Assassin',
        type: 'Passive',
        text: 'This character cannot Contest, Interact with, or hold objective tokens. Additionally, this character may reroll any number of its attack dice when attacking a character that is holding or Contesting an objective token.',
      },
      {
        name: 'Cybernetic Enhancements',
        type: 'Passive',
        text: "This character may reroll 1 die in its defense rolls. Additionally, at the start of this character's Activation, it may remove 1 damage from itself.",
      },
      {
        name: 'Immunity [Bleed, Poison, Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP223-Product-Image.webp',
    imageFocus: {
      x: 70.9,
      y: 71.6,
      zoom: 2.32,
    },
    expansion: 'CP16',
  },
  {
    index: 'rocket-raccoon',
    name: 'Rocket Raccoon',
    alias: 'Rocket Raccoon',
    statistics: {
      health: 3,
      speed: 'M',
      height: 1,
      points: 2,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Plasma Rifle',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Hadron Enforcer',
        range: 5,
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          '[Wildcard] Vortex: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage and are Pushed Toward the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Vortex',
            text: 'Vortex: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage and are Pushed Toward the defender Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Booby Traps',
        type: 'Reactive',
        cost: 3,
        text: 'When an enemy character ends a movement within Range 3 of this character, this character may use this superpower. Roll 4 dice. The enemy character suffers 1 damage for each [Crit] and [Wildcard] result rolled.',
      },
      {
        name: 'Personal Bodyguard',
        type: 'Reactive',
        cost: 0,
        text: 'When this character is the target of an attack and an allied Groot is within Range 2 of this character, this character may use this superpower. The allied Groot becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Nimble',
        type: 'Passive',
        text: 'This character does not suffer damage from collisions.',
      },
      {
        name: 'Small Stature',
        type: 'Passive',
        text: 'This character always benefits from Cover.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP222-Product-Image.webp',
    imageFocus: {
      x: 67.2,
      y: 35.4,
      zoom: 3,
    },
    expansion: 'CP17',
  },
  {
    index: 'groot',
    name: 'Groot',
    alias: 'I Am Groot',
    statistics: {
      health: 7,
      speed: 'S',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'I Am Groot!',
        range: 2,
        damage: 8,
        cost: 5,
        type: 'Physical',
        desc: [
          'Before damage is dealt, this character may Throw the defender Medium.',
          'After this attack is resolved, the defender gains the Stagger special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Living Plant',
        type: 'Active',
        cost: 2,
        text: 'Remove up to 3 damage from this character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Tangling Vines',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3. The chosen character gains the Root special condition.',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP222-Product-Image.webp',
    imageFocus: {
      x: 72.8,
      y: 73.2,
      zoom: 1.96,
    },
    expansion: 'CP17',
  },
  {
    index: 'star-lord',
    name: 'Star-lord',
    alias: 'Peter Quill',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Element Gun',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Full Auto',
        range: 4,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          '[Wildcard] Elemental Blast: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Shock, Slow, or Stun.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elemental Blast',
            text: 'Elemental Blast: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Shock, Slow, or Stun.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Winging It (Affiliation: Guardians of the Galaxy)',
        type: 'Leadership',
        text: 'During the Power Phase, choose up to 3 allied characters. Each chosen character gains 1 Winging It token. While a character with a Winging It token is attacking, defending, or dodging, it may spend a Winging It token during the Modify Dice step to reroll up to 2 of its dice. At the end of the Round, remove all Winging It tokens from characters.',
      },
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Plucky Attitude',
        type: 'Passive',
        text: 'When attacking, if this character rolled no [Hit], it may reroll all of its current attack dice. When defending, if this character rolled no [Block], it may reroll all of its current defense dice.',
      },
      {
        name: 'Flight, Gem Bearer [Power]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2020/03/Star-LordGlamourLEGAL.webp',
    imageFocus: {
      x: 50,
      y: 52.7,
      zoom: 1.31,
      pan: 41,
    },
    expansion: 'CP18',
  },
  {
    index: 'black-dwarf',
    name: 'Black Dwarf',
    alias: 'Black Dwarf',
    statistics: {
      health: 7,
      speed: 'S',
      height: 4,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Black Order'],
    attacks: [
      {
        name: 'Axe Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Brutal End',
        range: 3,
        damage: 8,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Black Fury',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Enforced Oblivion',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes a Move action. The next attack it makes this activation adds 2 dice to its attack roll.',
      },
      {
        name: 'Intimidating Presence',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character within Range 2 of this character targets another allied character with an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Invulnerable Skin',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1 to a minimum of 1.',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '65mm',
    image: 'images/home/CP19_BlackDwarf.jpg',
    imageFocus: {
      x: 43.8,
      y: 53.9,
      zoom: 1.4,
    },
    expansion: 'CP19',
  },
  {
    index: 'ebony-maw',
    name: 'Ebony Maw',
    alias: 'Ebony Maw',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 2,
      energy: 4,
      mystic: 6,
    },

    affiliation: ['Black Order'],
    attacks: [
      {
        name: 'Black Tongue',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Sinister Influence: After this attack is resolved, this character may Advance the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sinister Influence',
            text: 'Sinister Influence: After this attack is resolved, this character may Advance the defender Short.',
          },
        ],
      },
      {
        name: 'Herald of Doom',
        range: 4,
        damage: 8,
        cost: 4,
        type: 'Mystic',
        desc: [
          'The defender does not gain power for damage dealt by this attack.',
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 2 or less, this character may Throw it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 2 or less, this character may Throw it Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Telekinetic Powerhouse',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: 'Telekinetic Deflection',
        type: 'Reactive',
        cost: 2,
        text: 'If this character would suffer a collision, it may use this superpower. This character does not suffer damage from this collision.',
      },
      {
        name: 'Mind Over Matter',
        type: 'Passive',
        text: "When an enemy character targets this character with an attack, this character may use its Mystic Defense regardless of the attack's type, unless the attacking character pays 2 power.",
      },
      {
        name: 'Incredible Psychic Potential',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 2 additional power.',
      },
      {
        name: 'Flight, Gem Bearer [Mind, Space]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'images/home/CP19_EbonyMaw.jpg',
    imageFocus: {
      x: 49.5,
      y: 45.5,
      zoom: 1.13,
    },
    expansion: 'CP19',
  },
  {
    index: 'drax-the-destroyer',
    name: 'Drax the Destroyer',
    alias: 'Drax',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Blades',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If the defender has the Bleed special condition, this character may reroll 2 attack dice during this attack.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Headbutt',
        range: 2,
        damage: 4,
        cost: 2,
        type: 'Physical',
        desc: [
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
          'After this attack is resolved, if the defender is Size 3 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Titan Killer',
        range: 2,
        damage: 3,
        cost: 3,
        type: 'Physical',
        desc: [
          'Add 1 die to this attack roll for every damage on this character.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'The Destroyer',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Driven by Vengeance',
        type: 'Reactive',
        cost: 0,
        text: 'When this character is damaged by an enemy attack, this character may use this superpower. Place a Vengeance token on or move an existing Vengeance token to the enemy character that caused the effect. While this character is attacking a character that has a Vengeance token, this character rolls 3 additional attack dice. After this attack is resolved, the Vengeance token is removed. This character may have only 1 Vengeance token in play at a time.',
      },
      {
        name: 'I Can Take It',
        type: 'Passive',
        text: 'When this character would suffer 1 or more damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP223-Product-Image.webp',
    imageFocus: {
      x: 30.4,
      y: 29.1,
      zoom: 2.49,
    },
    expansion: 'CP20',
  },
  {
    index: 'ronan-the-accuser',
    name: 'Ronan the Accuser',
    alias: 'Ronan the Accuser',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Inhumans', 'Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
          },
        ],
      },
      {
        name: 'Universal Weapon',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 4 or less, this character may Push it Away Short.',
          'After this attack is resolved, if damage was dealt, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 4 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Kree Justice',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Energy',
        desc: [
          'After this attack is resolved, if damage was dealt, the defender gains the Stun and Stagger special conditions.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Judgment',
        type: 'Reactive',
        cost: 2,
        text: 'When this character or an allied character within Range 3 of this character is damaged by an enemy effect, after the effect is resolved, this character may use this superpower. The character that caused the effect gains the Judgment special condition.',
      },
      {
        name: 'The Accuser',
        type: 'Reactive',
        cost: 0,
        text: "If an enemy effect would cause this character to be Dazed or KO'd, it may use this superpower. It is not Dazed or KO'd. After the effect is resolved, this character Advances Short, makes one attack targeting the enemy character that caused the effect, and is then Dazed or KO'd.",
      },
      {
        name: 'Gem Bearer [Power], Immunity [Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP223-Product-Image.webp',
    imageFocus: {
      x: 31.7,
      y: 71.6,
      zoom: 2.27,
    },
    expansion: 'CP20',
  },
  {
    index: 'green-goblin',
    name: 'Green Goblin',
    alias: 'Norman Osborn',
    statistics: {
      health: 8,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Pumpkin Bombs',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bag of Tricks: Before damage is dealt, the defender gains 1 of the following special conditions: Bleed, Incinerate, or Poison.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bag of Tricks',
            text: 'Bag of Tricks: Before damage is dealt, the defender gains 1 of the following special conditions: Bleed, Incinerate, or Poison.',
          },
        ],
      },
      {
        name: 'Night of the Goblin',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, if it dealt damage, the defender gains the Poison and Incinerate special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Oscorp Weaponry (Affiliation: Spider-Foes)',
        type: 'Leadership',
        text: "Once per Turn, while an allied character is attacking, during the Modify Opponent's Dice step, it may reroll 1 opposing defense die.",
      },
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Trick or Treat',
        type: 'Reactive',
        cost: 3,
        text: 'When an enemy character ends an Advance or is Placed within Range 4 of this character, this character may use this superpower. Choose an interactive terrain feature of Size 3 or less within Range 2 of that enemy character. Destroy the chosen terrain feature. That enemy character suffers a collision as if the chosen terrain feature had collided with it.',
      },
      {
        name: 'Archnemesis (Peter Parker)',
        type: 'Passive',
        text: "When attacking Peter Parker, this character may modify or reroll [Failure] results and may reroll any number of attack dice. At the start of this character's Activation, if there is a non-Dazed enemy Peter Parker within Range 3 of this character, this character's first action must be an attack action targeting that Peter Parker, if possible.",
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      defence: {
        physical: 3,
        mystic: 5,
      },
      attacks: [
        {
          name: 'Pumpkin Bombs',
          range: 4,
          damage: 6,
          cost: 0,
          type: 'Physical',
          desc: [
            "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
            'After this attack is resolved, this character gains power equal to the damage dealt.',
            '[Wildcard] Bag of Tricks: Before damage is dealt, the defender gains 1 of the following special conditions: Bleed, Incinerate, or Poison.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Bag of Tricks',
              text: 'Bag of Tricks: Before damage is dealt, the defender gains 1 of the following special conditions: Bleed, Incinerate, or Poison.',
            },
          ],
        },
        {
          name: 'Night of the Goblin',
          range: 3,
          damage: 7,
          cost: 3,
          type: 'Physical',
          desc: [
            "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
            'After this attack is resolved, if it dealt damage, the defender gains the Poison and Incinerate special conditions.',
          ],
        },
      ],
      superpowers: [
        {
          name: 'Oscorp Weaponry (Affiliation: Spider-Foes)',
          type: 'Leadership',
          text: "Once per Turn, while an allied character is attacking, during the Modify Opponent's Dice step, it may reroll 1 opposing defense die.",
        },
        {
          name: 'Glider Ram',
          type: 'Active',
          cost: 3,
          text: 'This character is Thrown Medium. It does not suffer damage if it collides with another character or terrain feature. This superpower may be used only once per Turn.',
        },
        {
          name: 'Archnemesis (Peter Parker)',
          type: 'Passive',
          text: "When attacking Peter Parker, this character may modify or reroll [Failure] results and may reroll any number of attack dice. At the start of this character's Activation, if there is a non-Dazed enemy Peter Parker within Range 3 of this character, this character's first action must be an attack action targeting that Peter Parker, if possible.",
        },
        {
          name: 'Unstable Psyche',
          type: 'Passive',
          text: 'This character cannot Interact with or hold objective tokens. During the Power Phase, roll 5 dice. For each [Crit], [Wildcard], and [Hit] rolled, this character gains 1 power.',
        },
        {
          name: 'Flight',
          type: 'Passive',
        },
      ],
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/green.webp',
    imageFocus: {
      x: 38.2,
      y: 48.1,
      zoom: 0.95,
      fill: '#000',
    },
    expansion: 'CP21',
  },
  {
    index: 'doctor-strange',
    name: 'Doctor Strange',
    alias: 'Stephen Vincent Strange',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Convocation', 'Defenders', 'Midnight Sons'],
    attacks: [
      {
        name: 'Bolts of Bedevilment',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if it dealt damage, this character may Push the defender Short.',
          "[Block] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Crimson Bands of Cyttorak',
        range: 3,
        damage: 6,
        cost: 4,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, the defender gains the Stagger special condition.',
          '[Crit] [Wildcard] [Hit] Mystic Binding: After this attack is resolved, instead of inflicting the Stagger special condition, if the defender does not have an Activated token, this character may give it an Activated token.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Mystic Binding',
            text: 'Mystic Binding: After this attack is resolved, instead of inflicting the Stagger special condition, if the defender does not have an Activated token, this character may give it an Activated token.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Judgment of the Vishanti (Affiliation: Defenders)',
        type: 'Leadership',
        text: 'Once per Turn, after an attack made by an allied character is resolved, if that attack dealt damage or if the defender has a Threat of 5 or more, the attacking character may use this Leadership ability. If they do, the defender gains the Hex special condition.',
      },
      {
        name: "Oshtur's Refuge",
        type: 'Active',
        cost: 3,
        text: 'Remove up to 3 damage from this character or an allied character within Range 3. This superpower can be used only once per Turn.',
      },
      {
        name: "Hoggoth's Hoary Wisdom",
        type: 'Reactive',
        cost: 2,
        text: 'When this character or an allied character within Range 3 is targeted by an attack or would make a dodge roll, this character may use this superpower. This character adds 2 dice to the defense or dodge roll.',
      },
      {
        name: 'Eye of Agamotto',
        type: 'Passive',
        text: 'This character can modify and reroll [Failure] results. When this character is attacking, defending, or dodging, it may reroll all of its dice.',
      },
      {
        name: 'Shield of the Seraphim',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Block].',
      },
      {
        name: 'Flight, Gem Bearer [Soul, Time]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CP23-1.webp',
    imageFocus: {
      x: 38,
      y: 40,
      zoom: 1,
    },
    expansion: 'CP23',
  },
  {
    index: 'wong',
    name: 'Wong',
    alias: 'Wong',
    statistics: {
      health: 4,
      speed: 'M',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Convocation', 'Defenders', 'Midnight Sons'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Faithful Assistant',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 3 of this character. It gains 1 power. A character can be affected by this superpower only once per Round.',
      },
      {
        name: 'Meditate',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 1 power.',
      },
      {
        name: "The Vishanti's Blessing",
        type: 'Active',
        cost: 1,
        text: 'Action: This character or an allied character within Range 3 of this character removes up to 2 damage or 1 special condition. A character can be affected by this superpower only once per Round.',
      },
      {
        name: 'Servant to the Sorcerer Supreme',
        type: 'Passive',
        text: 'While within Range 3 of an allied Stephen Vincent Strange, this character adds 1 die to its defense rolls.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Wong-Gallery-images_Background.webp',
    expansion: 'CP23',
  },
  {
    index: 'black-widow-agent-of-shield',
    name: 'Black Widow, Agent of S.H.I.E.L.D.',
    alias: 'Natasha Romanoff',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Automatic Pistol',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'Rapid Fire: After this attack is resolved, this character may make an additional Automatic Pistol attack. This additional attack must target the original defender. The additional attack does not have the Rapid Fire special rule.',
        ],
      },
      {
        name: 'Tear Gas',
        range: 'A2',
        damage: 4,
        cost: 2,
        type: 'Physical',
        desc: [
          'The defender does not gain power for damage dealt by this attack.',
          'After each attack is resolved, the defender gains the Poison special condition.',
        ],
      },
      {
        name: "Widow's Kiss",
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          'Add 1 die to this attack roll for each special condition the defender has.',
          '[Wildcard] Push: Before damage is dealt, this character may Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, this character may Push the defender Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Interrogate',
        type: 'Reactive',
        cost: 3,
        text: 'At the start of the Cleanup Phase, if this character is within Range 2 of 1 or more Dazed enemy characters, it may use this superpower. Its controlling player increases the amount of VPs they score from Crisis Cards during this Cleanup Phase by 1.',
      },
      {
        name: 'Parting Shot',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, it may use this superpower. The attacking character suffers 1 damage. This character may Advance Away from the attacking character Short.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP24_BlackWidow.jpg',
    imageFocus: {
      x: 51,
      y: 47.9,
      zoom: 1.17,
    },
    expansion: 'CP24',
  },
  {
    index: 'hawkeye',
    name: 'Hawkeye',
    alias: 'Clinton Barton',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['Avengers', 'Defenders', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Arrow Shot',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Full Quiver: After this attack is resolved, the defender gains 1 of the following special conditions: Bleed, Poison, Shock, or Slow.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Full Quiver',
            text: 'Full Quiver: After this attack is resolved, the defender gains 1 of the following special conditions: Bleed, Poison, Shock, or Slow.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hook Arrow',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Trick Shot',
        type: 'Active',
        cost: 1,
        text: 'The next Arrow Shot attack this character makes ignores LOS, and the defender does not benefit from Cover.',
      },
      {
        name: 'Fast Draw',
        type: 'Reactive',
        cost: 1,
        text: 'When this character is targeted by an attack, if the attacker is not within Range 3 of this character, this character may use this superpower. This character immediately makes an Arrow Shot attack targeting the attacking character.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'images/home/CP24_Hawkeye.jpg',
    imageFocus: {
      x: 47.6,
      y: 46.7,
      zoom: 1.13,
    },
    expansion: 'CP24',
  },
  {
    index: 'thanos-the-mad-titan',
    name: 'Thanos, The Mad Titan',
    alias: 'Thanos',
    statistics: {
      health: 8,
      speed: 'M',
      height: 3,
      points: 6,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Black Order'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Hit] Throw: Before damage is dealt, this character may Throw the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, this character may Throw the defender Away Short.',
          },
        ],
      },
      {
        name: 'Cosmic Blast',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'When creating the dice pool for this attack, this character may spend up to 3 power. Add 1 die to this attack roll for each power spent in this way.',
          "[Wildcard] Titan's Will: After this attack is resolved, Push the defender Away Short. The Pushed character gains the Slow special condition.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: "Titan's Will",
            text: "Titan's Will: After this attack is resolved, Push the defender Away Short. The Pushed character gains the Slow special condition.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "Death's Agenda (Affiliation: Black Order)",
        type: 'Leadership',
        text: "When an enemy non-Grunt character is KO'd, this character's controlling player scores 1 VP. Additionally, this character may use the Active or Reactive superpowers of Infinity Gems without paying the power Cost.",
      },
      {
        name: 'Cosmic Portal',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 4 of this character. Place the chosen character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: "Death's Decree",
        type: 'Reactive',
        cost: 2,
        text: 'When another allied character within Range 4 of this character makes an attack, during the Create Attack Dice Pool step, this character may use this superpower. If the attacker is Healthy, it adds 2 dice to its attack roll. If the attacker is Injured, it adds 4 dice to its attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Being of Immeasurable Power',
        type: 'Passive',
        text: 'When this character would suffer 1 or more damage from an enemy effect, reduce the amount of damage suffered by 1. Additionally, this character may have 2 Infinity Gems rather than the normally allowed 1.',
      },
      {
        name: 'Gem Bearer [Mind, Power, Reality, Soul, Space, Time], Immunity [Stun], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 9,
      },
      superpowers: [
        {
          name: "Death's Agenda (Affiliation: Black Order)",
          type: 'Leadership',
          text: "When an enemy non-Grunt character is KO'd, this character's controlling player scores 1 VP. Additionally, this character may use the Active or Reactive superpowers of Infinity Gems without paying the power Cost.",
        },
        {
          name: "Death's Decree",
          type: 'Reactive',
          cost: 2,
          text: 'When another allied character within Range 4 of this character makes an attack, during the Create Attack Dice Pool step, this character may use this superpower. If the attacker is Healthy, it adds 2 dice to its attack roll. If the attacker is Injured, it adds 4 dice to its attack roll. This superpower can be used only once per Turn.',
        },
        {
          name: 'Being of Immeasurable Power',
          type: 'Passive',
          text: 'When this character would suffer 1 or more damage from an enemy effect, reduce the amount of damage suffered by 1. Additionally, this character may have 2 Infinity Gems rather than the normally allowed 1.',
        },
        {
          name: 'Gem Bearer [Mind, Power, Reality, Soul, Space, Time], Immunity [Stun], Peerless',
          type: 'Passive',
        },
      ],
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Thanos_Legal.webp',
    imageFocus: {
      x: 50,
      y: 52,
      zoom: 1.04,
      pan: 45,
    },
    expansion: 'CP25',
  },
  {
    index: 'wasp',
    name: 'Wasp',
    alias: 'Janet Van Dyne',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Avengers'],
    attacks: [
      {
        name: 'Size-Changing Smack Down',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, this character may transform into Wasp (Tiny). If it transforms, it drops all Civilian objective tokens it is holding before transforming.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Change Size',
        type: 'Active',
        cost: 1,
        text: 'This character drops all Civilian objective tokens it is holding, then transforms into Wasp (Tiny). The Change Size superpower can be used only once per Turn.',
      },
      {
        name: 'Pym Discs',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 3 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Pym Particle Control',
        type: 'Reactive',
        cost: 1,
        text: 'When this character is targeted by an enemy attack or would suffer a collision, it may use this superpower. This character drops all Civilian objective tokens it is holding then transforms into Wasp (Tiny) before the attack or collision continues.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP26_Wasp.jpg',
    expansion: 'CP26',
  },
  {
    index: 'wasp-tiny',
    name: 'Wasp (Tiny)',
    alias: 'Janet Van Dyne',
    statistics: {
      health: 6,
      speed: 'L',
      height: 1,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Avengers'],
    attacks: [
      {
        name: 'Stinger Blast',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'The defender does not gain power for damage dealt by this attack.',
        ],
      },
      {
        name: "Wasp's Fury",
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          'After this attack is resolved, this character transforms into Wasp (Normal).',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Change Size',
        type: 'Active',
        cost: 1,
        text: 'This character transforms into Wasp (Normal). The Change Size superpower can be used only once per Turn.',
      },
      {
        name: 'Tiny Superhero',
        type: 'Passive',
        text: 'This character may reroll any number of its defense or dodge dice. Additionally, this character cannot hold Civilian objective tokens.',
      },
      {
        name: 'Flight, Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP26_Wasp.jpg',
    expansion: 'CP26',
  },
  {
    index: 'ant-man',
    name: 'Ant-Man',
    alias: 'Scott Lang',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Mighty Avengers'],
    attacks: [
      {
        name: 'Pym Particle Punch',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, this character may transform into Ant-Man (Tiny). If it transforms, it drops all Civilian objective tokens it is holding before transforming.',
        ],
      },
      {
        name: 'Bullet Ant Barrage',
        range: 'B3',
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'After each attack is resolved, if it dealt damage, the defender gains the Poison and Stun special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Change Size',
        type: 'Active',
        cost: 1,
        text: 'This character drops all Civilian objective tokens it is holding, then transforms into Ant-Man (Tiny). The Change Size superpower can be used only once per Turn.',
      },
      {
        name: 'Pym Particle Control',
        type: 'Reactive',
        cost: 1,
        text: 'When this character is targeted by an enemy attack or would suffer a collision, it may use this superpower. This character drops all Civilian objective tokens it is holding, then transforms into Ant-Man (Tiny) before the attack or collision continues.',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP26_AntMan.jpg',
    expansion: 'CP26',
  },
  {
    index: 'ant-man-tiny',
    name: 'Ant-Man (Tiny)',
    alias: 'Scott Lang',
    statistics: {
      health: 6,
      speed: 'S',
      height: 1,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Mighty Avengers'],
    attacks: [
      {
        name: 'Ant-Sized Uppercut',
        range: 1,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, this character transforms into Ant-Man (Normal).',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Change Size',
        type: 'Active',
        cost: 1,
        text: 'This character transforms into Ant-Man (Normal). The Change Size superpower can be used only once per Turn.',
      },
      {
        name: 'Hitch a Ride',
        type: 'Active',
        cost: 0,
        text: 'This character drops all objective tokens it is holding. Then, Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Tiny Superhero',
        type: 'Passive',
        text: 'This character may reroll any number of its defense or dodge dice. Additionally, this character cannot hold Civilian objective tokens.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP26_AntMan.jpg',
    expansion: 'CP26',
  },
  {
    index: 'ghost-rider',
    name: 'Ghost Rider',
    alias: 'Johnathon Blaze',
    statistics: {
      health: 8,
      speed: 'M',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Defenders', 'Midnight Sons', 'Thunderbolts'],
    attacks: [
      {
        name: 'Chains of Damnation',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Hex: After this attack is resolved, the defender gains the Hex special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Hex',
            text: 'Hex: After this attack is resolved, the defender gains the Hex special condition.',
          },
        ],
      },
      {
        name: 'Flames of Hell',
        range: 'B3',
        damage: 5,
        cost: 2,
        type: 'Energy',
        desc: [
          'If this attack deals damage, after this attack is resolved, the defender gains the Incinerate special condition.',
        ],
      },
      {
        name: 'Penance Stare',
        range: 3,
        damage: 5,
        cost: 5,
        type: 'Mystic',
        desc: [
          'Add dice to the attack roll equal to the amount of power the defender has, to a maximum of 5.',
          'Instead of gaining power for the damage dealt by this attack, the defender loses 1 power for each damage dealt.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hell on Wheels',
        type: 'Active',
        cost: 3,
        text: 'Advance this character Long. This superpower can be used only once per Turn.',
      },
      {
        name: "Wicked's Judgment",
        type: 'Reactive',
        cost: 2,
        text: 'After an attack made by a character within Range 3 of this character is resolved, if that attack targeted another allied character, this character may use this superpower. The attacking character suffers 1 damage for each [Crit] in its attack roll.',
      },
      {
        name: 'Spirit of Vengeance',
        type: 'Passive',
        text: 'After an attack targeting another allied character is resolved, if it dealt damage, this character gains 1 power.',
      },
      {
        name: 'Immunity [Bleed, Hex, Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/02/CP220-Product-Image.webp',
    imageFocus: {
      x: 69.8,
      y: 73,
      zoom: 2.11,
    },
    expansion: 'CP27',
  },
  {
    index: 'enchantress',
    name: 'Enchantress',
    alias: 'Amora',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 5,
    },

    affiliation: ['Asgard', 'Cabal'],
    attacks: [
      {
        name: 'Spurned Affection',
        range: 'B3',
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Enthrall',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Mystic',
        desc: [
          '[Wildcard] Slow: After this attack is resolved, the defender gains the Slow special condition.',
          '[Wildcard] [Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
          '[Wildcard] [Wildcard] [Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After this attack is resolved, the defender gains the Slow special condition.',
          },
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
          {
            wildcardcost: '3',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "Amora's Kiss",
        type: 'Active',
        cost: 3,
        text: 'Action: Choose an enemy character within Range 1 of this character. Move 1 objective token the chosen character is holding to this character. This character is now holding that token. This character cannot hold more tokens than the Crisis specifies.',
      },
      {
        name: 'Hel Hath No Fury. . .',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 2 or less within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: "Siren's Call",
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3 and Advance that character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Enchanting',
        type: 'Passive',
        text: "When an enemy character targets this character with an attack, it may use its Mystic Defense regardless of the attack's type unless the attacking character pays 2 power.",
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'images/home/CP28_Enchantress.jpg',
    imageFocus: {
      x: 48.6,
      y: 49.1,
      zoom: 1.1,
    },
    expansion: 'CP28',
  },
  {
    index: 'angela',
    name: 'Angela',
    alias: 'Aldrif Odinsdottir',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['A-Force', 'Asgard', 'Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Xiphos,the Sword of the Stars',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, Place this character within Range 2 of the defender.',
        ],
      },
      {
        name: 'Blades of Ichor',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
        ],
      },
      {
        name: "Heven's Wrath",
        range: 3,
        damage: 5,
        cost: 4,
        type: 'Physical',
        desc: [
          "Add dice to the attack roll equal to the defender's Threat.",
          '[Crit] [Wildcard] [Hit] Cleave: After this attack is resolved, this character may make an attack that has a power cost of 0.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Cleave',
            text: 'Cleave: After this attack is resolved, this character may make an attack that has a power cost of 0.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "Odinsdottir's Might",
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Angelic Assassin',
        type: 'Reactive',
        cost: 2,
        text: "If this character Dazes or KO's an enemy character with an attack during its Activation, after that attack is resolved, this character may use this superpower. This character immediately Advances Short, then makes a Xiphos, the Sword of the Stars attack. This superpower can be used only once per Turn.",
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Living Ribbons',
        type: 'Passive',
        text: "While an enemy character is Advancing or Climbing, it cannot Place the Movement Tool overlapping this character's base. Enemy characters cannot reroll or modify attack dice when targeting this character with attacks.",
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'images/home/CP28_Angela.jpg',
    imageFocus: {
      x: 46.1,
      y: 46.7,
      zoom: 1.13,
    },
    expansion: 'CP28',
  },
  {
    index: 'kingpin',
    name: 'Kingpin',
    alias: 'Wilson Fisk',
    statistics: {
      health: 7,
      speed: 'S',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Headbutt',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Cane Laser',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'This attack ignores LOS, and the defender does not benefit from Cover.',
        ],
      },
      {
        name: 'Hail to the King',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 3 or less, this character may Throw it Short.',
          'After this attack is resolved, the defender gains the Stagger special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Illicit Network (Affiliation: Criminal Syndicate)',
        type: 'Leadership',
        text: "Once per Turn, at any time during an allied character's Activation, it may spend 2 power to use this Leadership Ability. Move 1 Asset or Civilian token being held by the active character to another allied character within Range 3. A character cannot hold more tokens than allowed by the Crisis due to this Leadership Ability. Additionally, each Healthy non-Grunt allied character Contesting a Secure objective token counts as 2 Healthy characters when determining who is Securing the objective token.",
      },
      {
        name: 'Street-Level Negotiations',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Intense Physical Conditioning',
        type: 'Reactive',
        cost: 1,
        text: 'If this character would suffer damage, it may use this superpower. Reduce the amount of damage suffered by 1.',
      },
      {
        name: 'Solid Frame',
        type: 'Passive',
        text: 'This character does not suffer damage from collisions with other characters.',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Kingpin_Portrait_wide2.webp',
    imageFocus: {
      x: 54.8,
      y: 50,
      zoom: 2.1,
      pan: 50,
    },
    expansion: 'CP29',
  },
  {
    index: 'daredevil',
    name: 'Daredevil',
    alias: 'Matt Murdock',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Defenders', 'Web Warriors'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Baton Hook',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'This attack ignores LOS and the Stealth Passive superpower, and the defender does not benefit from Cover.',
          '[Hit] Pull: After this attack is resolved, if the defender is Size 2 or less, This character may Push it Toward this character Short.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pull',
            text: 'Pull: After this attack is resolved, if the defender is Size 2 or less, This character may Push it Toward this character Short.',
          },
        ],
      },
      {
        name: "Devil's Deliverance",
        range: 'A2',
        damage: 6,
        cost: 5,
        type: 'Physical',
        desc: [
          'This attack adds 1 die to each of its attack rolls for each non-Dazed enemy character within Range 2 of this character when this attack was chosen.',
          'After each attack is resolved, Push the defender Away Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Marvel Knights (Affiliation: Defenders)',
        type: 'Leadership',
        text: 'Once per Turn, an allied character may reroll a number of its attack dice equal to the number of enemy characters within Range 2 of itself.',
      },
      {
        name: 'Man Without Fear',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, this character may use this superpower. This character Advances Toward the attacker Short. Then, if the attacker is within Range 2, this character may make a Strike attack targeting it.',
      },
      {
        name: 'Radar Sense',
        type: 'Passive',
        text: 'When defending against Physical or Energy attacks, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
      superpowers: [
        {
          name: 'Marvel Knights (Affiliation: Defenders)',
          type: 'Leadership',
          text: 'Once per Turn, an allied character may reroll a number of its attack dice equal to the number of enemy characters within Range 2 of itself.',
        },
        {
          name: "Devil of Hell's Kitchen",
          type: 'Active',
          cost: 2,
          text: 'This character may make an attack with a power cost of 0. After the attack is resolved, if the attack roll contains any [Failure] results, this character suffers 1 damage. This superpower can be used only once per Turn.',
        },
        {
          name: 'Radar Sense',
          type: 'Passive',
          text: 'When defending against Physical or Energy attacks, this character adds Blanks in its defense roll to its total successes.',
        },
        {
          name: 'Wall Crawler',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'images/home/CP30_DareDevil.jpg',
    imageFocus: {
      x: 51.1,
      y: 47.9,
      zoom: 1.1,
    },
    expansion: 'CP30',
  },
  {
    index: 'bullseye',
    name: 'Bullseye',
    alias: 'Benjamin Poindexter',
    statistics: {
      health: 4,
      speed: 'M',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Throwing Knife',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'The defender does not benefit from Cover.',
          '[Wildcard] Bleed: After this attack is resolved, the target character gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the target character gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Pin Cushion',
        range: 4,
        damage: 5,
        cost: 4,
        type: 'Physical',
        desc: [
          'The defender does not benefit from Cover.',
          'After this attack is resolved, the defender gains the Bleed special condition.',
          'Rapid Fire: After this attack is resolved, this character may make an additional Pin Cushion attack without paying the power cost. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'I Never Miss',
        type: 'Reactive',
        cost: 1,
        text: 'After an attack made by this character is resolved, if no damage was dealt as a result of that attack, this character may use this superpower. The defender suffers 1 damage.',
      },
      {
        name: 'Parting Shot',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, this character may use this superpower. The attacking character suffers 1 damage. This character may Advance Away from the attacking character Short.',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP30_Bullseye.jpg',
    imageFocus: {
      x: 50,
      y: 46.7,
      zoom: 1.1,
    },
    expansion: 'CP30',
  },
  {
    index: 'taskmaster',
    name: 'Taskmaster',
    alias: 'Anthony Masters',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Hydra', 'S.H.I.E.L.D.', 'Thunderbolts'],
    attacks: [
      {
        name: 'Sword Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Shield Throw',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          '[Wildcard] Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This attack must target another character within Range 3 of the original defender, may be any distance from this character, and does not have the Ricochet special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Ricochet',
            text: 'Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This attack must target another character within Range 3 of the original defender, may be any distance from this character, and does not have the Ricochet special rule.',
          },
        ],
      },
      {
        name: 'Mnemonic Technique',
        range: 2,
        damage: 4,
        cost: 2,
        type: 'Physical',
        desc: [
          "Add dice to the attack roll equal to the defender's Physical Defense.",
          'The defender cannot modify or reroll dice in the defense roll during this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Photographic Reflexes',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, this character may use this superpower. If the attacker is within Range 3, roll 4 dice. Deal 1 damage to the attacker for each [Crit] and each [Wildcard] rolled. If the attacker has already targeted this character with an attack this turn, roll 6 dice instead of 4.',
      },
      {
        name: 'Intuitive Pattern Recognition',
        type: 'Passive',
        text: 'If an enemy character targets this character with an attack and has already targeted this character with an attack this turn, add 2 dice to the defense roll.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Rogue Agent',
        type: 'Passive',
        text: 'One character with Rogue Agent counts as an affiliated character during Squad building.',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP32_Taskmaster.jpg',
    imageFocus: {
      x: 46.2,
      y: 47.5,
      zoom: 1.1,
    },
    expansion: 'CP32',
  },
  {
    index: 'punisher',
    name: 'Punisher',
    alias: 'Frank Castle',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Defenders', 'Thunderbolts'],
    attacks: [
      {
        name: 'Hip Fire',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'Rapid Fire: After this attack is resolved, this character may make 1 additional Hip Fire attack. This additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
      },
      {
        name: 'Aimed Shot',
        range: 5,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          'After this attack is resolved, if it dealt damage, the defender gains the Stun and Slow special conditions.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'No More Second Chances',
        type: 'Active',
        cost: 0,
        text: 'Remove up to 3 Punishment tokens from this character. During the next attack made by this character this Turn, add 1 die to its attack roll for each Punishment token removed. This superpower can be used only once per Turn.',
      },
      {
        name: 'Spec Ops Training',
        type: 'Active',
        cost: 2,
        text: 'Advance this character Short. This superpower can be used only once per turn.',
      },
      {
        name: 'War Zone',
        type: 'Active',
        cost: 3,
        text: 'Action: Choose an interactive terrain feature of Size 3 or less within Range 4. Enemy characters within Range 1 of the chosen terrain feature suffer 2 damage. Then the chosen terrain feature is destroyed and removed from the battlefield. This superpower can be used only once per Turn.',
      },
      {
        name: 'The Fallen',
        type: 'Passive',
        text: "When another allied character is Dazed or KO'd by an enemy effect, after the effect is resolved, this character gains a Punishment token. This character can have a maximum of 3 Punishment tokens at any time.",
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP32_Punisher.jpg',
    imageFocus: {
      x: 43.8,
      y: 46.7,
      zoom: 1.1,
    },
    expansion: 'CP32',
  },
  {
    index: 'dormammu',
    name: 'Dormammu',
    alias: 'Dormammu',
    statistics: {
      health: 10,
      speed: 'M',
      height: 5,
      points: 8,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 5,
    },

    affiliation: ['Dark Dimension'],
    attacks: [
      {
        name: 'Shadow Bolt',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          '[Failure] Sap Power: Before damage is dealt, the defender loses 1 power for each [Failure] in the attack roll, and this character gains that amount of power.',
          '[Failure] Hex: After this attack is resolved, the defender gains the Hex special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Failure] in the attack roll, and this character gains that amount of power.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Hex',
            text: 'Hex: After this attack is resolved, the defender gains the Hex special condition.',
          },
        ],
      },
      {
        name: 'Incantation of Obliteration',
        range: 3,
        damage: 8,
        cost: 5,
        type: 'Mystic',
        desc: [
          '[Crit] [Wildcard] [Hit] [Failure] Dark Miasma: After this attack is resolved, this character may make an additional Incantation of Obliteration attack without paying the power cost. The additional attack must target a character within Range 2 of the defender that has not been targeted by Incantation of Obliteration this Round.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Dark Miasma',
            text: 'Dark Miasma: After this attack is resolved, this character may make an additional Incantation of Obliteration attack without paying the power cost. The additional attack must target a character within Range 2 of the defender that has not been targeted by Incantation of Obliteration this Round.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Flames of the Faltine (Affiliation: Dark Dimension)',
        type: 'Leadership',
        text: 'If Dormammu is included in a Squad, that Squad is affiliated with Dark Dimension and must use this Leadership. This character and each other character you control gains 1 additional power during the Power Phase. During the Cleanup Phase, if another allied character has 5 or more power, it suffers 1 damage.',
      },
      {
        name: 'Not of This Dimension',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Feel the Power of Darkness!',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, it may use this superpower. The attacking character gains the Hex special condition and is Pushed Away from this character Short. If the attacking character already had the Hex special condition, it gains the Incinerate special condition.',
      },
      {
        name: 'Master of the Realm of Darkness',
        type: 'Passive',
        text: "When this character suffers damage from an enemy effect, it gains 1 power instead of power equal to the damage suffered. When another allied character is damaged by an enemy effect or by Flames of the Faltine, this character gains 1 power. Additionally, when attacking, at the end of the Modify Dice step, add 1 [Failure] result to this character's roll for each [Failure] in the defense roll. When attacking, this character adds [Failure] results in its roll to its total successes.",
      },
      {
        name: 'Flight, Immunity [Bleed, Incinerate, Stagger], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 12,
      },
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Dormammu_FB-1.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 52,
    },
    expansion: 'CP33',
  },
  {
    index: 'black-bolt',
    name: 'Black Bolt',
    alias: 'Blackagar Boltagon',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Inhumans'],
    attacks: [
      {
        name: 'Energy Bolt',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Master Punch',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          'After this attack is resolved, if it dealt damage and the defender is Size 4 or less, this character may Throw it Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'King of the Inhumans (Affiliation: Inhumans)',
        type: 'Leadership',
        text: 'Once during each of your Turns, 1 allied character within Range 5 of an Activating character may spend 1 power at any time. If it does, the Activating character gains 1 power.',
      },
      {
        name: 'Anti-Graviton Field',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by an attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
      },
      {
        name: 'A King Serves His People',
        type: 'Reactive',
        cost: 1,
        text: 'When another allied character within Range 2 is targeted by an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Focus Power',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: 'Flight, Immunity [Poison], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 9,
      },
      attacks: [
        {
          name: 'Energy Bolt',
          range: 4,
          damage: 6,
          cost: 0,
          type: 'Energy',
          desc: [
            'After this attack is resolved, this character gains power equal to the damage dealt.',
            "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Pierce',
              text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
            },
          ],
        },
        {
          name: 'Master Punch',
          range: 3,
          damage: 7,
          cost: 3,
          type: 'Physical',
          desc: [
            'After this attack is resolved, Place this character within Range 1 of the defender.',
            'After this attack is resolved, if it dealt damage and the defender is Size 4 or less, this character may Throw it Short.',
          ],
        },
        {
          name: 'Whisper',
          range: 'B4',
          damage: 10,
          cost: 6,
          type: 'Energy',
          desc: [
            'After this attack is resolved, the defender gains the Stun special condition.',
            '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
            'After the Range Tool is placed for this attack, destroy all Size 2 or smaller interactive terrain features it overlaps.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Stagger',
              text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
            },
          ],
        },
      ],
      superpowers: [
        {
          name: 'King of the Inhumans (Affiliation: Inhumans)',
          type: 'Leadership',
          text: 'Once during each of your Turns, 1 allied character within Range 5 of an Activating character may spend 1 power at any time. If it does, the Activating character gains 1 power.',
        },
        {
          name: 'Anti-Graviton Field',
          type: 'Reactive',
          cost: 2,
          text: "When this character is targeted by an attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
        },
        {
          name: 'Focus Power',
          type: 'Passive',
          text: 'During the Power Phase, this character gains 1 additional power.',
        },
        {
          name: 'Inhuman',
          type: 'Passive',
          text: 'This character may reroll 1 die in its attack and defense rolls.',
        },
        {
          name: 'Flight, Immunity [Poison], Peerless',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Inhumans_Shot1_L.webp',
    imageFocus: {
      x: 50,
      y: 43,
      zoom: 2.09,
      pan: 43,
    },
    expansion: 'CP34',
  },
  {
    index: 'medusa',
    name: 'Medusa',
    alias: 'Medusalith Amaquelin-Boltagon',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Inhumans'],
    attacks: [
      {
        name: 'Braid Bash',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Short.',
          '[Crit] [Wildcard] Flurry: After this attack is resolved, this character may make a Braid Bash attack. This additional attack does not have the Flurry special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Flurry',
            text: 'Flurry: After this attack is resolved, this character may make a Braid Bash attack. This additional attack does not have the Flurry special rule.',
          },
        ],
      },
      {
        name: 'Split Ends',
        range: 'A2',
        damage: 7,
        cost: 6,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 3 or less, Place it within Range 1 of this character.',
          '[Wildcard] Bleed: After each attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After each attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hair Flip',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character of Size 3 or less within Range 3 and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Royal Decree',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 2. Place this character within Range 1 of the chosen character or Place the chosen character within Range 1 of this character. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: 'Living Strands',
        type: 'Passive',
        text: "When Advancing or Climbing, enemy characters cannot Place the movement tool overlapping this character's base. Additionally, enemy characters cannot modify attack dice when targeting this character with attacks.",
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Inhumans_Shot2_L.webp',
    imageFocus: {
      x: 50,
      y: 45.7,
      zoom: 1.62,
      pan: 30,
    },
    expansion: 'CP34',
  },
  {
    index: 'crystal',
    name: 'Crystal',
    alias: 'Crystal Amaquelin',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Inhumans'],
    attacks: [
      {
        name: 'Earth-Shaker',
        range: 'A1',
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Stun: After each attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After each attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Hurricane Blast',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Hydrokinesis',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Slow: After this attack is resolved, the defender gains the Slow special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After this attack is resolved, the defender gains the Slow special condition.',
          },
        ],
      },
      {
        name: 'Volcanic Surge',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Elemental Onslaught',
        type: 'Reactive',
        cost: 4,
        text: 'After an attack made by this character during its Activation is resolved, it may use this superpower. This character makes an attack action and must choose an attack it has not used yet this Activation. This superpower can be used only once per Turn.',
      },
      {
        name: 'Elemental Empowerment',
        type: 'Passive',
        text: 'Enemy characters making a Shake action while within Range 3 of this character may not remove the Incinerate, Slow, or Stun special conditions.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: 'Flight, Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Inhumans_Shot4_L.webp',
    imageFocus: {
      x: 50,
      y: 57.4,
      zoom: 1.45,
      pan: 54,
    },
    expansion: 'CP35',
  },
  {
    index: 'lockjaw',
    name: 'Lockjaw',
    alias: 'LockJaw',
    statistics: {
      health: 6,
      speed: 'S',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Inhumans'],
    attacks: [
      {
        name: 'Bite',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Drop It!',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 3 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Inter-Dimensional Bloodhound',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character. Allied characters roll 1 additional attack die when targeting the chosen character with attacks this Round.',
      },
      {
        name: 'Teleport',
        type: 'Active',
        cost: 2,
        text: 'Action: Choose this character or another allied character within Range 3 and Place it within Range 3 of its current position. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: "Who's a Good Boy?",
        type: 'Passive',
        text: "At the start of each of this character's Activations, if there is another allied character within Range 2 of it, this character gains 3 power.",
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Inhumans_Shot5_L.webp',
    imageFocus: {
      x: 50,
      y: 51.7,
      zoom: 1.62,
      pan: 67,
    },
    expansion: 'CP35',
  },
  {
    index: 'amazing-spider-man',
    name: 'Amazing Spider-Man',
    alias: 'Peter Parker',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Defenders', 'Web Warriors'],
    attacks: [
      {
        name: 'Spider Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Crit] [Wildcard] Momentum: After this attack is resolved, choose another enemy character within Range 2 of the defender. Place this character within Range 1 of the chosen character. The chosen character suffers a collision as if this character were Thrown into them.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Momentum',
            text: 'Momentum: After this attack is resolved, choose another enemy character within Range 2 of the defender. Place this character within Range 1 of the chosen character. The chosen character suffers a collision as if this character were Thrown into them.',
          },
        ],
      },
      {
        name: 'Whatever a Spider Can',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] Catch!: After this attack is resolved, you may choose an interactive terrain feature of Size 2 or less within Range 3 of this character and destroy it. The defender suffers a collision as if the terrain feature were Thrown into it.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Catch!',
            text: 'Catch!: After this attack is resolved, you may choose an interactive terrain feature of Size 2 or less within Range 3 of this character and destroy it. The defender suffers a collision as if the terrain feature were Thrown into it.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Friendly Neighborhood Spider-Team (Affiliation: Web Warriors)',
        type: 'Leadership',
        text: "Once per Turn, during an allied character's Activation, it may spend 1 power and choose an enemy character within Range 2. The chosen character gains the Slow special condition. If the chosen character already had the Slow special condition, Place it within Range 1 of its current position and remove the Slow special condition.",
      },
      {
        name: 'Web Swing',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 3 of its current position. The next time it makes a Spider Strike this Turn, add 2 dice to the attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Witty Banter',
        type: 'Reactive',
        cost: 1,
        text: "If an enemy character within Range 3 of this character is attacking an allied character, this character may use this superpower during the Modify Opponent's Dice step. This character may reroll 1 die in the attack roll.",
      },
      {
        name: 'Mastered Spider-Sense',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Crit]. Additionally, this character may reroll any number of its defense or dodge dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/AmazingSpider-Man_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 54,
    },
    expansion: 'CP37',
  },
  {
    index: 'black-cat',
    name: 'Black Cat',
    alias: 'Felicia Hardy',
    statistics: {
      health: 5,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: [
      'A-Force',
      'Criminal Syndicate',
      'Midnight Sons',
      'Web Warriors',
      'Spider-Foes',
    ],
    attacks: [
      {
        name: 'Cat Claws',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if it dealt damage, the defender gains the Bleed special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Troublemaker',
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Physical',
        desc: [
          'If this attack would deal 1 or more damage, it deals 1 damage instead.',
          'After this attack is resolved, the defender gains the Stagger special condition.',
          '[Wildcard] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Grappling Hook',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Master Cat Burglar',
        type: 'Active',
        cost: 3,
        text: 'Action: Choose an enemy character within Range 1 of this character. Move 1 Asset or Civilian token the chosen character is holding to this character. This character is now holding that token. This character may not hold more tokens than the Crisis specifies.',
      },
      {
        name: 'Bad Luck',
        type: 'Passive',
        text: 'When targeting this character with attacks, enemy characters cannot modify their attack dice and they do not roll additional dice for [Crit] results in their attack rolls.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
        text: 'Characters must be within Range 3 of this character to target it with attacks.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/BlackCat_FB.webp',
    imageFocus: {
      x: 50,
      y: 54.4,
      zoom: 1.36,
      pan: 61,
    },
    expansion: 'CP37',
  },
  {
    index: 'captain-america-sam-wilson',
    name: 'Captain America',
    alias: 'Sam Wilson',
    statistics: {
      health: 5,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Mighty Avengers'],
    attacks: [
      {
        name: 'Shield Throw',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          'After this attack is resolved, if it dealt damage and the defender is Size 2 or less, this character may Push it Away Short.',
          '[Wildcard] Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This attack must target another character within Range 3 of the original defender and may be any distance from this character. This additional attack does not have the Ricochet special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Ricochet',
            text: 'Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This attack must target another character within Range 3 of the original defender and may be any distance from this character. This additional attack does not have the Ricochet special rule.',
          },
        ],
      },
      {
        name: 'Redwing Assault',
        range: 3,
        damage: 6,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage and the defender is Size 3 or less, this character may Throw it Away Short.',
          'After this attack is resolved, Place this character within Range 2 of its current position.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'All New, All Different (Affiliation: Avengers)',
        type: 'Leadership',
        text: "When an allied non-Grunt character is Dazed or KO'd by an enemy effect, choose another non-Dazed allied character. After the effect is resolved, the chosen character removes 1 damage, removes 1 special condition, and may Advance Short. A character can be affected by this Leadership ability only once per Round.",
      },
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Air Lift',
        type: 'Reactive',
        cost: 2,
        text: 'During its Activation, when this character begins a move action within Range 2 of another allied character of Size 2 or less, it may use this superpower. After this move action is resolved, Place that allied character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Vibranium Shield',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2021/09/FalconCap_FB.webp',
    imageFocus: {
      x: 50,
      y: 51.9,
      zoom: 1.04,
      pan: 54,
    },
    expansion: 'CP38',
  },
  {
    index: 'war-machine',
    name: 'War Machine',
    alias: 'James Rhodes',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Metal Storm',
        range: 'B3',
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After each attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After each attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After each attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Rocket Pods',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'Barrage: After this attack is resolved, this character may make an additional Rocket Pods attack. This attack must target another character within Range 2 of the original defender and does not have the Barrage special rule.',
        ],
      },
      {
        name: 'Empty the Clip',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'When rolling additional dice for [Crit] results during this attack, roll 2 additional dice instead of 1 for each [Crit] in the attack roll.',
          'After this attack is resolved, if the roll contains any [Crit] results, this character suffers 2 damage.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Reload',
        type: 'Active',
        cost: 3,
        text: 'Remove up to 2 damage from this character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Titanium Armor Plating',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2021/09/WarMachine_FB.webp',
    imageFocus: {
      x: 50,
      y: 51,
      zoom: 1.02,
      pan: 66,
    },
    expansion: 'CP38',
  },
  {
    index: 'she-hulk',
    name: 'She-Hulk',
    alias: 'Jennifer Walters',
    statistics: {
      health: 10,
      speed: 'M',
      height: 3,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Avengers', 'Mighty Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Sensational Uppercut',
        range: 2,
        damage: 7,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, the defender gains the Slow special condition.',
        ],
      },
      {
        name: 'The Defense Rests',
        range: 3,
        damage: 10,
        cost: 5,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Slow and Stun special conditions. If the defender already had the Slow special condition, it gains the Stagger special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Defenders of Arcadia (Affiliation: A-Force)',
        type: 'Leadership',
        text: 'When an allied character is damaged by an enemy effect, another allied character may gain 1 power. A character cannot gain more than 1 power from this Leadership ability per Turn.',
      },
      {
        name: 'Clear the Court',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Superior Weight Training',
        type: 'Active',
        cost: 3,
        text: 'During the next attack made by this character this Turn, add dice to the attack roll equal to the Size of the defender.',
      },
      {
        name: 'Legal Defense',
        type: 'Reactive',
        cost: 2,
        text: 'When an allied character within Range 2 of this character is targeted by an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Gamma Transfusion',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power. Additionally, after an attack targeting this character is resolved, if this character suffered damage, it may Advance Toward the attacker Short.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/She-Hulk2_FB.webp',
    imageFocus: {
      x: 50,
      y: 52.4,
      zoom: 1.05,
      pan: 47,
    },
    expansion: 'CP39',
  },
  {
    index: 'wolverine',
    name: 'Wolverine',
    alias: 'James Logan Howlett',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['Avengers', 'Defenders', 'Servants of the Apocalypse', 'Uncanny X-Men', 'X-Force'],
    attacks: [
      {
        name: 'Adamantium Slash',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Berserker Barrage',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'Before damage is dealt, Place this character within Range 1 of the defender.',
          'After this attack is resolved, if it dealt damage and if the defender is Size 3 or less, this character may Throw it Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'The Best at What I Do. . .',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. When making this attack, each [Wildcard] in the attack roll counts as 2 successes. This superpower can be used only once per Turn.',
      },
      {
        name: 'Adamantium Skeleton',
        type: 'Passive',
        text: 'When determining if this character can be Thrown or Pushed by an effect or special rule, or when it is colliding with another character or terrain feature, this character counts as Size 3.',
      },
      {
        name: 'Healing Factor [2], Immunity [Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      superpowers: [
        {
          name: 'The Best at What I Do. . .',
          type: 'Active',
          cost: 2,
          text: 'Action: This character immediately makes a move action followed by an attack action. When making this attack, each [Wildcard] in the attack roll counts as 2 successes. This superpower can be used only once per Turn.',
        },
        {
          name: 'Adamantium Skeleton',
          type: 'Passive',
          text: 'When determining if this character can be Thrown or Pushed by an effect or special rule, or when it is colliding with another character or terrain feature, this character counts as Size 3.',
        },
        {
          name: 'Wild Rage',
          type: 'Passive',
          text: "Add 1 die to this character's attack rolls for each damage it has. Additionally, this character cannot Interact with or hold objective tokens.",
        },
        {
          name: 'Healing Factor [2], Immunity [Stagger, Stun]',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/02/Wolverine-Edit-e1723115358688.webp',
    imageFocus: {
      x: 50,
      y: 52,
      zoom: 1.08,
      pan: 48,
    },
    expansion: 'CP40',
  },
  {
    index: 'sabretooth',
    name: 'Sabretooth',
    alias: 'Victor Creed',
    statistics: {
      health: 7,
      speed: 'L',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Brotherhood of Mutants', 'Cabal', 'Servants of the Apocalypse', 'X-Force'],
    attacks: [
      {
        name: 'Claw Slash',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          "[Wildcard] Pierce: Change one of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change one of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Savage Predator',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          '[Wildcard] [Hit] Finisher: After this attack is resolved, this character may make a Claw Slash attack. This character may reroll any number of attack dice during that attack.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Finisher',
            text: 'Finisher: After this attack is resolved, this character may make a Claw Slash attack. This character may reroll any number of attack dice during that attack.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'No Mercy',
        type: 'Active',
        cost: 3,
        text: 'During the next attack this character makes this Turn, add 1 die to its attack roll for each damage the target character has, to a maximum of 3.',
      },
      {
        name: 'Untamed Force',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved, it may use this superpower. If the attacker is within Range 2, this character may make a Claw Slash attack targeting it. This superpower can be used only once per Turn.',
      },
      {
        name: 'Aggressive',
        type: 'Passive',
        text: 'After an attack targeting this character is resolved, if this character suffered damage, it may Advance Toward the attacker Short.',
      },
      {
        name: 'Healing Factor [1]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP40_Sabretooth.jpg',
    imageFocus: {
      x: 44.8,
      y: 49,
      zoom: 1.02,
    },
    expansion: 'CP40',
  },
  {
    index: 'cyclops',
    name: 'Cyclops',
    alias: 'Scott Summers',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Uncanny X-Men'],
    attacks: [
      {
        name: 'Optic Blast',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
          '[Wildcard] [Hit] Speed of Sight: After this attack is resolved, this character may make an additional Optic Blast attack. This additional attack may not target the original target character and does not have the Speed of Sight special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Speed of Sight',
            text: 'Speed of Sight: After this attack is resolved, this character may make an additional Optic Blast attack. This additional attack may not target the original target character and does not have the Speed of Sight special rule.',
          },
        ],
      },
      {
        name: 'Optic Devastation',
        range: 'B5',
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          '[Wildcard] Suppression: After each attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppression',
            text: 'Suppression: After each attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'X-Men Blue (Affiliation: Uncanny X-Men)',
        type: 'Leadership',
        text: 'When an allied character deals damage to an enemy character with an attack, another allied character within Range 5 of the attacking character may gain 1 power after the attack is resolved. A character may gain only 1 power as a result of this Leadership ability per Turn.',
      },
      {
        name: 'Field Leader',
        type: 'Active',
        cost: 3,
        text: 'Choose another allied character within Range 4. That character Advances Short. A character can be made to Advance by this superpower only once per Turn.',
      },
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Quick Draw',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack and the attacker is not within Range 2 of this character, this character may use this superpower. Instead of rolling dice equal to its Defense, it rolls 5 defense dice. Then, if this character suffers no damage from the attack, after the attack is resolved, the attacker suffers 2 damage.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Cyclops2-Edit.webp',
    imageFocus: {
      x: 49.5,
      y: 53,
      zoom: 1.25,
    },
    expansion: 'CP41',
  },
  {
    index: 'storm',
    name: 'Storm',
    alias: 'Ororo Munroe',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Uncanny X-Men', 'Wakanda', 'Hellfire Club'],
    attacks: [
      {
        name: 'Lightning Bolt',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Ice Blizzard',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After each attack is resolved, if it dealt damage, the defender gains the Stun special condition.',
        ],
      },
      {
        name: 'Hurricane',
        range: 'A2',
        damage: 6,
        cost: 4,
        type: 'Physical',
        desc: [
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          'After all attacks are resolved from this area attack, each enemy character with the Flight Passive superpower targeted by this attack suffers 1 damage.',
          'Allied characters in Range of this attack do not suffer damage from this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'X-Men Gold (Affiliation: Uncanny X-Men)',
        type: 'Leadership',
        text: "Once per Round, you may use this Leadership ability during an allied character's Activation if it is not holding an objective token. If you do, the active character may spend 1 power. If it does, choose another allied character within Range 2 of it. Place the active character within Range 1 of the chosen character. Additionally, when an enemy character targets an allied character with an attack, if the enemy character is not within Range 2 of it, the allied character may reroll 1 of its defense dice.",
      },
      {
        name: 'Eye of the Storm',
        type: 'Active',
        cost: 2,
        text: 'During the next attack action made by this character this Turn, add 2 dice to its attack rolls.',
      },
      {
        name: 'Tempest',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 2 or less and within Range 3, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Goddess of Storms',
        type: 'Passive',
        text: 'Characters must be within Range 3 of this character to target it with attacks.',
      },
      {
        name: 'Flight, Immunity [Shock]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Storm-Edit.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 61,
    },
    expansion: 'CP41',
  },
  {
    index: 'magneto',
    name: 'Magneto',
    alias: 'Max Eisenhardt',
    statistics: {
      health: 7,
      speed: 'S',
      height: 2,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 6,
    },

    affiliation: ['Brotherhood of Mutants', 'Cabal', 'Hellfire Club'],
    attacks: [
      {
        name: 'Reverse Polarity',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If the defender is within Range 2 of this character during the Modify Dice step, this character may reroll any number of its attack dice; if it is not, after the attack is resolved, Push the defender Short.',
        ],
      },
      {
        name: 'Magnetic Crush',
        range: 4,
        damage: 7,
        cost: 5,
        type: 'Physical',
        desc: [
          'When creating the dice pool for this attack, this character destroys all interactive terrain features of Size 3 or less within Range 2 of the defender. Choose up to 1 terrain feature destroyed in this way. Add dice to the attack roll equal to Size of the chosen terrain feature. Add an additional die to the attack roll for each other terrain feature destroyed in this way.',
          'Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'From the Ruins. . . (Affiliation: Brotherhood of Mutants)',
        type: 'Leadership',
        text: "When a terrain feature is destroyed, after the effect is resolved, choose a number of allied characters equal to or less than the terrain feature's Size. Each chosen character gains 1 power. A character may gain only 1 power as a result of this Leadership ability per Turn.",
      },
      {
        name: 'Fatal Attraction',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Long. Before using this superpower, this character must pay 1 power for each time it has already been used this Turn.',
      },
      {
        name: 'Polarity Shielding',
        type: 'Reactive',
        cost: 2,
        text: 'When this character would be Advanced, Pushed, or Thrown, it may use this superpower. This character is not Advanced, Pushed, or Thrown.',
      },
      {
        name: 'Master of Magnetism',
        type: 'Passive',
        text: 'During the Power Phase, if there are fewer than 2 allied Metal Construct terrain features in play, Place 1 allied Metal Construct terrain feature within Range 3 of this character. It is a Size 2 interactive terrain feature. Additionally, during the Power Phase, this character gains 1 power for each allied Metal Construct in play.',
      },
      {
        name: 'Flight, Immunity [Shock], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Magneto2-Edit.webp',
    imageFocus: {
      x: 50,
      y: 60.7,
      zoom: 1.43,
      pan: 61,
    },
    expansion: 'CP42',
  },
  {
    index: 'toad',
    name: 'Toad',
    alias: 'Mortimer Toynbee',
    statistics: {
      health: 4,
      speed: 'M',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Brotherhood of Mutants', 'Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Tongue Lash',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard]Poison: After this attack is resolved, the defender gains the Poison special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Poison',
            text: 'Poison: After this attack is resolved, the defender gains the Poison special condition.',
          },
        ],
      },
      {
        name: 'Spit Acid',
        range: 2,
        damage: 5,
        cost: 2,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Finders Keepers',
        type: 'Active',
        cost: 2,
        text: 'Action: Choose an allied character within Range 2 of this character. Move 1 Asset or Civilian token the chosen character is holding to this character. This character is now holding that token. This character may not hold more tokens than the Crisis specifies.',
      },
      {
        name: 'Hop',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Slippery',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, if that attack dealt damage, this character may use this superpower. This character Advances Medium.',
      },
      {
        name: 'Prehensile Tongue',
        type: 'Passive',
        text: 'This character may Interact with objective tokens within Range 2 of it instead of the normal Range 1.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/toad_solo.webp',
    imageFocus: {
      x: 48.6,
      y: 54,
      zoom: 1.22,
    },
    expansion: 'CP42',
  },
  {
    index: 'beast',
    name: 'Beast',
    alias: 'Hank McCoy',
    statistics: {
      health: 6,
      speed: 'M',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Inhumans', 'Servants of the Apocalypse', 'Uncanny X-Men'],
    attacks: [
      {
        name: 'Acrobatic Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Ambush: After this attack is resolved, Place this character within Range 1 of the defender.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Ambush',
            text: 'Ambush: After this attack is resolved, Place this character within Range 1 of the defender.',
          },
        ],
      },
      {
        name: 'Animalistic Freestyle',
        range: 2,
        damage: 6,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, the defender gains the Bleed special condition.',
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] Float Like a . . .: Before damage is dealt, if the defender is Size 3 or less, Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Float Like a . . .',
            text: 'Float Like a . . .: Before damage is dealt, if the defender is Size 3 or less, Push it Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Baser Instincts',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 2 or less and within Range 2, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Stars and Garters',
        type: 'Reactive',
        cost: 'X',
        text: 'While this character is defending or dodging, during the Modify Dice step, it may spend up to 3 power to use this superpower. For each 1 power spent, this character may reroll 1 of its defense or dodge dice.',
      },
      {
        name: 'Disconcerting, Yet Provocative!',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Failure].',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/02/CP43-Beast2.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 41,
    },
    expansion: 'CP43',
  },
  {
    index: 'mystique',
    name: 'Mystique',
    alias: 'Raven Darkhölme',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Brotherhood of Mutants', 'Cabal', 'Hellfire Club', 'X-Factor'],
    attacks: [
      {
        name: 'Pistol',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Rapid Fire: After this attack is resolved, this character may make 1 additional Pistol attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make 1 additional Pistol attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
      {
        name: 'Espionage',
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'Before damage is dealt, the defender gains the Stun special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Freedom Force (Affiliation: Brotherhood of Mutants)',
        type: 'Leadership',
        text: "Once per Turn, after an allied character Interacts with an Extract objective token, after all effects are resolved, the allied character gains 1 power. Additionally, allied characters may use the following Interact ability: Interact (Secure Objective Token): Place a token on that objective token. While that token is in play, this character's controlling player Secures that objective. Remove that token if an enemy character Contests that objective. Only 1 token at a time may be in play as a result of this Leadership ability.",
      },
      {
        name: 'Expert Sabotage',
        type: 'Active',
        cost: 3,
        text: 'Action: Choose an interactive terrain feature of Size 3 or less within Range 4 of this character. Enemy characters within Range 1 of the terrain feature suffer 2 damage. The terrain feature is destroyed and removed from the battlefield. This superpower can be used only once per Turn.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Shapeshifter',
        type: 'Passive',
        text: "During this character's Activation, enemy characters cannot use Reactive superpowers or Reactive Team Tactic Cards.",
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'images/home/CP43_Mystique.jpg',
    imageFocus: {
      x: 48.6,
      y: 50.4,
      zoom: 1.21,
    },
    expansion: 'CP43',
  },
  {
    index: 'deadpool',
    name: 'Deadpool',
    alias: 'Wade Wilson',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Avengers', 'X-Force', 'Thunderbolts', 'Weapon X', 'Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Stab',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard][Wildcard]Stab, Stab: After this attack is resolved, this character may make another Stab attack. The additional attack must target the original defender and does not have the Stab, Stab special rule.',
        ],
        special: [
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Stab, Stab',
            text: 'Stab, Stab: After this attack is resolved, this character may make another Stab attack. The additional attack must target the original defender and does not have the Stab, Stab special rule.',
          },
        ],
      },
      {
        name: 'Bang',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] [Hit] Bang, Bang: After this attack is resolved, this character may make another Bang attack. The additional attack must target the original defender and does not have the Bang, Bang special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bang, Bang',
            text: 'Bang, Bang: After this attack is resolved, this character may make another Bang attack. The additional attack must target the original defender and does not have the Bang, Bang special rule.',
          },
        ],
      },
      {
        name: 'Duodenum Poke',
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Bleed and Slow special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Merc with a Mouth',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character within Range 3 of this character. It loses 2 power. A character may be affected by this superpower only once per Round.',
      },
      {
        name: "You Can't Spell Legendary Without Leg Day",
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'I Know Karate',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: 'Unicorns, Rainbows,and Sugar Plums Dancing Through My Head',
        type: 'Passive',
        text: 'This character cannot be Pushed or Advanced by the effects of Mystic attacks or enemy superpowers.',
      },
      {
        name: 'Healing Factor [2]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      attacks: [
        {
          name: 'Stab',
          range: 2,
          damage: 5,
          cost: 0,
          type: 'Physical',
          desc: [
            'After this attack is resolved, this character gains power equal to the damage dealt.',
            '[Wildcard][Wildcard]Stab, Stab: After this attack is resolved, this character may make another Stab attack. The additional attack must target the original defender and does not have the Stab, Stab special rule.',
          ],
          special: [
            {
              wildcardcost: '2',
              skullcost: '',
              critcost: '',
              keyword: 'Stab, Stab',
              text: 'Stab, Stab: After this attack is resolved, this character may make another Stab attack. The additional attack must target the original defender and does not have the Stab, Stab special rule.',
            },
          ],
        },
        {
          name: 'Bang',
          range: 4,
          damage: 4,
          cost: 0,
          type: 'Physical',
          desc: [
            'After this attack is resolved, this character gains 1 power.',
            '[Wildcard] [Hit] Bang, Bang: After this attack is resolved, this character may make another Bang attack. The additional attack must target the original defender and does not have the Bang, Bang special rule.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Bang, Bang',
              text: 'Bang, Bang: After this attack is resolved, this character may make another Bang attack. The additional attack must target the original defender and does not have the Bang, Bang special rule.',
            },
          ],
        },
        {
          name: 'Maximum Effort',
          range: 2,
          damage: 7,
          cost: 4,
          type: 'Physical',
          desc: [
            '[Wildcard] Dance Party: After this attack is resolved, this character may Advance Short. After this Advance, each other character within Range 2 of this character suffers 1 damage. This character gains 1 power for each damage dealt in this way.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Dance Party',
              text: 'Dance Party: After this attack is resolved, this character may Advance Short. After this Advance, each other character within Range 2 of this character suffers 1 damage. This character gains 1 power for each damage dealt in this way.',
            },
          ],
        },
      ],
      superpowers: [
        {
          name: 'Merc with a Mouth',
          type: 'Active',
          cost: 3,
          text: 'Choose an enemy character within Range 3 of this character. It loses 2 power. A character may be affected by this superpower only once per Round.',
        },
        {
          name: "You Can't Spell Legendary Without Leg Day",
          type: 'Active',
          cost: 2,
          text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
        },
        {
          name: "All Right, Now It's Serious...",
          type: 'Passive',
          text: 'This character always counts as Healthy instead of Injured for the purposes of contesting objectives. Additionally, this character may reroll 1 die in its attack and defense rolls.',
        },
        {
          name: 'Unicorns, Rainbows,and Sugar Plums Dancing Through My Head',
          type: 'Passive',
          text: 'This character cannot be Pushed or Advanced by the effects of Mystic attacks or enemy superpowers.',
        },
        {
          name: 'Healing Factor [2]',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/X-Force-Alley-_-Deadpool-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 46,
    },
    expansion: 'CP45',
  },
  {
    index: 'bob-agent-of-hydra',
    name: 'Bob, Agent of Hydra',
    alias: 'Robert Dobalina',
    statistics: {
      health: 3,
      speed: 'M',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Hydra Pistol',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
        ],
      },
      {
        name: 'Excessive Violence',
        range: 4,
        damage: 9,
        cost: 0,
        type: 'Physical',
        desc: [
          'This character may only choose this attack if it has a Loaded token.',
          'During the Pay power Cost step of this attack, this character loses all Loaded tokens it has.',
          'Before damage is dealt, all other characters within Range 2 of the defender suffer 2 damage.',
          'After this attack is resolved, Throw this character Away from the Defender Short. This Throw is resolved by the player controlling the defender. Then, if this character does not have a Dazed token, it suffers 3 damage.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hydra Tactics',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 2. Place this character within Range 1 of the chosen character.',
      },
      {
        name: 'Make It Spicy, Bob!',
        type: 'Active',
        cost: 8,
        text: 'Action: This character gains a Loaded token.',
      },
      {
        name: 'Muy Caliente',
        type: 'Passive',
        text: 'This character gains 1 Loaded token at the start of the Game.',
      },
    ],
    injured: {
      superpowers: [
        {
          name: 'Hydra Tactics',
          type: 'Active',
          cost: 2,
          text: 'Choose another allied character within Range 2. Place this character within Range 1 of the chosen character.',
        },
        {
          name: 'Make It Spicy, Bob!',
          type: 'Active',
          cost: 8,
          text: 'Action: This character gains a Loaded token.',
        },
        {
          name: 'But How!?',
          type: 'Passive',
          text: "If this character does not have an Activated token and would be KO'd by having damage tokens placed on it, it gains a Dazed token instead. During the Cleanup Phase, when you would normally flip this character's card as a result of a Dazed token, it remains on its Injured side and this character loses 3 power. If, at any time, this is the only character you control, you lose the Game.",
        },
        {
          name: 'Muy Caliente',
          type: 'Passive',
          text: 'This character gains 1 Loaded token at the start of the Game.',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Shot2-Hydra-Bob-Glamour-Shot-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 54.6,
      zoom: 1.15,
      pan: 44,
    },
    expansion: 'CP45',
  },
  {
    index: 'mister-sinister',
    name: 'Mister Sinister',
    alias: 'Nathaniel Essex',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Hellfire Club', 'Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Genetic Splicing',
        range: 'B4',
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After all attacks generated by this attack have been resolved, this character gains 1 power and 1 Genetic Sample token.',
        ],
      },
      {
        name: 'Recombinant Disintegration',
        range: 'A2',
        damage: 6,
        cost: 5,
        type: 'Mystic',
        desc: [
          'When creating the dice pool for each attack, this character may remove 1 Genetic Sample token from itself. If it does, add 2 dice to that attack roll.',
          '[Crit] [Wildcard] [Hit] Genetic Burst: After each attack is resolved, this character gains 1 Genetic Sample token and each enemy character within Range 2 of this character suffers 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Genetic Burst',
            text: 'Genetic Burst: After each attack is resolved, this character gains 1 Genetic Sample token and each enemy character within Range 2 of this character suffers 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Engineered Perfection',
        type: 'Active',
        cost: 0,
        text: 'Remove any number of Genetic Sample tokens from this character. Remove 1 special condition from this character for each Genetic Sample token removed. This superpower can be used only once per Turn.',
      },
      {
        name: 'Genetic Negation',
        type: 'Active',
        cost: 1,
        text: 'Choose an enemy character within Range 3 of this character and remove 1 Genetic Sample token from this character. If you do, the chosen character gains the Root special condition.',
      },
      {
        name: 'Such Fun Little Playthings',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3. Advance it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Molecular Regeneration',
        type: 'Reactive',
        cost: 0,
        text: 'If this character would suffer damage, it may use this superpower. Remove any number of Genetic Sample tokens from this character. Reduce the amount of damage suffered by 1 for each Genetic Sample removed.',
      },
      {
        name: 'Dna Database',
        type: 'Passive',
        text: 'This character starts the Game with 1 Genetic Sample token and may have a maximum of 3 Genetic Sample tokens at any time. Additionally, whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Crit] .',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/MisterSinister_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 47,
    },
    expansion: 'CP46',
  },
  {
    index: 'cable',
    name: 'Cable',
    alias: 'Nathan Summers',
    statistics: {
      health: 7,
      speed: 'S',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Avengers', 'Uncanny X-Men', 'X-Force', 'New Mutants', 'Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Plasma Rifle',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If the defender is within Range 3, this character may reroll up to 2 dice in the attack roll.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: "Askani'son",
        range: 'A2',
        damage: 7,
        cost: 5,
        type: 'Mystic',
        desc: [
          'After each attack is resolved, if it dealt damage, remove 1 damage from this character.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Wetworks (Affiliation: X-Force)',
        type: 'Leadership',
        text: 'Each allied character may reroll 1 die in their attack rolls once per Turn, including [Failure] results. If they do and the enemy character is within Range 3, the enemy character does not benefit from Cover during the attack.',
      },
      {
        name: 'Body Slide by One',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Omega Level Threat',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend 1 to 4 power to use this superpower. Choose an interactive terrain feature within Range 3 with a Size equal to or less than the power spent to use this superpower. Throw the chosen terrain feature Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Telekinetic Shield',
        type: 'Reactive',
        cost: 2,
        text: "When this character or an allied character within Range 3 of this character is targeted by an attack, this character may use this superpower. Add 2 dice to the target character's defense roll against that attack.",
      },
      {
        name: 'Techno-Organic Virus Suppression',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CablePhoto.webp',
    imageFocus: {
      x: 50,
      y: 55.2,
      zoom: 1.28,
      pan: 23,
    },
    expansion: 'CP47',
  },
  {
    index: 'domino',
    name: 'Domino',
    alias: 'Neena Thurman',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Uncanny X-Men', 'X-Force', 'Weapon X'],
    attacks: [
      {
        name: 'Automatic Pistols',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Rapid Fire: After this attack is resolved, this character may make one additional Automatic Pistol attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make one additional Automatic Pistol attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
      {
        name: 'Grenade Bounce',
        range: 4,
        damage: 4,
        cost: 1,
        type: 'Energy',
        desc: [
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
      {
        name: 'Lucky Shot',
        range: 3,
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          'The defender does not gain power for damage dealt by this attack.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Probability Manipulation',
        type: 'Active',
        cost: 'X',
        text: 'After this character rolls attack, defense, or dodge dice, before the Resolve Criticals step, it may spend any amount of power to use this superpower. For each 1 power spent, choose 1 [Failure] to treat as a [Crit] for the remainder of that attack or collision.',
      },
      {
        name: 'Things Tend to Go My Way',
        type: 'Passive',
        text: 'When this character is attacking or defending, enemy characters do not roll additional dice for [Crit] results in their attack or defense rolls.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/DominoPhoto.webp',
    imageFocus: {
      x: 50,
      y: 49.6,
      zoom: 1.26,
      pan: 32,
    },
    expansion: 'CP47',
  },
  {
    index: 'blade',
    name: 'Blade',
    alias: 'Eric Brooks',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Avengers', 'Defenders', 'Midnight Sons'],
    attacks: [
      {
        name: 'Katana',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, the defender gains the Bleed special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Throwing Glaives',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Night of the Dhampir',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Mystic',
        desc: [
          'If the defender has the Bleed special condition, this character may reroll any number of attack dice.',
          'After this attack is resolved, the defender gains the Bleed special condition.',
          'After this attack is resolved, this character may Advance Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Bump in the Night (Affiliation: Midnight Sons)',
        type: 'Leadership',
        text: "Once per Turn, at any time during an allied character's Activation, it may spend 1 power. If it does, Place that character within Range 1 of its current position.",
      },
      {
        name: 'Half-Blood Physiology',
        type: 'Active',
        cost: 1,
        text: 'This character immediately makes a Shake action.',
      },
      {
        name: 'Supernatural Senses',
        type: 'Reactive',
        cost: 2,
        text: 'While this character is defending against a Physical or Mystic attack, during the Modify Dice step of the attack, it may use this superpower. This character may reroll any number of its defense dice, including [Failure] results.',
      },
      {
        name: 'Vampiric Immortality',
        type: 'Passive',
        text: "At the end of this character's Activation, it gains 1 power and removes 1 damage from itself for each other character within Range 2 of it that has the Bleed special condition.",
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/05/Blade_FB.webp',
    imageFocus: {
      x: 50,
      y: 47.9,
      zoom: 1.07,
      pan: 48,
    },
    expansion: 'CP48',
  },
  {
    index: 'moon-knight',
    name: 'Moon Knight',
    alias: 'Marc Spector',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Defenders', 'Midnight Sons', 'Web Warriors'],
    attacks: [
      {
        name: 'Bo Staff',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'This character may reroll any number of attack dice for this attack.',
          '[Crit] [Wildcard] [Hit] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
      {
        name: 'Throwing Crescents',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Rapid Fire: After this attack is resolved, this character may make 1 additional Throwing Crescents attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make 1 additional Throwing Crescents attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
      {
        name: 'Avatar of Khonshu',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          'Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Chosen of Khonshu',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Mystic attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack. This character cannot be Advanced, Pushed, or Placed by the effects of this attack.",
      },
      {
        name: 'Multiple Personalities',
        type: 'Passive',
        text: "At the start of this character's Activation, roll 1 die. If the result is a [Crit], this character may make an additional action this Turn that must be a move action. If the result is a [Wildcard] or a [Hit], the next attack made this Activation adds 2 dice to its attack roll. If the result is a [Block] or a Blank, this character gains 1 power. If the result is a [Failure], there is no effect.",
      },
      {
        name: 'Stealth, Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/05/MoonKnight_FB.webp',
    imageFocus: {
      x: 50,
      y: 43.5,
      zoom: 1.15,
      pan: 45,
    },
    expansion: 'CP48',
  },
  {
    index: 'luke-cage',
    name: 'Luke Cage',
    alias: 'Carl Lucas',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Defenders', 'Mighty Avengers', 'Thunderbolts'],
    attacks: [
      {
        name: 'Power Man Punch',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
      {
        name: 'Sweet Christmas',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, the defender gains the Slow and Stun special conditions.',
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 3 or less, it may be Thrown Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 3 or less, it may be Thrown Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Street Fighter',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 2 or less within Range 2 and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Too Dangerous to Ignore',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character within Range 2 of this character targets another allied character with an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Unbreakable Skin',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Immunity [Bleed]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/05/Luke_Cage_solo_FB.webp',
    imageFocus: {
      x: 50,
      y: 62.1,
      zoom: 1.48,
      pan: 57,
    },
    expansion: 'CP49',
  },
  {
    index: 'iron-fist',
    name: 'Iron Fist',
    alias: 'Danny Rand',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Defenders', 'Midnight Sons', 'Thunderbolts'],
    attacks: [
      {
        name: 'Chi Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Flying Kick',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'After this attack is resolved, Place this character within Range 1 of the defender.',
        ],
      },
      {
        name: 'The Iron Fist',
        range: 2,
        damage: 9,
        cost: 8,
        type: 'Energy',
        desc: [
          'Before damage is dealt, other enemy characters within Range 3 of the defender suffer 1 damage.',
          'Before damage is dealt, if the defender has an Activated token, it gains the Stagger special condition and Throw it Away Short. If the defender does not have an Activated token, it gains an Activated token.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Immortal Weapon',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Master Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 3, this character adds Blanks in its defense roll to its total successes.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/05/Iron_Fist_solo_FB.webp',
    imageFocus: {
      x: 50,
      y: 56.7,
      zoom: 1.25,
      pan: 51,
    },
    expansion: 'CP49',
  },
  {
    index: 'mysterio',
    name: 'Mysterio',
    alias: 'Quentin Beck',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 1,
      energy: 1,
      mystic: 5,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Hypnosis Gas',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if it dealt damage, this character may Advance the defender Short.',
        ],
      },
      {
        name: 'Curtain Call',
        range: 2,
        damage: 6,
        cost: 4,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, if it dealt damage and the defender is Size 2 or less, this character may Throw the defender Short.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Tricks and Traps',
        type: 'Reactive',
        cost: 3,
        text: 'When an enemy character ends a movement within Range 3 of this character, this character may use this superpower. Roll 4 dice. That enemy character suffers 1 damage for each [Crit] and [Wildcard] rolled. If this superpower deals at least 1 damage, this character may Advance Short.',
      },
      {
        name: 'Master of Illusions',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 Blank. Additionally, this character uses its Mystic Defense when making a dodge roll.',
      },
      {
        name: 'Smoke and Mirrors',
        type: 'Passive',
        text: "When an enemy character targets this character with an attack, this character may use its Mystic Defense regardless of the attack's type, unless the attacking character pays 2 power.",
      },
      {
        name: 'Stealth',
        type: 'Passive',
        text: 'Characters must be within Range 3 of this character to target it with attacks.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      attacks: [
        {
          name: 'Hypnosis Gas',
          range: 3,
          damage: 4,
          cost: 0,
          type: 'Mystic',
          desc: [
            'After this attack is resolved, this character gains power equal to the damage dealt.',
            'After this attack is resolved, if it dealt damage, this character may Advance the defender Short.',
          ],
        },
        {
          name: 'Curtain Call',
          range: 2,
          damage: 6,
          cost: 4,
          type: 'Mystic',
          desc: [
            'If this attack deals damage and the defender is Size 2 or less, after this attack is resolved, this character may Throw the defender Short.',
            '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Stagger',
              text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
            },
          ],
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Mysterio_FB.webp',
    imageFocus: {
      x: 50,
      y: 51.5,
      zoom: 1.04,
      pan: 65,
    },
    expansion: 'CP50',
  },
  {
    index: 'carnage',
    name: 'Carnage',
    alias: 'Cletus Kasady',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 5,
      energy: 1,
      mystic: 1,
    },

    affiliation: ['Spider-Foes'],
    attacks: [
      {
        name: 'Symbiote Tendrils',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, the defender gains the Bleed special condition.',
        ],
      },
      {
        name: 'Maximum Carnage',
        range: 'A2',
        damage: 7,
        cost: 5,
        type: 'Physical',
        desc: [
          'After each attack is resolved, the defender gains the Bleed special condition.',
          '[Wildcard] [Hit] Rampage: After each attack is resolved, deal 1 damage to each other enemy character within Range 2 of this character.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rampage',
            text: 'Rampage: After each attack is resolved, deal 1 damage to each other enemy character within Range 2 of this character.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Sadistic Glee',
        type: 'Active',
        cost: 2,
        text: 'During the next attack action made by this character this Turn, add 2 dice to each of its attack rolls. After each attack is resolved, if that attack roll contains any [Failure] results, this character suffers 1 damage. This superpower can be used only once per Turn.',
      },
      {
        name: 'Paint the Town Red',
        type: 'Reactive',
        cost: 3,
        text: "If this character Dazes or KO's an enemy character with an attack during its Activation, after that attack is resolved, this character may use this superpower. This character removes all damage from itself, Advances Short, makes a Symbiote Tendrils attack, and adds 2 dice to that attack roll. This superpower can be used only once per Turn.",
      },
      {
        name: 'Archnemesis [Eddie Brock]',
        type: 'Passive',
        text: "When attacking Eddie Brock, this character can modify or reroll [Failure] results and may reroll any number of attack dice. At the start of this character's Activation, if there is a non-Dazed enemy Eddie Brock within Range 3 of this character, this character's first action must be an attack action targeting that Eddie Brock, if possible.",
      },
      {
        name: 'Symbiotic Serial Killer',
        type: 'Passive',
        text: 'When this character is attacking, the defender does not add dice to its defense roll for [Crit] results.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Carnage_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 60,
    },
    expansion: 'CP50',
  },
  {
    index: 'hulkbuster',
    name: 'Hulkbuster',
    alias: 'Tony Stark',
    statistics: {
      health: 14,
      speed: 'M',
      height: 4,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers'],
    attacks: [
      {
        name: 'Heavy Repulsor Blast',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if it did not deal damage, this character gains 1 power.',
          'After this attack is resolved, Push the defender Away Short.',
        ],
      },
      {
        name: 'Meteor Punch',
        range: 3,
        damage: 8,
        cost: 3,
        type: 'Physical',
        desc: [
          'The defender does not gain power for damage dealt by this attack.',
          'After this attack is resolved, if it dealt damage and the defender is Size 4 or less, this character may Throw it Away Medium.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: "Now I'm Mad",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Built to Take It',
        type: 'Reactive',
        cost: 2,
        text: 'When this character would be Pushed or Thrown, it may use this superpower. This character is not Pushed or Thrown.',
      },
      {
        name: 'Hulk-Scale Armor',
        type: 'Passive',
        text: 'When this would suffer damage from an enemy effect, reduce the amount of damage suffered by 1, to a minimum of 1. Additionally, during the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Enhanced Support Systems [Iron Man (Hulkbuster)]',
        type: 'Passive',
        text: 'If this character would flip its Stat Card to the Injured side, Place Iron Man (Hulkbuster) within Range 2 of it, then remove this character from the battlefield. Iron Man (Hulkbuster) has no damage, power, special conditions, or effects and is now part of your Squad.',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Hulkbuster_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 62,
    },
    expansion: 'CP52',
  },
  {
    index: 'iron-man-hulkbuster',
    name: 'Iron Man (Hulkbuster)',
    alias: 'Tony Stark',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 6,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Avengers'],
    attacks: [
      {
        name: 'Rapid Repulsor Blast',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'After this attack is resolved, if the defender is Size 4 or less, Push it Away Short.',
          '[Wildcard] Rapid Fire: After this attack is resolved, this character may make an additional Rapid Repulsor Blast attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make an additional Rapid Repulsor Blast attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Always Have a Backup',
        type: 'Active',
        cost: 10,
        text: 'Place a Hulkbuster character within Range 1 of this character. It has no damage, power, special conditions, or effects. That Hulkbuster gains an Activated token. It is now part of your Squad. Remove this character from the Game.',
      },
      {
        name: 'New Plan',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, if this character was damaged by that attack, it may use this superpower. This character Advances Medium.',
      },
      {
        name: 'Agile Armor',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Secondary Support Suit',
        type: 'Passive',
        text: "When this character would be Dazed, it is KO'd instead.",
      },
      {
        name: 'Flight, Reserve',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Hulkbuster_FB.webp',
    imageFocus: {
      x: 50,
      y: 70,
      zoom: 1.7,
      pan: 26,
    },
    expansion: 'CP52',
  },
  {
    index: 'jean-grey',
    name: 'Jean Grey',
    alias: 'Jean Grey',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 5,
    },

    affiliation: ['Uncanny X-Men'],
    attacks: [
      {
        name: 'Psionic Bolt',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          "[Failure] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Telekinetic Force',
        range: 3,
        damage: 9,
        cost: 5,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Battlefield Manipulation',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Matter Transmutation',
        type: 'Active',
        cost: 3,
        text: 'Choose another character with an Activated token within Range 2 and Push it Short. A character can be moved by this superpower only once per Turn.',
      },
      {
        name: 'Shield Mind',
        type: 'Reactive',
        cost: 2,
        text: 'When this character or an allied character within Range 4 of it would be Advanced, Placed, or Pushed by the effects of an enemy Mystic attack or enemy superpower, this character may use this superpower. The allied character is not Advanced, Placed, or Pushed.',
      },
      {
        name: 'Latent Psychic Potential',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 2 additional power.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/JeanGrey_FB.webp',
    imageFocus: {
      x: 50,
      y: 49.6,
      zoom: 1.05,
      pan: 47,
    },
    expansion: 'CP53',
  },
  {
    index: 'cassandra-nova',
    name: 'Cassandra Nova',
    alias: 'Cassandra Nova Xavier',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Hellfire Club', 'Sentinels', 'Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Psionic Bolt',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Mind Possession',
        range: 3,
        damage: 6,
        cost: 1,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character may Advance the defender Short.',
        ],
      },
      {
        name: 'Flesh Manipulation',
        range: 2,
        damage: 8,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] Explosive Force: After this attack is resolved, Push each other character within Range 2 of this character Away Short. Pushed characters suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive Force',
            text: 'Explosive Force: After this attack is resolved, Push each other character within Range 2 of this character Away Short. Pushed characters suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Biokinesis',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character within Range 3. It gains the Root and Slow special conditions.',
      },
      {
        name: 'Psychic Distraction',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character ends a movement within Range 3 of this character, this character may use this superpower. Roll 4 dice. The enemy character suffers 1 damage for each [Crit] and [Wildcard] rolled. If this superpower deals at least 1 damage, this character may Advance Short.',
      },
      {
        name: 'Telekinetic Deflection',
        type: 'Reactive',
        cost: 2,
        text: 'If this character would suffer a collision, it may use this superpower. This character does not suffer damage from that collision.',
      },
      {
        name: 'Telepathic Cloak',
        type: 'Passive',
        text: 'Characters must be within Range 3 of this character to target it with attacks. Additionally, during the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight, Healing Factor [1]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CassandraNova_FB.webp',
    imageFocus: {
      x: 50,
      y: 50.5,
      zoom: 1.05,
      pan: 47,
    },
    expansion: 'CP53',
  },
  {
    index: 'omega-red',
    name: 'Omega Red',
    alias: 'Arkady Gregorivich Rossovich',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Hellfire Club', 'Winter Guard'],
    attacks: [
      {
        name: 'Carbonadium Coils',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'Drain Life: After this attack is resolved, if it dealt damage, this character removes 1 damage from itself.',
        ],
      },
      {
        name: 'Red Terror',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          "[Wildcard] Absorb Essence: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a [Failure]. This character gains 1 power if a die was changed in this way.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Absorb Essence',
            text: "Absorb Essence: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a [Failure]. This character gains 1 power if a die was changed in this way.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Death Factor',
        type: 'Active',
        cost: 2,
        text: 'This character and enemy characters within Range 2 that have the Poison special condition suffer 2 damage in the order of your choosing. This superpower can be used only once per Turn.',
      },
      {
        name: 'Ensnare',
        type: 'Active',
        cost: 2,
        text: "Push an enemy character within Range 4 and in this character's LOS Toward this character Medium. A character can be Pushed by this superpower only once per Turn.",
      },
      {
        name: 'Carbonadium Armor',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Death Spores',
        type: 'Passive',
        text: "Enemy characters that end their Activation within Range 2 of this character gain the Poison special condition. Additionally, at the end of this character's Activation, enemy characters within Range 2 of it gain the Poison special condition.",
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/OmegaRed_FB.webp',
    imageFocus: {
      x: 50,
      y: 50.5,
      zoom: 1.05,
      pan: 46,
    },
    expansion: 'CP54',
  },

  {
    index: 'nick-fury',
    name: 'Nick Fury',
    alias: 'Nick Fury Jr.',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Tactical Knife',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Fury Special',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Lead from the Front',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, an allied S.H.I.E.L.D. Agents within Range 3 of this character may Advance Short Toward the defender. Then that S.H.I.E.L.D. Agents may make a Pistols attack targeting the defender.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Last Line of Defense (Affiliation: S.H.I.E.L.D.)',
        type: 'Leadership',
        text: "If you have fewer VPs than your opponent, the first time each Round an allied character is Dazed or KO'd by an enemy effect, after the effect is resolved, you score 1 VP. If you have an equal number or more VPs than your opponent, when an enemy character damages an allied character with an attack, the allied character may spend 1 power. If it does, after the attack is resolved, the allied character may Advance Short Toward the attacking character.",
      },
      {
        name: 'Call in the Cavalry',
        type: 'Active',
        cost: 2,
        text: 'If there is no allied S.H.I.E.L.D. Agents in play, Place it in play within Range 3 of this character with an Activated token. It may immediately interact with one Extract objective token. It is part of your Squad.',
      },
      {
        name: 'Director of S.H.I.E.L.D.',
        type: 'Passive',
        text: 'When an Allied S.H.I.E.L.D. Agents is within Range 3 of this character, it may reroll 1 of its attack or defense dice. Additionally, when an Allied S.H.I.E.L.D. Agents within Range 3 of this character deals damage or suffers damage from an enemy effect, this character gains 1 power.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/NickFuryJrSoloShot_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1.15,
      pan: 47,
    },
    expansion: 'CP55',
  },
  {
    index: 'shield-agents',
    name: 'S.H.I.E.L.D. Agents',
    alias: '',
    statistics: {
      health: 2,
      speed: 'M',
      height: 2,
      points: null,
    },
    defence: {
      physical: 1,
      energy: 1,
      mystic: 1,
    },

    affiliation: [],
    attacks: [
      {
        name: 'Pistols',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [],
      },
    ],
    superpowers: [
      {
        name: 'Buy You Time',
        type: 'Passive',
        text: 'When this character drops an objective token, its controlling player places it on the battlefield instead of their opponent.',
      },
      {
        name: 'S.H.I.E.L.D. Operatives',
        type: 'Passive',
        text: 'This character cannot contest Secure objective tokens. This character does not have to pay power when interacting with Civilian or Asset tokens.',
      },
      {
        name: 'Grunts [Nick Fury]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CP55-1.webp',
    imageFocus: {
      x: 28,
      y: 40,
      zoom: 1.4,
    },
    expansion: 'CP55',
  },
  {
    index: 'juggernaut',
    name: 'Juggernaut',
    alias: 'Cain Marko',
    statistics: {
      health: 8,
      speed: 'S',
      height: 4,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 5,
    },

    affiliation: ['Brotherhood of Mutants'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, this character may Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, this character may Push the defender Away Short.',
          },
        ],
      },
      {
        name: "I'm the Juggernaut!",
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          "[Wildcard] Rush: After this attack is resolved, if it is this character's Activation, it may immediately use the Nothing Stops the Juggernaut! Active superpower without paying the power cost.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rush',
            text: "Rush: After this attack is resolved, if it is this character's Activation, it may immediately use the Nothing Stops the Juggernaut! Active superpower without paying the power cost.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Nothing Stops the Juggernaut!',
        type: 'Active',
        cost: 3,
        text: 'Push this character Short. It does not stop its movement if it contacts a Size 3 or smaller interactive terrain feature. Instead, the contacted terrain feature is destroyed, then this character continues being Pushed. If this character contacts 1 or more enemy characters, choose 1 of those characters. The chosen character suffers 1 damage. Then this character stops as normal. A character can be damaged by this superpower only once per Turn. Finally, if this character has the Stagger special condition, it loses it.',
      },
      {
        name: 'Nice Punch...',
        type: 'Reactive',
        cost: 1,
        text: 'If this character would suffer damage, it may use this superpower. Reduce the amount of damage suffered by 1.',
      },
      {
        name: 'Helmet',
        type: 'Passive',
        text: 'This character cannot be Pushed or Advanced by the special rules of Mystic attacks or enemy superpowers.',
      },
      {
        name: 'Unstoppable Momentum',
        type: 'Passive',
        text: 'After this character resolves a move action during its Activation, it gains 2 power. Add 3 dice to the attack roll of the next attack made by this character this Activation. This character can be affected by this superpower only once per Turn.',
      },
      {
        name: 'Immunity [Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      defence: {
        mystic: 2,
      },
      superpowers: [
        {
          name: 'Avatar of Cyttorak',
          type: 'Active',
          cost: 3,
          text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
        },
        {
          name: 'Nothing Stops the Juggernaut!',
          type: 'Active',
          cost: 3,
          text: 'Push this character Short. It does not stop its movement if it contacts a Size 3 or smaller interactive terrain feature. Instead, the contacted terrain feature is destroyed, then this character continues being Pushed. If this character contacts 1 or more enemy characters, choose 1 of those characters. The chosen character suffers 1 damage. Then this character stops as normal. A character can be damaged by this superpower only once per Turn. Finally, if this character has the Stagger special condition, it loses it.',
        },
        {
          name: 'Nice Punch...',
          type: 'Reactive',
          cost: 1,
          text: 'If this character would suffer damage, it may use this superpower. Reduce the amount of damage suffered by 1.',
        },
        {
          name: 'Unstoppable Momentum',
          type: 'Passive',
          text: 'After this character resolves a move action during its Activation, it gains 2 power. Add 3 dice to the attack roll of the next attack made by this character this Activation. This character can be affected by this superpower only once per Turn.',
        },
        {
          name: 'Immunity [Stun]',
          type: 'Passive',
        },
      ],
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/04/Juggernaut_FB.webp',
    imageFocus: {
      x: 50,
      y: 45.5,
      zoom: 1.1,
      pan: 46,
    },
    expansion: 'CP56',
  },
  {
    index: 'colossus',
    name: 'Colossus',
    alias: 'Piotr Rasputin',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['X-Force', 'Brotherhood of Mutants', 'Uncanny X-Men', 'Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 4 or less, this character may Push it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 4 or less, this character may Push it Short.',
          },
        ],
      },
      {
        name: 'X-Slam',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, the defender gains the Stun special condition.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Playing Catch',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 3 or less and within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Big Brother',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character within Range 4 of this character targets another allied character with an attack, this character may use this superpower. If this character is within Range 2 of the attacking character, this character becomes the target of the attack regardless of Range and LOS. Otherwise, after that attack is resolved, Advance this character Toward the attacking character Short.',
      },
      {
        name: 'Bozhe Moi',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
      },
      {
        name: 'Organic Steel',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1 to a minimum of 1. Additionally, this character cannot be Pushed by enemy effects.',
      },
      {
        name: 'Immunity [Bleed]',
        type: 'Passive',
      },
    ],
    injured: {
      superpowers: [
        {
          name: 'Playing Catch',
          type: 'Active',
          cost: 2,
          text: 'Choose an interactive terrain feature of Size 3 or less and within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
        },
        {
          name: 'Big Brother',
          type: 'Reactive',
          cost: 2,
          text: 'When an enemy character within Range 4 of this character targets another allied character with an attack, this character may use this superpower. If this character is within Range 2 of the attacking character, this character becomes the target of the attack regardless of Range and LOS. Otherwise, after that attack is resolved, Advance this character Toward the attacking character Short.',
        },
        {
          name: 'Bozhe Moi',
          type: 'Passive',
          text: 'When defending against Physical or Energy attacks, this character adds Blanks in its defense roll to its total successes.',
        },
        {
          name: 'Organic Steel',
          type: 'Passive',
          text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1 to a minimum of 1. Additionally, this character cannot be Pushed by enemy effects.',
        },
        {
          name: 'Immunity [Bleed]',
          type: 'Passive',
        },
      ],
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Colossus_FB.webp',
    imageFocus: {
      x: 50,
      y: 49.5,
      zoom: 1.01,
      pan: 47,
    },
    expansion: 'CP57',
  },
  {
    index: 'magik',
    name: 'Magik',
    alias: 'Illyana Rasputin',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Convocation', 'Defenders', 'New Mutants', 'Servants of the Apocalypse', 'Uncanny X-Men'],
    attacks: [
      {
        name: 'Soulsword',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Bolts of Oshtur',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Crit] [Wildcard] Hex: After this attack is resolved, the defender gains the Hex special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Hex',
            text: 'Hex: After this attack is resolved, the defender gains the Hex special condition.',
          },
        ],
      },
      {
        name: 'Darkchylde',
        range: 3,
        damage: 6,
        cost: 4,
        type: 'Mystic',
        desc: [
          'When calculating successes for this attack, this character adds the number of [Failure] results in both the attack and defense rolls to its total successes.',
          'After this attack is resolved, the defender gains the Bleed and Incinerate special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Limbo Step',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend 1 to 3 power to use this superpower. Place this character within Range X of its current position, where X is the amount of power spent. This superpower can be used only once per Turn.',
      },
      {
        name: 'Scrying Mirrors of Limbo',
        type: 'Passive',
        text: "When this character is defending against a Mystic attack, for each [Wildcard] in the defense roll, it may change 1 of the attacker's [Crit], [Wildcard], or [Hit] results to a Blank. This character gains 1 power for each die changed in this way.",
      },
      {
        name: 'Immunity [Incinerate]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Magik_FB.webp',
    imageFocus: {
      x: 50,
      y: 49,
      zoom: 1.05,
      pan: 48,
    },
    expansion: 'CP57',
  },
  {
    index: 'lizard',
    name: 'Lizard',
    alias: 'Curtis Connor',
    statistics: {
      health: 6,
      speed: 'M',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Spider-Foes'],
    attacks: [
      {
        name: 'Tail Whip',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Cold-Blooded',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Bleed and Slow special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Biochemical Breakthrough',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Thick Hide',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Healing Factor [1], Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Lizard_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 50,
    },
    expansion: 'CP58',
  },
  {
    index: 'kraven',
    name: 'Kraven',
    alias: 'Sergei Nikolaevich Kravinoff',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Kukri Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'After this attack is resolved, the defender gains the Bleed special condition.',
          '[Wildcard] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
      {
        name: 'Spear Thrust',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If this character has already attacked the defender during its Activation this Turn with a Kukri Strike attack, add 3 dice to this attack roll.',
          'After this attack is resolved, if this character has Advanced or been Placed during its Activation this Turn, it may Advance Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Corner the Beast',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3 of this character. Until the end of its next Activation, each time the chosen character Advances or Climbs, it suffers 1 damage. If the chosen character has the Wall Crawler Passive superpower, it loses the Wall Crawler Passive superpower until the end of its next Activation.',
      },
      {
        name: 'Expert Tracker',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character. Allied characters roll 1 additional attack die when attacking the chosen character this Round.',
      },
      {
        name: 'Elixir of Calypso',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack or defense rolls.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Kraven_FB.webp',
    imageFocus: {
      x: 50,
      y: 50.5,
      zoom: 1.01,
      pan: 50,
    },
    expansion: 'CP58',
  },
  {
    index: 'gambit',
    name: 'Gambit',
    alias: 'Remy LeBeau',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Brotherhood of Mutants', 'Servants of the Apocalypse', 'Uncanny X-Men'],
    attacks: [
      {
        name: 'Bo Staff',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 3 or less, this character may Push it away Short.',
          },
        ],
      },
      {
        name: 'Kinetic Ace',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
      {
        name: '52 Card Pickup',
        range: 'B4',
        damage: 5,
        cost: 3,
        type: 'Energy',
        desc: [
          '[Wildcard] [Wildcard] Stun: After each attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After each attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'A Little Something Extra',
        type: 'Reactive',
        cost: 1,
        text: 'While this character is attacking, during the Modify Dice step, it may use this superpower. This character may change 1 [Hit] in its attack roll to a [Wildcard].',
      },
      {
        name: 'Enhanced Agility',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, it may use this superpower. The attacking character suffers 1 damage. This character may Advance Short.',
      },
      {
        name: 'The Cards Always Be in My Favor',
        type: 'Passive',
        text: 'When this character is attacking, defending, or dodging, each [Wildcard] in its roll counts as 2 successes.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Gambit_FB.webp',
    imageFocus: {
      x: 50,
      y: 56.5,
      zoom: 1.15,
      pan: 48,
    },
    expansion: 'CP60',
  },
  {
    index: 'rogue',
    name: 'Rogue',
    alias: 'Anna Marie LeBeau',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Brotherhood of Mutants', 'Uncanny X-Men'],
    attacks: [
      {
        name: 'Absorbing Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Sap Power Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this : character gains that amount of power.',
        ],
      },
      {
        name: 'Southern Hospitality',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Marvelous Strength',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less and within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Mutant Absorption',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 2 of this character. Roll 5 dice. The chosen character loses power equal to the number of [Crit], [Wildcard], and [Hit] results. If the chosen character would lose more power than it has, it suffers 1 damage for each power it could not lose. The chosen character does not gain power for damage suffered in this way. This superpower can be used only once per Turn.',
      },
      {
        name: 'Kree-Mutant Physiology',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Flight, Immunity [Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Rogue_FB.webp',
    imageFocus: {
      x: 50,
      y: 44.3,
      zoom: 1.33,
      pan: 51,
    },
    expansion: 'CP60',
  },
  {
    index: 'sin',
    name: 'Sin',
    alias: 'Sinthea Schmidt',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Criminal Syndicate', 'Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Automatic Pistol',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'Rapid Fire: After this attack is resolved, this character may make 1 additional Automatic Pistol attack. This additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
      },
      {
        name: 'Make it Personal',
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] Insult to Injury: After this attack is resolved, this character may make 1 additional Make it Personal attack without paying the power cost. This additional attack must target the original defender, is a Mystic attack instead of its normal type, and does not have the Insult to Injury special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Insult to Injury',
            text: 'Insult to Injury: After this attack is resolved, this character may make 1 additional Make it Personal attack without paying the power cost. This additional attack must target the original defender, is a Mystic attack instead of its normal type, and does not have the Insult to Injury special rule.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Red Mayhem (Affiliation: Cabal)',
        type: 'Leadership',
        text: 'During the Cleanup Phase, resolve the following effects in either order: • Roll a die for each objective token contested by an allied character. If the result is a [Crit], [Wildcard], or [Hit], Push each enemy character contesting the objective Away from it Short. • Roll a die for each enemy character holding an Asset token within Range 2 of an allied character. If the result is a [Crit], [Wildcard], or [Hit], the enemy character drops 1 Asset token of your choice.',
      },
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes an attack action followed by a move action. This superpower can be used only once per turn.',
      },
      {
        name: 'Partners in Crime',
        type: 'Active',
        cost: 0,
        text: "At the end of this character's Activation, if it is within Range 4 of an allied Brock Rumlow, this character may use this superpower. If the allied Brock Rumlow does not have an activated token, it may Activate before your Turn ends.",
      },
      {
        name: 'Heir to the Wicked',
        type: 'Passive',
        text: 'When this character is damaged by an enemy or allied effect, after the effect is resolved, this character gains 1 power.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/SinPhoto.webp',
    imageFocus: {
      x: 50,
      y: 59.8,
      zoom: 2.05,
      pan: 38,
    },
    expansion: 'CP61',
  },
  {
    index: 'viper',
    name: 'Viper',
    alias: 'Ophelia Sarkissian',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Hydra', 'Intelligencia'],
    attacks: [
      {
        name: 'Poisoned Blade',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'Poison: After this attack is resolved, the defender gains the Poison special condition.',
          '[Wildcard] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
      {
        name: "Assassin's Pistol",
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Pursuit: After this attack is resolved, this character may Advance Toward the defender Short.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: After this attack is resolved, this character may Advance Toward the defender Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Viper Strike',
        range: 3,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'If the defender has the Poison special condition, this character may reroll up to 2 of its attack dice.',
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          '[Wildcard] Venom: After this attack is resolved, the defender gains the Slow and Stun special conditions.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Venom',
            text: 'Venom: After this attack is resolved, the defender gains the Slow and Stun special conditions.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Displacement Ring',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Coiled Serpent',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack within Range 2, it may use this superpower. Instead of rolling dice equal to its Defense, it rolls 5 defense dice. Then, after the attack is resolved, if this character suffered no damage from the attack, the attacker suffers 2 damage.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/ViperPHOTO.webp',
    imageFocus: {
      x: 50,
      y: 52,
      zoom: 1.3,
      pan: 70,
    },
    expansion: 'CP61',
  },
  {
    index: 'ms-marvel',
    name: 'Ms. Marvel',
    alias: 'Kamala Khan',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Inhumans'],
    attacks: [
      {
        name: 'Morpho-Punch',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Toward this character Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Toward this character Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Embiggen',
        type: 'Active',
        cost: 3,
        text: 'This character transforms into Ms. Marvel (Embiggened). This superpower can be used only once per Turn.',
      },
      {
        name: 'Take Out the Trash',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 2 or less and within Range 3, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/MsMarvel_FB.webp',
    imageFocus: {
      x: 50,
      y: 53,
      zoom: 1.6,
      pan: 60,
    },
    expansion: 'CP62',
  },
  {
    index: 'ms-marvel-embiggen',
    name: 'Ms. Marvel (Embiggened)',
    alias: 'Kamala Khan',
    statistics: {
      health: 6,
      speed: 'M',
      height: 4,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Inhumans'],
    attacks: [
      {
        name: 'High Five',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: 'Morphogenetics',
        type: 'Passive',
        text: "When making attacks, if the defender is smaller than this character, this character may reroll 2 of its attack dice. Additionally, at the end of this character's Activation, it transforms into Ms. Marvel (Normal).",
      },
      {
        name: 'Polymorph',
        type: 'Passive',
        text: 'This character may interact with objective tokens within Range 2 of it instead of the normal Range 1.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/MsMarvel_FB.webp',
    imageFocus: {
      x: 50,
      y: 46,
      zoom: 1.1,
      pan: 22,
    },
    expansion: 'CP62',
  },
  {
    index: 'scarlet-witch',
    name: 'Scarlet Witch',
    alias: 'Wanda Maximoff',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['A-Force', 'Avengers', 'Defenders', 'Brotherhood of Mutants', 'Convocation'],
    attacks: [
      {
        name: 'Hex Bolt',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Failure] Chaos Magic: After this attack is resolved, for each [Failure] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Hex, Incinerate, or Poison.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Chaos Magic',
            text: 'Chaos Magic: After this attack is resolved, for each [Failure] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Hex, Incinerate, or Poison.',
          },
        ],
      },
      {
        name: 'Cruel Twist',
        range: 3,
        damage: 8,
        cost: 6,
        type: 'Mystic',
        desc: [
          'The defender does not add [Crit] results in its defense roll to its total successes and cannot add additional dice to its defense roll as a result of [Crit] results.',
          "[Failure] Reality Contortion: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Reality Contortion',
            text: "Reality Contortion: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Telekinesis',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Curse',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is damaged by an enemy effect, after the effect is resolved, it may use this superpower. The enemy character that caused the effect gains the Judgment special condition.',
      },
      {
        name: 'Chosen of Chthon',
        type: 'Passive',
        text: 'When attacking, defending, or dodging, this character adds [Failure] results in its rolls to its total successes.',
      },
      {
        name: 'Hex Field',
        type: 'Passive',
        text: 'Enemy characters performing a Shake action while within Range 3 of this character may not remove the Hex, Judgment, or Poison special conditions.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/ScarletWitchTerrain_FB.webp',
    imageFocus: {
      x: 50,
      y: 50.5,
      zoom: 1.02,
      pan: 38,
    },
    expansion: 'CP63',
  },
  {
    index: 'quicksilver',
    name: 'Quicksilver',
    alias: 'Pietro Maximoff',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Brotherhood of Mutants', 'Inhumans', 'X-Factor'],
    attacks: [
      {
        name: 'Supersonic Strike',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Crit] [Block] Dash: After this attack is resolved, this character may Advance Short.',
          '[Wildcard] [Hit] Velocity: After this attack is resolved, this character may make a Supersonic Strike attack. This attack may not target the original defender.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Dash',
            text: 'Dash: After this attack is resolved, this character may Advance Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Velocity',
            text: 'Velocity: After this attack is resolved, this character may make a Supersonic Strike attack. This attack may not target the original defender.',
          },
        ],
      },
      {
        name: 'Cyclonic Vortex',
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Speedster',
        type: 'Active',
        cost: 2,
        text: 'This character drops all objective tokens it is holding. Then it Advances Long. This superpower can be used only once per Turn.',
      },
      {
        name: "Can't Catch Me",
        type: 'Reactive',
        cost: 3,
        text: "When this character is targeted by an attack, it may use this superpower. This character Advances Short. If, at the end of the Advance, this character is outside of the attack's Range or the attacker's LOS, the attack ends. If it is the attacker's Activation and the attack did not target multiple characters, the attacker may make another action. This superpower can be used only once per Turn.",
      },
      {
        name: 'Supersonic Reflexes',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/QuicksilverTerrain_FB.webp',
    imageFocus: {
      x: 50,
      y: 49.3,
      zoom: 1.13,
      pan: 44,
    },
    expansion: 'CP63',
  },
  {
    index: 'ancient-one',
    name: 'Ancient One',
    alias: 'Ancient One',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 5,
    },

    affiliation: ['Convocation', 'Defenders'],
    attacks: [
      {
        name: 'Shards of the Seraphim',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change one of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change one of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Fangs of Farallah',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'If this attack deals damage, after this attack is resolved, the defender gains the Poison special condition.',
        ],
      },
      {
        name: 'Astral Strike',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Mystic',
        desc: [
          'The defender does not add [Crit] results in its defense roll to its total successes and cannot add additional dice to its defense roll as a result of [Crit] results.',
          'If this attack deals damage, after this attack is resolved, the defender gains the Stagger special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Mists of Hoggoth',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Winds of Watoomb',
        type: 'Reactive',
        cost: 3,
        text: 'When this character is targeted by an attack, it may use this superpower. Push the attacker Toward this character Short.',
      },
      {
        name: 'Keeper of the Eye of Agamotto',
        type: 'Passive',
        text: 'When this character is making a defense or dodge roll, it may reroll up to 2 of its defense or dodge dice. Additionally, during the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/AncientOne_FB.webp',
    imageFocus: {
      x: 50,
      y: 48.1,
      zoom: 1.12,
      pan: 47,
    },
    expansion: 'CP64',
  },
  {
    index: 'baron-mordo',
    name: 'Baron Mordo',
    alias: 'Karl Amadeus Mordo',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 2,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Convocation'],
    attacks: [
      {
        name: 'Staff of the Living Tribunal',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard]Push: If the defender is Size 2 or less, before damage is dealt, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: If the defender is Size 2 or less, before damage is dealt, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Bolts of Bishru',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Hex: After this attack is resolved, the defender gains the Hex special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Hex',
            text: 'Hex: After this attack is resolved, the defender gains the Hex special condition.',
          },
        ],
      },
      {
        name: 'Rains of Raggadorr',
        range: 4,
        damage: 7,
        cost: 4,
        type: 'Mystic',
        desc: [
          'Burning Rain: After this attack is resolved, the defender gains the Incinerate and Poison special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Master of the Occult',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 2 power. This superpower can be used only once per Turn.',
      },
      {
        name: 'Soul Barb',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3 of this character with 1 or more of the following special conditions: Hex, Incinerate, Poison, or Slow. Choose 1 of these special conditions on that character. Each enemy character within Range 2 of the chosen character gains the chosen special condition.',
      },
      {
        name: 'Ferocity of Cyttorak',
        type: 'Reactive',
        cost: 2,
        text: 'When another allied character within Range 3 of this character makes an attack, during the Create Attack Dice Pool step, this character may use this superpower. The attacker adds 2 dice to its attack roll. After the attack is resolved, the attacker suffers 1 damage. This superpower can be used only once per Turn.',
      },
      {
        name: 'Vaulting Boots of Valtorr',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is Pushed, after the effect is resolved, it may use this superpower. This character Advances Short.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Mordo_FB.webp',
    imageFocus: {
      x: 50,
      y: 50.5,
      zoom: 1.05,
      pan: 49,
    },
    expansion: 'CP64',
  },
  {
    index: 'doctor-voodoo',
    name: 'Doctor Voodoo',
    alias: 'Jericho Drumm',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 4,
    },

    affiliation: ['Avengers', 'Convocation', 'Midnight Sons'],
    attacks: [
      {
        name: 'Spirit Venom',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          '[Hit] [Hit] Spiritual Strength: After this attack is resolved, if the defender is Size 2 or less, Throw it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Spiritual Strength',
            text: 'Spiritual Strength: After this attack is resolved, if the defender is Size 2 or less, Throw it Short.',
          },
        ],
      },
      {
        name: 'Staff of Legba',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Mystic',
        desc: [
          '[Wildcard] Power Burn: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll. The defender suffers 1 damage for each power lost in this way, and does not gain power for damage suffered as a result of Power Burn.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Power Burn',
            text: 'Power Burn: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll. The defender suffers 1 damage for each power lost in this way, and does not gain power for damage suffered as a result of Power Burn.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Possession',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend any number of power to use this superpower. Choose an enemy character within Range 3 of this character that has a Threat equal to or lower than the amount of power spent to use this superpower. Move the Brother Daniel token to the chosen character. That character drops all objective tokens it is holding. While that character has the Brother Daniel token, it cannot hold objective tokens.',
      },
      {
        name: 'Recall Spirit',
        type: 'Reactive',
        cost: 3,
        text: 'When this character is targeted by an attack, it may use this superpower. Move the Brother Daniel token to this character from anywhere.',
      },
      {
        name: 'Spirit of Brother Daniel',
        type: 'Passive',
        text: "This character begins the Game with a Brother Daniel token. While this character has the token, add 2 dice to all of its defense and dodge rolls. Whenever this character is Dazed, or another character is Dazed or KO'd while it has the Brother Daniel token, move the token to this character. This character cannot have a Brother Daniel token except the one it begins the game with. When this character is removed from the battlefield, remove its Brother Daniel token from the Game. Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Failure].",
      },
      {
        name: 'Flight, Immunity [Hex, Incinerate]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Doctor-Voodoo-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 48.1,
      zoom: 1.05,
      pan: 48,
    },
    expansion: 'CP65',
  },
  {
    index: 'hood',
    name: 'Hood',
    alias: 'Parker Robbins',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Hex Shot',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Rapid Fire: After this attack is resolved, this character may make 1 additional Hex Shot attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make 1 additional Hex Shot attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
      {
        name: 'Dark Lightning',
        range: 3,
        damage: 6,
        cost: 3,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, the defender gains the Shock special condition.',
          '[Wildcard] Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] in the attack roll. The chosen characters suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Arc',
            text: 'Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] in the attack roll. The chosen characters suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Black Arts',
        type: 'Active',
        cost: 3,
        text: 'Choose another allied character within Range 3 of this character. The chosen character may remove up to 3 damage. If it does, the chosen character gains the Bleed special condition. A character may be affected by this superpower only once per Round.',
      },
      {
        name: 'Invisibility Cloak',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack or would make a dodge roll, it may use this superpower. This character uses its Mystic Defense to defend or dodge. During this defense or dodge roll, this character adds Blanks in its roll to its total successes.',
      },
      {
        name: 'Possessed by Nisanti',
        type: 'Passive',
        text: 'When this character suffers damage from an enemy effect, after the effect is resolved, this character may transform into Hood (Possessed). If this character would be Dazed, before being Dazed, it transforms into Hood (Possessed), then it is Dazed.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Hood-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 45.7,
      zoom: 1.18,
      pan: 46,
    },
    expansion: 'CP65',
  },
  {
    index: 'hood-possessed',
    name: 'Hood (Possessed)',
    alias: 'Parker Robbins',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Razor Talons',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "After this attack is resolved, if the defender was Dazed or KO'd by this attack, this character transforms into Hood (Normal).",
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Empowered Dark Lightning',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, the defender gains the Shock special condition.',
          'After this attack is resolved, this character transforms into Hood (Normal).',
          '[Wildcard] Empowered Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] in the attack roll. The chosen characters suffer 2 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Empowered Arc',
            text: 'Empowered Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] in the attack roll. The chosen characters suffer 2 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Demonic Resilience',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 2, to a minimum of 1.',
      },
      {
        name: 'Mystic Vulnerability',
        type: 'Passive',
        text: 'While defending against a Mystic attack, this character does not add additional dice to its defense roll as a result of [Crit] results. If this character is damaged by a Mystic attack, after the attack is resolved it transforms into Hood (Normal). If this character would be Dazed by a Mystic attack, before being Dazed, it transforms into Hood (Normal), then it is Dazed.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CP65-1.webp',
    imageFocus: {
      x: 78,
      y: 66,
      zoom: 1.55,
    },
    expansion: 'CP65',
  },
  {
    index: 'doctor-strange-sorcerer-supreme',
    name: 'Doctor Strange, Sorcerer Supreme',
    alias: 'Stephen Vincent Strange',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 5,
    },

    affiliation: ['Convocation', 'Defenders'],
    attacks: [
      {
        name: 'Baleful Bolts of Balthakk',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Deadly Daggers of Daveroth',
        range: 5,
        damage: 6,
        cost: 1,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical, Energy, or Mystic.",
          'If this attack deals damage, after this attack is resolved, the defender gains the Poison special condition.',
        ],
      },
      {
        name: 'Shining Circle of the Seraphim',
        range: 'A2',
        damage: 7,
        cost: 6,
        type: 'Mystic',
        desc: [
          'Allied characters in Range of this attack do not suffer damage from it.',
          '[Wildcard]Cleanse: After each attack is resolved, remove 1 special condition from this character and each allied character within Range 2 of it.',
          '[Wildcard][Block]Salve: After each attack is resolved, remove 1 damage from this character and each allied character within Range 2 of it.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Cleanse',
            text: 'Cleanse: After each attack is resolved, remove 1 special condition from this character and each allied character within Range 2 of it.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Salve',
            text: 'Salve: After each attack is resolved, remove 1 damage from this character and each allied character within Range 2 of it.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Scalpel of Strange',
        type: 'Active',
        cost: 4,
        text: 'Choose this character or a character within Range 2 and Place it within Range 3 of its current position. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'Chosen of the Vishanti',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 2 additional power.',
      },
      {
        name: 'Eye of Agamotto',
        type: 'Passive',
        text: 'This character can modify and reroll [Failure] results. When this character is attacking, defending, or dodging, it may reroll all of its dice.',
      },
      {
        name: 'Mystic Armor of Strange',
        type: 'Passive',
        text: "When this character is defending against an Energy or Mystic attack, for each [Wildcard] in the defense roll, it may change one of the attacker's [Crit], [Wildcard], or [Hit] results to a Blank. This character gains 1 power for each die changed in this way.",
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/DoctorStrange_FB.webp',
    imageFocus: {
      x: 50,
      y: 55,
      zoom: 1.15,
      pan: 44,
    },
    expansion: 'CP67',
  },
  {
    index: 'clea',
    name: 'Clea',
    alias: 'Clea',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Convocation', 'Defenders'],
    attacks: [
      {
        name: 'Demon Claws of Denak',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Icy Tendrils of Ikthalon',
        range: 4,
        damage: 6,
        cost: 3,
        type: 'Mystic',
        desc: [
          '[Hit] Slow: After this attack is resolved, the defender gains the Slow special condition.',
          '[Wildcard] [Hit] Stun: After this attack is resolved, the defender gains the Stun special condition.',
          '[Crit] [Wildcard] [Hit] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After this attack is resolved, the defender gains the Slow special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Descendant of the Faltine',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 3 power. Roll 5 dice. If the roll contains any [Failure] results, this character suffers 2 damage. This superpower can be used only once per Turn.',
      },
      {
        name: "Oshtur's Mighty Hand",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 2 or less and within Range 3, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Vapors of Dormammu',
        type: 'Active',
        cost: 3,
        text: 'Choose this character or another allied character within Range 4 and Place it within Range 2 of its current position. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'Talons of Farallah',
        type: 'Reactive',
        cost: 3,
        text: 'When this character or another allied character within Range 4 of this character makes an attack, during the Create Attack Dice Pool step, this character may use this superpower. The attacker adds 2 dice to its attack roll. If that attack deals damage and the defender has a Threat of 5 or more, after the attack is resolved, the defender gains the Judgment special condition. This superpower can be used only once per Turn.',
      },
      {
        name: 'Immunity [Incinerate]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Clea_FB.webp',
    imageFocus: {
      x: 50,
      y: 44.2,
      zoom: 1.22,
      pan: 51,
    },
    expansion: 'CP67',
  },
  //CP68 Sanctum Sanctorum
  //CP69 ?/?
  //CP70 ?/?
  {
    index: 'honey-badger',
    name: 'Honey Badger',
    alias: 'Gabrielle Kinney',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 3,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['New Mutants', 'Servants of the Apocalypse', 'Uncanny X-Men', 'Weapon X', 'X-Force'],
    attacks: [
      {
        name: 'Claw Slash',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Hamstring',
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Slow and Bleed special conditions.',
          '[Wildcard] Elusive: After this attack is resolved, this character may Advance Medium.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Medium.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Too Dangerous to Ignore',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character within Range 2 of this character targets another allied character with an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Anklebiter',
        type: 'Passive',
        text: 'This character cannot Contest or Interact with Secure objective tokens. Additionally, when an enemy character within Range 1 of this character is attacked by another allied character, that enemy character rolls 1 less defense die.',
      },
      {
        name: "Lil' Sis",
        type: 'Passive',
        text: 'When an allied Laura Kinney within Range 3 of this character is damaged by an enemy effect, after the effect is resolved, this character may Advance Medium Toward the character that damaged Laura Kinney. This character may move only once per Turn as a result of this superpower.',
      },
      {
        name: 'Healing Factor [1]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 4,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Honeybadger_FB.webp',
    imageFocus: {
      x: 50,
      y: 49.5,
      zoom: 1.4,
      pan: 51,
    },
    expansion: 'CP71',
  },
  {
    index: 'x-23',
    name: 'X-23',
    alias: 'Laura Kinney',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['New Mutants', 'Uncanny X-Men', 'Weapon X', 'X-Force'],
    attacks: [
      {
        name: 'Adamantium Slash',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Claw Rush',
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Frenzy',
        type: 'Reactive',
        cost: 2,
        text: "When this character Dazes or KO's an enemy character with an attack during its Activation, after that attack is resolved, this character may use this superpower. This character Advances Short then makes an Adamantium Slash attack. This superpower can be used only once per Turn.",
      },
      {
        name: 'Assassin Training',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack or defense rolls.',
      },
      {
        name: 'Big Sis',
        type: 'Passive',
        text: 'When an allied Gabrielle Kinney within Range 3 of this character is damaged by an enemy effect, after the effect is resolved, this character may Advance Medium Toward the character that damaged Gabrielle Kinney. This character may move only once per Turn as a result of this superpower.',
      },
      {
        name: 'Healing Factor [2]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/X-23_FB.webp',
    imageFocus: {
      x: 50,
      y: 45.7,
      zoom: 1.21,
      pan: 53,
    },
    expansion: 'CP71',
  },
  {
    index: 'sentinel-mk-iv',
    name: 'Sentinel MK IV',
    alias: '',
    statistics: {
      health: 8,
      speed: 'S',
      height: 5,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Sentinels'],
    attacks: [
      {
        name: 'Plasma Blast',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'During the Pay power Cost step of this attack, this character may spend up to 2 additional power. Add 1 die to the attack for each power spent this way.',
        ],
      },
      {
        name: 'Suppression Protocols',
        range: 3,
        damage: 8,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] Suppression: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Incinerate, Shock, or Slow.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppression',
            text: 'Suppression: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Incinerate, Shock, or Slow.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Restraint Cables',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 4 and in LOS. Push the chosen character Toward this character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Master Mold',
        type: 'Passive',
        text: 'When building a Roster or a Squad, a player may include 2 of this character instead of the normal 1.',
      },
      {
        name: 'Power Matrix',
        type: 'Passive',
        text: "At the end of this character's Activation, it gains 2 power.",
      },
      {
        name: 'Sentinel Programming',
        type: 'Passive',
        text: 'This character cannot be Advanced or Pushed by Mystic attacks or enemy superpowers. When defending against Mystic attacks, this character counts [Wildcard] results in the defense roll as 2 successes.',
      },
      {
        name: 'Acceptable Collateral Damage',
        type: 'Passive',
        text: 'This character may end an Advance or a Climb partially overlapping interactive terrain features of Size 2 or less. If it would, destroy those terrain features before that movement ends.',
      },
      {
        name: 'Flight, Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      attacks: [
        {
          name: 'Plasma Leak',
          range: 2,
          damage: 5,
          cost: 0,
          type: 'Energy',
          desc: [
            'Before damage is dealt, this character gains 1 power.',
            '[Wildcard] System Overload: After this attack is resolved, this character and each other character within Range 2 of it suffers 1 damage. Then this character loses 1 power.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'System Overload',
              text: 'System Overload: After this attack is resolved, this character and each other character within Range 2 of it suffers 1 damage. Then this character loses 1 power.',
            },
          ],
        },
        {
          name: 'Suppression Protocols',
          range: 3,
          damage: 8,
          cost: 3,
          type: 'Physical',
          desc: [
            '[Wildcard] Suppression: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Incinerate, Shock, or Slow.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Suppression',
              text: 'Suppression: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Incinerate, Shock, or Slow.',
            },
          ],
        },
      ],
      superpowers: [
        {
          name: 'Restraint Cables',
          type: 'Active',
          cost: 2,
          text: 'Choose an enemy character within Range 4 and in LOS. Push the chosen character Toward this character Short. This superpower can be used only once per Turn.',
        },
        {
          name: 'Damaged Power Matrix',
          type: 'Passive',
          text: "At the end of this character's Activation, it gains 1 power.",
        },
        {
          name: 'Master Mold',
          type: 'Passive',
          text: 'When building a Roster or a Squad, a player may include 2 of this character instead of the normal 1.',
        },
        {
          name: 'Sentinel Programming',
          type: 'Passive',
          text: 'This character cannot be Advanced or Pushed by Mystic attacks or enemy superpowers. When defending against Mystic attacks, this character counts [Wildcard] results in the defense roll as 2 successes.',
        },
        {
          name: 'Acceptable Collateral Damage',
          type: 'Passive',
          text: 'This character may end an Advance or a Climb partially overlapping interactive terrain features of Size 2 or less. If it would, destroy those terrain features before that movement ends.',
        },
        {
          name: 'Flight, Immunity [Bleed, Poison]',
          type: 'Passive',
        },
      ],
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/CP51-Transparent.webp',
    expansion: 'CP51',
  },
  {
    index: 'mephisto',
    name: 'Mephisto, Lord of Temptation',
    alias: 'Mephisto',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },
    affiliation: ['Cabal', 'Criminal Syndicate', 'Legion of the Lost'],
    attacks: [
      {
        name: 'Hellfire Lash',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Infernal Bargain',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          "After this attack is resolved, if damage was dealt, this character gains 1 Devil's Deal token.",
          'If this attack would deal 1 or more damage, it deals 1 damage instead.',
        ],
      },
      {
        name: 'Termination Clause',
        range: 'B4',
        damage: 6,
        cost: 5,
        type: 'Energy',
        desc: [
          "For each Devil's Deal token this character has, add 1 die to its attack rolls for this attack.",
          'After each attack is resolved, the defender gains the Incinerate special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: "Devil's Due",
        type: 'Active',
        cost: 1,
        text: "Choose an enemy character within Range 3 of this character. Spend 1 Devil's Deal token. If you do, roll 5 dice. For each [Wildcard] rolled, the chosen character loses 1 power and this character gains 1 power. Then for each [Hit] rolled, the chosen character suffers 1 damage. A character can be affected by this superpower only once per Round.",
      },
      {
        name: 'How Can Ibe of Service?',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3. Place this character within Range 1 of it. Then this character makes an Infernal Bargain attack targeting that character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Meet my Associate',
        type: 'Reactive',
        cost: 1,
        text: "When this character is targeted by an attack, it may use this superpower. Spend 1 Devil's Deal token. If you do, choose another allied character within Range 3 and Place it within Range 1 of this character. Then the chosen character becomes the new target of the attack regardless of Range and LOS.",
      },
      {
        name: 'Demonic Contract',
        type: 'Passive',
        text: "This character may have a maximum of 3 Devil's Deal tokens at any time and begins the game with 1 Devil's Deal token. During the Power Phase, this character gains 1 additional power for each Devil's Deal token it has.",
      },
      {
        name: 'Immunity [Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/08/CP66-Product-Image.webp',
    imageFocus: {
      x: 49.6,
      y: 47.8,
      zoom: 1.05,
    },
    expansion: 'CP66',
  },
  {
    index: 'shang-chi',
    name: 'Shang-Chi',
    alias: 'Zheng Shang-Chi',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },
    affiliation: ['Avengers', 'Defenders'],
    attacks: [
      {
        name: 'Ten Thousand Shapes Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Mystic.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Crit] [Block] [Failure] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
      {
        name: 'Rising Phoenix Kick',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'After this attack is resolved, Place this character within Range 1 of the defender.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hidden Flower Under the Leaves',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes a move action followed by a Ten Thousand Shapes Strike attack. This superpower can be used only once per Turn.',
      },
      {
        name: 'Dragon Chases its Tail',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved, if the attacking character is within Range 2 and this character did not suffer damage from the attack, this character may use this superpower. Throw the enemy character Short.',
      },
      {
        name: 'Five Elements Fist',
        type: 'Reactive',
        cost: 1,
        text: 'When this character makes a Ten Thousand Shapes Strike attack, before damage is dealt, it may use this superpower. Choose and resolve 1 of the following effects: • Flow like Water: This character Advances Short. • One-Inch Punch: Choose an enemy character within Range 1 and of Size 3 or less. Push the chosen character Away Short.',
      },
      {
        name: 'Supreme Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against an attack, if the attacker is within Range 3, this character adds Blanks in its defense roll to its total successes.',
      },
    ],
    injured: {
      attacks: [
        {
          name: 'Ten Thousand Shapes Strike',
          range: 2,
          damage: 6,
          cost: 0,
          type: 'Physical',
          desc: [
            "Before choosing a target, this character chooses whether this attack's type is Physical or Mystic.",
            'After this attack is resolved, this character gains power equal to the damage dealt.',
            '[Crit] [Block] [Failure] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          ],
          special: [
            {
              wildcardcost: '',
              skullcost: '',
              critcost: '1',
              keyword: 'Stagger',
              text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
            },
          ],
        },
        {
          name: 'Dim Mak',
          range: 2,
          damage: 10,
          cost: 5,
          type: 'Mystic',
          desc: [
            'After this attack is resolved, if the defender has the Stagger special condition, it loses the Stagger special condition and gains an Activated token.',
          ],
        },
      ],
      superpowers: [
        {
          name: 'Hidden Flower Under the Leaves',
          type: 'Active',
          cost: 2,
          text: 'Action: This character makes a move action followed by a Ten Thousand Shapes Strike attack. This superpower can be used only once per Turn.',
        },
        {
          name: 'Sixty-Four Infinite Palms',
          type: 'Reactive',
          cost: 2,
          text: 'When this character makes a Ten Thousand Shapes Strike attack, before damage is dealt, it may use this superpower. Choose and resolve 1 of the following effects: • Cleansing Strike: This character removes up to 1 damage and up to 1 special condition from itself. • One-Inch Punch: Choose an enemy character within Range 1 and of Size 3 or less. Push the chosen character Away Short.',
        },
        {
          name: 'Wild Goose Leaves the Flock',
          type: 'Reactive',
          cost: 3,
          text: 'After an attack against this character is resolved, if the attacking character is within Range 2, this character may use this superpower. This character may Advance Short. Then Place the attacking character within Range 1 of this character. This superpower can be used only once per Turn.',
        },
        {
          name: 'Supreme Martial Artist',
          type: 'Passive',
          text: 'When this character is defending against an attack, if the attacker is within Range 3, this character adds Blanks in its defense roll to its total successes.',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP69_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 52,
      zoom: 1.22,
      pan: 48,
    },
    expansion: 'CP69',
  },
  {
    index: 'silver-sable',
    name: 'Silver Sable',
    alias: 'Silvija Sablinova',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },
    affiliation: ['Criminal Syndicate', 'Defenders', 'Web Warriors'],
    attacks: [
      {
        name: 'Tactical Takedown',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Crit] Tranquilized: After this attack is resolved, the defender gains the Root special condition.',
          '[Crit] [Wildcard] Bringing You In: After this attack is resolved, this character may Push the defender Toward this character Short.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Tranquilized',
            text: 'Tranquilized: After this attack is resolved, the defender gains the Root special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Bringing You In',
            text: 'Bringing You In: After this attack is resolved, this character may Push the defender Toward this character Short.',
          },
        ],
      },
      {
        name: 'Headshot',
        range: 5,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'If the target character is not within Range 3 and does not benefit from Cover, if this attack would deal damage, increase the amount dealt by 2.',
          '[Crit] Concussion: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Concussion',
            text: 'Concussion: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Shot Caller',
        type: 'Active',
        cost: 3,
        text: 'Choose another allied character within Range 4 and Advance it Short. Then the chosen character gains 1 power. A character can be affected by this superpower only once per Turn.',
      },
      {
        name: 'Want My Help? Pay Up.',
        type: 'Reactive',
        cost: 0,
        text: 'When another allied character within Range 4 of this character makes an attack, during the Create Attack Dice Pool step of the attack, this character may use this superpower. The allied character loses 2 power. If it does, this character gains 1 power, and the allied character adds 1 die to its attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Sniper Nest',
        type: 'Passive',
        text: 'When this character is targeted by a Physical or Energy attack, if this character is overlapping a terrain feature of Size 3 or more and the attacking character is not overlapping the same terrain feature, this character adds 2 dice to its defense roll.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      superpowers: [
        {
          name: 'Shot Caller',
          type: 'Active',
          cost: 3,
          text: 'Choose another allied character within Range 4 and Advance it Short. Then the chosen character gains 1 power. A character can be affected by this superpower only once per Turn.',
        },
        {
          name: 'Protect the Asset!',
          type: 'Reactive',
          cost: 2,
          text: 'When an enemy character within Range 4 of this character targets an allied character with an attack, if the allied character is holding an Asset or Civilian token, this character may use this superpower. After the attack is resolved, this character makes a Tactical Takedown attack targeting the attacking character. This superpower can be used only once per Turn.',
        },
        {
          name: 'Sniper Nest',
          type: 'Passive',
          text: 'When this character is targeted by a Physical or Energy attack, if this character is overlapping a terrain feature of Size 3 or more and the attacking character is not overlapping the same terrain feature, this character adds 2 dice to its defense roll.',
        },
        {
          name: 'Wall Crawler',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP69_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 54.4,
      zoom: 1.59,
      pan: 48,
    },
    expansion: 'CP69',
  },
  {
    index: 'red-skull-hydra',
    name: 'Red Skull (Hydra)',
    alias: 'Johann Schmidt',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Blitz Strike',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] [Hit] Blitz: After this attack is resolved, Push the defender Short. Then this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Blitz',
            text: 'Blitz: After this attack is resolved, Push the defender Short. Then this character may Advance Short.',
          },
        ],
      },
      {
        name: 'Kneel Before Me!',
        range: 2,
        damage: 9,
        cost: 5,
        type: 'Mystic',
        desc: [
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Medium.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Medium.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'World Domination (Affiliation: Hydra)',
        type: 'Leadership',
        text: 'During the Power Phase, allied characters gain 1 power if they are holding or Contesting an objective token.',
      },
      {
        name: 'All-Consuming Obsession',
        type: 'Active',
        cost: 0,
        text: 'This character suffers 1 damage and gains 2 power. This superpower can be used only once per Turn.',
      },
      {
        name: 'Empowered Gauntlets',
        type: 'Reactive',
        cost: 2,
        text: 'When this character makes a Blitz Strike attack, before the Resolve Criticals step, it may use this superpower. Treat each [Failure] result currently in the roll as a [Crit] result for the remainder of the attack.',
      },
      {
        name: 'Leviathan Armor',
        type: 'Passive',
        text: 'During the Power Phase, this character chooses a Shielding Type. The chosen type lasts until a new type is chosen: • Dispersion Field – This character rolls 3 additional dice when defending against Energy attacks and cannot be Pushed or Advanced by the effects of enemy Mystic attacks or enemy superpowers. • Null Field – This character rolls 3 additional dice when defending against Mystic attacks and does not suffer collision damage.',
      },
      {
        name: 'Cut Off One Head...',
        type: 'Passive',
        text: 'If an allied Hydra Troopers is not in play when this character is chosen to Activate, Place them into play within Range 1 of this character. They gain the Stagger special condition and are part of your Squad.',
      },
      {
        name: 'Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/HydraRedSkull_FB-3.webp',
    imageFocus: {
      x: 50,
      y: 60,
      zoom: 1.25,
      pan: 48,
    },
    expansion: 'CP74',
  },
  {
    index: 'hydra-troopers',
    name: 'Hydra Troopers',
    alias: '',
    statistics: {
      health: 2,
      speed: 'S',
      height: 2,
      points: null,
    },
    defence: {
      physical: 1,
      energy: 2,
      mystic: 2,
    },

    affiliation: [],
    attacks: [
      {
        name: 'Hydra Energy Weapons',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [],
      },
    ],
    superpowers: [
      {
        name: 'Hydra Assault',
        type: 'Active',
        cost: 0,
        text: "Action: This character makes a move action. During its next attack action this turn, this character may reroll any number of its attack dice. After the attack is resolved this character is KO'd.",
      },
      {
        name: 'Occupation Force',
        type: 'Passive',
        text: 'This character cannot pick up, hold, or Interact with Extract objective tokens. This character does not have to pay power to Interact with Secure Objective tokens.',
      },
      {
        name: 'Grunts [Red Skull, Master of Hydra]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/Cp74-Transparent-1.webp',
    imageFocus: {
      x: 30,
      y: 47.6,
      zoom: 1.05,
      pan: 0,
    },
    expansion: 'CP74',
  },
  {
    index: 'nick-fury-sr-and-howling-commandos',
    name: 'Nick Fury Sr. and Howling Commandos',
    alias: 'Nick Fury',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Prototype Weapons',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          },
        ],
      },
      {
        name: 'Grenades!',
        range: 3,
        damage: 4,
        cost: 1,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
      },
      {
        name: "The Show's Over",
        range: 3,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          '[Wildcard] Pour It On: After this attack is resolved, this character may make a Prototype Weapons attack.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pour It On',
            text: 'Pour It On: After this attack is resolved, this character may make a Prototype Weapons attack.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Siblings in Arms',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 2. Place this character within Range 1 of the chosen character or Place the chosen character within Range 1 of this character. A character can be placed by this superpower only once per Turn.',
      },
      {
        name: 'Got Your Back',
        type: 'Reactive',
        cost: 2,
        text: "When an allied character is Dazed or KO'd by an enemy effect, after the effect is resolved, this character may use this superpower. This character makes a Prototype Weapons attack against the enemy character that caused the effect.",
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/NickFuryHowlingCommandos_FB.webp',
    imageFocus: {
      x: 50,
      y: 55.3,
      zoom: 1.23,
      pan: 48,
    },
    expansion: 'CP75',
  },
  {
    index: 'baron-strucker',
    name: 'Baron Strucker',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Plasma Blast',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'The World is Mine',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character removes 1 damage from itself for each damage dealt.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hydra High Council (Affiliation: Hydra)',
        type: 'Leadership',
        text: 'Once per Turn, after an attack made by an allied character is resolved, if the attack dealt damage, the allied character may use this Leadership ability. Choose 1 special condition the allied character has. If the defending enemy character does not have the chosen special condition, it gains it and then the allied attacking character loses that special condition. Additionally, once per Turn, when an enemy character gains a special condition, the allied character that caused the effect may remove 1 damage from itself.',
      },
      {
        name: 'Deathspore Virus',
        type: 'Active',
        cost: 2,
        text: 'Other characters within Range 3 of this character gain the Poison special condition.',
      },
      {
        name: 'Arrogance',
        type: 'Reactive',
        cost: 1,
        text: 'When this character is attacking, before rolling attack dice, this character may use this superpower. During this attack, add [Failure] in the attack roll to the total number of successes for the attack roll. During this attack, add [Failure] in the defense roll to the total number of successes for the defense roll.',
      },
      {
        name: 'Tactical Insight',
        type: 'Reactive',
        cost: 1,
        text: 'While this character or another allied character within Range 2 is attacking or defending, during the Modify Dice step, this character may use this superpower. That allied character may reroll 1 die in their roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Healing Factor [1]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/BaronStrucker_FB.webp',
    imageFocus: {
      x: 50,
      y: 52.8,
      zoom: 1.06,
      pan: 52,
    },
    expansion: 'CP76',
  },
  {
    index: 'arnim-zola',
    name: 'Arnim Zola',
    alias: '',
    statistics: {
      health: 7,
      speed: 'S',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Prototype Weapons',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical, Energy, or Mystic.",
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Hydra Ingenuity: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Shock, Slow, or Stun.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Hydra Ingenuity',
            text: 'Hydra Ingenuity: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Shock, Slow, or Stun.',
          },
        ],
      },
      {
        name: 'Focused Esp Box Blast',
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Energy',
        desc: [
          'After this attack is resolved, if it dealt damage, this character may Advance the defender Short.',
          '[Wildcard] Slow: After this attack is resolved, the defender gains the Slow special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After this attack is resolved, the defender gains the Slow special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Experimental Enhancements',
        type: 'Active',
        cost: 3,
        text: 'During the next attack made by this character this turn, add 2 dice to its attack roll. After the attack is resolved, if the attack roll contains any [Failure] results, this character suffers 1 damage.',
      },
      {
        name: 'Hydra Engineering',
        type: 'Reactive',
        cost: 'X',
        text: 'While this character or another allied character within Range 4 of this character is attacking or defending, during the Modify Dice step of the attack, this character may spend up to 3 power to use this superpower. For each 1 power spent, this character or the allied character may reroll 1 of their attack or defense dice. After the attack is resolved, if the allied roll contained 1 or more [Failure] results, the allied character gains the Bleed special condition.',
      },
      {
        name: 'Scientific Hubris',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Crit].',
      },
      {
        name: 'Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/ArnimZola_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 51,
    },
    expansion: 'CP76',
  },
  {
    index: 'steve-rogers-captain-america',
    name: 'Steve Rogers, Captain America',
    alias: 'Steve Rogers',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Mighty Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Stars and Stripes Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Block] Flurry: After this attack is resolved, this character may make a Stars and Stripes Strike attack. This additional attack does not have the Flurry special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Flurry',
            text: 'Flurry: After this attack is resolved, this character may make a Stars and Stripes Strike attack. This additional attack does not have the Flurry special rule.',
          },
        ],
      },
      {
        name: "I Don't Like Bullies",
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Medium.',
          '[Wildcard] [Hit] Language!: After the attack is resolved, the defender gains the Stun and Slow special conditions.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Medium.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Language!',
            text: 'Language!: After the attack is resolved, the defender gains the Stun and Slow special conditions.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'On Your Left',
        type: 'Active',
        cost: 2,
        text: 'Advance this character Medium. This superpower can be used only once per Turn.',
      },
      {
        name: "I've Knocked Out Tyrants Over200 Times",
        type: 'Reactive',
        cost: 3,
        text: 'While this character is attacking, during the Modify Dice step of the attack, it may use this superpower. This character may reroll any number of its attack dice.',
      },
      {
        name: 'Vibranium Shield',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/CP77-Captain-America-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 57.1,
      zoom: 1.28,
      pan: 45,
    },
    expansion: 'CP77',
  },
  {
    index: 'the-original-human-torch',
    name: 'The Original Human Torch',
    alias: 'Jim Hammond',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 2,
    },

    affiliation: ['S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Burn Baby Burn',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Immolate: After each attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Immolate',
            text: 'Immolate: After each attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Nova Burst',
        range: 'B2',
        damage: 4,
        cost: 1,
        type: 'Energy',
        desc: [
          'When this attack is chosen, during the Pay power Cost step of the attack, this character may spend up to 7 additional power. Add 1 die to each attack made for each power spent in this way.',
          'After each attack is resolved, the defender gains the Incinerate special condition.',
          'After each attack is resolved, if it dealt damage, this character suffers 1 damage.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Too Hot to Handle',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character within Range 2 of this character. The chosen character drops 1 Asset token it is holding.',
      },
      {
        name: 'Like Touching a Stovetop',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character Pushes or Throws this character, after the effect is resolved, this character may use this superpower. The character that caused this effect suffers 1 damage.',
      },
      {
        name: 'Controlled Burn',
        type: 'Passive',
        text: 'When this character ends an Advance, it gains 1 power for each character within Range 2 of it that has the Incinerate special condition.',
      },
      {
        name: 'Flight, Immunity [Incinerate]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/CP77-Human-Torch-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 52.9,
      zoom: 1.06,
      pan: 51,
    },
    expansion: 'CP77',
  },
  {
    index: 'shadowland-daredevil',
    name: 'Shadowland Daredevil',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate'],
    attacks: [
      {
        name: 'Coordinated Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if there is not an allied Hand Ninjas character in play, Place it in play within Range 1 of this character with an Activated token. It is part of your Squad.',
        ],
      },
      {
        name: 'Baton Snare',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          'Pursuit: Before damage is dealt, this character may Advance Short Toward the defender.',
        ],
      },
      {
        name: "Demon's Devastation",
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'If an allied Hand Ninjas character is within Range 2 of the defender, add 2 dice to the attack roll.',
          '[Wildcard] Vanish: After this attack is resolved, Place this character within Range 2.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Vanish',
            text: 'Vanish: After this attack is resolved, Place this character within Range 2.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Shadow War (Criminal Syndicate)',
        type: 'Leadership',
        text: 'When an allied character attacks an enemy character holding or Contesting an objective token, it may reroll 1 of its attack dice. This Leadership ability can reroll [Failure] results.',
      },
      {
        name: 'Radar Sense',
        type: 'Passive',
        text: 'When defending against Physical or Energy attacks, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Stealth, Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
      defence: {
        physical: 3,
        mystic: 4,
      },
      attacks: [
        {
          name: 'Coordinated Strike',
          range: 2,
          damage: 5,
          cost: 0,
          type: 'Physical',
          desc: [
            'After this attack is resolved, this character gains power equal to the damage dealt.',
            'After this attack is resolved, if there is not an allied Hand Ninjas character in play, Place it in play within Range 1 of this character with an Activated token. It is part of your Squad.',
          ],
        },
        {
          name: 'Baton Snare',
          range: 4,
          damage: 4,
          cost: 0,
          type: 'Physical',
          desc: [
            'This attack ignores LOS, and the defender does not benefit from Cover.',
            'Pursuit: Before damage is dealt, this character may Advance Short Toward the defender.',
          ],
        },
        {
          name: "Demon's Devastation",
          range: 2,
          damage: 7,
          cost: 3,
          type: 'Mystic',
          desc: [
            'If an allied Hand Ninjas character is within Range 2 of the defender, add 2 dice to the attack roll.',
          ],
        },
      ],
      superpowers: [
        {
          name: 'Shadow War (Criminal Syndicate)',
          type: 'Leadership',
          text: 'When an allied character attacks an enemy character holding or Contesting an objective token, it may reroll 1 of its attack dice. This Leadership ability can reroll [Failure] results.',
        },
        {
          name: 'There Is Only the Beast',
          type: 'Active',
          cost: 3,
          text: "The next time the Demon's Devastation attack is used this Activation, its Range becomes A2.",
        },
        {
          name: 'Radar Sense',
          type: 'Passive',
          text: 'When defending against Physical or Energy attacks, this character adds Blanks in its defense roll to its total successes.',
        },
        {
          name: 'Stealth, Wall Crawler',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/ShadowlandDaredevil_FB.webp',
    imageFocus: {
      x: 50,
      y: 48.3,
      zoom: 1.3,
      pan: 50,
    },
    expansion: 'CP79',
  },
  {
    index: 'elektra',
    name: 'Elektra',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Defenders', 'Thunderbolts'],
    attacks: [
      {
        name: 'Ancient Throwing Blades',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'After this attack is resolved, if there is not an allied Hand Ninjas character in play, Place it in play within Range 1 of this character with an Activated token. It is part of your Squad.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Impale',
        range: 1,
        damage: 8,
        cost: 5,
        type: 'Physical',
        desc: [
          'If an allied Hand Ninjas character is within Range 2 of the defender, add 2 dice to the attack roll.',
          'The defender does not add [Crit] results in its defense roll to its total successes and cannot add additional dice to its defense roll as a result of [Crit] results.',
          'After this attack is resolved, this character may Advance Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: "Assassin's Step",
        type: 'Reactive',
        cost: 2,
        text: 'When this character deals damage to an enemy character with an attack, after the attack is resolved, it may use this superpower. Place this character within Range 1 of the enemy character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Martial Prowess',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack within Range 2, it may use this superpower. Instead of rolling dice equal to its Defense, it rolls 5 defense dice. Then, if this character suffered no damage from the attack, after the attack is resolved, the attacker suffers 2 damage.',
      },
      {
        name: 'Out for Blood',
        type: 'Passive',
        text: 'When this character deals damage to an enemy character with an attack or superpower, after the attack or superpower is resolved, this character gains 1 power.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Elektra_FB.webp',
    imageFocus: {
      x: 50,
      y: 50.3,
      zoom: 1.07,
      pan: 47,
    },
    expansion: 'CP79',
  },
  {
    index: 'hand-ninjas',
    name: 'Hand Ninjas',
    alias: '',
    statistics: {
      health: 2,
      speed: 'M',
      height: 2,
      points: null,
    },
    defence: {
      physical: 1,
      energy: 1,
      mystic: 2,
    },

    affiliation: [],
    attacks: [
      {
        name: 'Ninja Weapons',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          '[Wildcard] [Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Ninja Vanish',
        type: 'Active',
        cost: 0,
        text: "Action: Move one objective token being held by this character to another allied character within Range 3. The allied character is now holding that token. A character cannot hold more tokens than allowed by the Crisis due to this superpower. Then this character is KO'd.",
      },
      {
        name: 'Ninja Ambush',
        type: 'Passive',
        text: 'When this character is Placed onto the battlefield as a result of the special rules of Coordinated Strike or Ancient Throwing Blades, it may immediately make an attack.',
      },
      {
        name: 'The Hand',
        type: 'Passive',
        text: 'This character cannot contest Secure objective tokens. This character does not have to pay power when interacting with Extract objective tokens.',
      },
      {
        name: 'Grunts [Elektra, Shadowland Daredevil]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP20-image4_2000.jpg?v=1786108658&width=1000',
    imageFocus: {
      x: 50,
      y: 51.8,
      zoom: 1.27,
    },
    expansion: 'CP79',
  },
  {
    index: 'black-swan',
    name: 'Black Swan',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Black Order'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 4 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 4 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Eye Beam',
        range: 3,
        damage: 5,
        cost: 1,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Incinerate special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Everything Dies',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          '[Wildcard] Throw: After this attack is resolved, Throw the defender Short.',
          '[Hit] Follow-Up: After this attack is resolved, this character may make an Eye Beam attack without paying the power cost. The additional Eye Beam attack must target the original defender and ignores Range and LOS.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, Throw the defender Short.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Follow-Up',
            text: 'Follow-Up: After this attack is resolved, this character may make an Eye Beam attack without paying the power cost. The additional Eye Beam attack must target the original defender and ignores Range and LOS.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per turn.',
      },
      {
        name: 'Midnight Field',
        type: 'Reactive',
        cost: 'X',
        text: "When this character is defending, it may spend any amount of power to use this superpower during the Modify Opponent's Dice step of the attack. For each power spent to use this superpower, this character may change 1 [Wildcard] in the attack roll to a Blank.",
      },
      {
        name: 'Telepathic Suggestion',
        type: 'Reactive',
        cost: 1,
        text: "When this character is attacking, it can use this superpower during the Modify Opponent's Dice step of the attack. If it does, it may reroll 1 opposing defense die.",
      },
      {
        name: 'Flight, Gem Bearer [Power]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CP81_BlackSwanRevealPhoto_Updated.webp',
    imageFocus: {
      x: 50,
      y: 53.9,
      zoom: 1.16,
      pan: 42,
    },
    expansion: 'CP81',
  },
  {
    index: 'supergiant',
    name: 'Supergiant',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 1,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Black Order'],
    attacks: [
      {
        name: 'Mental Vampire',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'Drain Life: After this attack is resolved, if it dealt damage, remove 1 damage from this character.',
        ],
      },
      {
        name: 'Devastate Intellect',
        range: 2,
        damage: 8,
        cost: 8,
        type: 'Mystic',
        desc: [
          'If this attack would deal damage, it does not and the defender loses that much power instead.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
          '[Wildcard] [Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          "[Crit] [Wildcard] [Hit] [Hit] [Failure] [Failure] Devour Mind: After this attack is resolved, if the defender is Healthy, it becomes Dazed. If the defender is Injured, it becomes KO'd.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Devour Mind',
            text: "Devour Mind: After this attack is resolved, if the defender is Healthy, it becomes Dazed. If the defender is Injured, it becomes KO'd.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Submit!',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend up to 5 power to use this superpower. Choose a Civilian token within Range X of this character, where X is the amount of power spent to use this superpower. This character may interact with the chosen token without paying the power Cost.',
      },
      {
        name: 'Supreme Control',
        type: 'Reactive',
        cost: 2,
        text: 'When an allied character within Range 4 of this character would be pushed, this character may use this superpower. The allied character is not Pushed.',
      },
      {
        name: 'Ethereal',
        type: 'Passive',
        text: 'If this character would suffer 2 or more damage from a Physical attack or collision, it suffers 1 damage instead. Additionally, if this character suffers damage from a Physical attack or collision, it drops all objective tokens it is holding.',
      },
      {
        name: 'Omnipathy',
        type: 'Passive',
        text: 'When an enemy character within Range 3 of this character rolls 1 or more [Crit] in any roll, after the effect is resolved, this character gains 1 power.',
      },
      {
        name: 'Gem Bearer [Soul]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/CP81_SuperGiantRevealPhoto_Updated.webp',
    imageFocus: {
      x: 50,
      y: 49.8,
      zoom: 1.03,
      pan: 47,
    },
    expansion: 'CP81',
  },
  {
    index: 'the-blob',
    name: 'The Blob',
    alias: '',
    statistics: {
      health: 6,
      speed: 'S',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['Brotherhood of Mutants', 'Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: After this attack is resolved, if the defender is Size 3 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 3 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Thunderous Splash',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'Before damage is dealt, Place this character within Range 1 of the defender.',
          '[Wildcard] Explosive Force: After this attack is resolved, other characters within Range 2 of this character are Pushed Away from this character Short. Characters Pushed this way suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive Force',
            text: 'Explosive Force: After this attack is resolved, other characters within Range 2 of this character are Pushed Away from this character Short. Characters Pushed this way suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Catch, Little Man!',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 3 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Ha, Ha, Ha, That Tickles!',
        type: 'Reactive',
        cost: 1,
        text: 'If this character would suffer damage from an attack, it may use this superpower. Reduce the amount of damage suffered by 1 to a minimum of 1. After the attack is resolved, if the attacker is within Range 3 of this character, this character may Push it Away Short.',
      },
      {
        name: 'Nothing Can Move the Blob!',
        type: 'Passive',
        text: 'This character cannot be Pushed or Thrown as a result of attack special rules.',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/Blob_FB-1.webp',
    imageFocus: {
      x: 50,
      y: 45.5,
      zoom: 1.16,
      pan: 47,
    },
    expansion: 'CP82',
  },
  {
    index: 'pyro',
    name: 'Pyro',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Brotherhood of Mutants'],
    attacks: [
      {
        name: 'Fire Blast',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Flame Jet',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Inferno',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Incinerate special condition.',
          'Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Firewall',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character within Range 3 of this character. The chosen character gains the Root and Slow special conditions. This superpower can be used only once per Turn.',
      },
      {
        name: 'Stoke the Flames',
        type: 'Active',
        cost: 2,
        text: 'During the next attack action made by this character this Turn, add 2 dice to its attack rolls.',
      },
      {
        name: 'Fire Manipulation',
        type: 'Passive',
        text: 'When this character attacks, after the attack is resolved, if the defender has the Incinerate special condition, this character may choose another enemy character within Range 2 of the defender. The chosen character gains the Incinerate special condition.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/Pyro_FB-2.webp',
    imageFocus: {
      x: 50,
      y: 51.8,
      zoom: 1.12,
      pan: 47,
    },
    expansion: 'CP82',
  },
  {
    index: 'phoenix',
    name: 'Phoenix',
    alias: '',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 5,
    },

    affiliation: ['Uncanny X-Men'],
    attacks: [
      {
        name: 'Bolts of Flame',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Firestorm',
        range: 'A3',
        damage: 6,
        cost: 6,
        type: 'Energy',
        desc: [
          'Allied characters within Range of this attack may remove 1 damage.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Cosmically Empowered Telekinesis',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character of Size 5 or less or an interactive terrain feature of Size 4 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Rejuvenating Flames',
        type: 'Active',
        cost: 2,
        text: 'Choose an allied character within Range 3. The chosen character removes up to 2 damage and up to 1 special condition from itself. A character may be targeted by this superpower only once per Turn.',
      },
      {
        name: 'Burning Resolve',
        type: 'Reactive',
        cost: 3,
        text: 'When another allied character within Range 3 would be Advanced, Placed, or Pushed by an enemy effect, this character may use this superpower. The allied character is not Advanced, Placed, or Pushed.',
      },
      {
        name: 'I Am Fire and Life Incarnate',
        type: 'Passive',
        text: "Whenever an allied non-Grunt character is Dazed or KO'd, this character gains 1 Phoenix token. When this character would be Dazed, it gains 3 Phoenix tokens. If this character has 3 or more Phoenix tokens at the start of your Turn, or if this character would flip its Stat Card to the Injured side, Place Phoenix Unleashed within Range 2 of it. Phoenix Unleashed is now part of your Squad. Move all power, all Activated tokens, and all Phoenix tokens from this character to Phoenix Unleashed. Then, remove this character from the battlefield.",
      },
      {
        name: 'Psionic Nexus',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight, Immune [Incinerate, Poison], Peerless',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/07/CP83-web@1400.webp',
    expansion: 'CP83',
  },
  {
    index: 'crimson-dynamo',
    name: 'Crimson Dynamo',
    alias: '',
    statistics: {
      health: 6,
      speed: 'S',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Winter Guard'],
    attacks: [
      {
        name: 'Electric Blast',
        range: 'B4',
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Shock: After each attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After each attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Homing Rockets',
        range: 5,
        damage: 5,
        cost: 2,
        type: 'Physical',
        desc: [
          'This attack ignores LOS and the defender does not benefit from Cover.',
          '[Wildcard] Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive',
            text: 'Explosive: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Unbreakable Red Line (Affiliation: Winter Guard)',
        type: 'Leadership',
        text: "At the start of an allied character's Activation it may remove 1 special condition. When an allied character is Contesting a Secure objective and would be Pushed, it may roll a die. On a [Crit], [Wildcard], or [Block] result, it is not Pushed.",
      },
      {
        name: 'Overcharge Capacitors',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 2 power.',
      },
      {
        name: 'Propulsion Thrusters',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Disruption Field',
        type: 'Reactive',
        cost: 2,
        text: "When this character or another allied character is targeted by an attack, if the attacker is within Range 3 of this character, this character may use this superpower. Reroll up to 2 of the attacker's dice.",
      },
      {
        name: 'Carborundum Matrix Alloy',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/CP88-Crimson-Dynamo-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 48.4,
      zoom: 1.09,
      pan: 48,
    },
    expansion: 'CP88',
  },
  {
    index: 'darkstar',
    name: 'Darkstar',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Winter Guard'],
    attacks: [
      {
        name: 'Darkforce Strike',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'This character may reroll all of the attack dice for this attack.',
        ],
      },
      {
        name: 'Rending Force',
        range: 3,
        damage: 8,
        cost: 3,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Dimensional Portal',
        type: 'Active',
        cost: 3,
        text: 'Choose this character or another allied character within Range 3 and Place it within Range 3 of its current position. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'Darkforce Barrier',
        type: 'Reactive',
        cost: 3,
        text: 'When this character or an allied character within Range 3 is targeted by a Physical or Energy attack, this character may use this superpower. Add 2 dice to the defense roll against that attack. This character or the allied character cannot be Advanced, Pushed, or Placed by the effects of that attack.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/CP88-Darkstar-Gallery-images_Background.webp',
    imageFocus: {
      x: 50,
      y: 47.2,
      zoom: 1.06,
      pan: 51,
    },
    expansion: 'CP88',
  },
  {
    index: 'ursa-major',
    name: 'Ursa Major',
    alias: '',
    statistics: {
      health: 8,
      speed: 'S',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Winter Guard'],
    attacks: [
      {
        name: 'Bear-Handed Slap',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Bear-Armed Brawler',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Short.',
          'After this attack is resolved, the defender gains the Stagger special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Ursine Temper',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 3 or less and within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Aggressive',
        type: 'Passive',
        text: 'After an attack targeting this character is resolved, if this character suffered damage, it may Advance Short Toward the attacker.',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/UrsaMajor_FB-2.webp',
    imageFocus: {
      x: 50,
      y: 51.5,
      zoom: 1.03,
      pan: 47,
    },
    expansion: 'CP89',
  },
  {
    index: 'red-guardian',
    name: 'Red Guardian',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Winter Guard'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'After this attack is resolved, if the defender is Size 3 or less, Push it Away Short.',
        ],
      },
      {
        name: 'Shield Throw',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'This attack ignores LOS, and the defender does not benefit from Cover.',
          '[Wildcard] Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This attack must target another character that is within Range 3 of the original defender and may be any distance from this character. This additional attack does not have the Ricochet special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Ricochet',
            text: 'Ricochet: After this attack is resolved, this character may make an additional Shield Throw attack. This attack must target another character that is within Range 3 of the original defender and may be any distance from this character. This additional attack does not have the Ricochet special rule.',
          },
        ],
      },
      {
        name: 'Siberian Shield Slam',
        range: 2,
        damage: 5,
        cost: 2,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 3 or less, this character may Throw it Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Focused Repulsion Field',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by a Physical or Energy attack, it may use this superpower. This character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: "Red Guardian's Suit",
        type: 'Passive',
        text: 'When this character is damaged by an enemy or allied effect, after the effect is resolved, if this character is not Dazed it gains 1 power.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/RedGuardian_FB-3.webp',
    imageFocus: {
      x: 50,
      y: 51.5,
      zoom: 1.03,
      pan: 48,
    },
    expansion: 'CP89',
  },
  {
    index: 'cosmic-ghost-rider',
    name: 'Cosmic Ghost Rider',
    alias: '',
    statistics: {
      health: 9,
      speed: 'M',
      height: 3,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Black Order', 'Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Hellfire Blasters',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
        ],
      },
      {
        name: 'Power Cosmic Penance Stare',
        range: 2,
        damage: 12,
        cost: 8,
        type: 'Mystic',
        desc: [
          'The defender does not gain power for damage dealt by this attack.',
          "[Crit] [Wildcard] [Hit] [Block] [Failure] Dust to Dust: Change each of the defender's [Block] results to a [Failure].",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Dust to Dust',
            text: "Dust to Dust: Change each of the defender's [Block] results to a [Failure].",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Interstellar Hellcycle',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend 1 to 5 power to use this superpower. Place this character within Range X of its current position, where X is the amount of power spent. This superpower can be used only once per Turn.',
      },
      {
        name: 'Chains of Cyttorak',
        type: 'Active',
        cost: 2,
        text: 'Choose a character within Range 3 of this character and Push it Toward this character Short. Then the chosen character gains the Incinerate special condition. This superpower can be used only once per Turn.',
      },
      {
        name: 'Cosmic Justice on Wheels',
        type: 'Reactive',
        cost: 3,
        text: "If an allied character is Dazed or KO'd by an enemy effect, after the effect is resolved, this character may use this superpower. It makes a Hellfire Blasters attack against the enemy character that caused the effect.",
      },
      {
        name: "I'm the Spirit of Vengeance, Bearer of the Power Cosmic,and Just a Bit Unstable",
        type: 'Passive',
        text: 'During the Cleanup Phase, remove all Psychosis tokens from this character. Then, this character rolls 5 dice. For each [Crit], [Wildcard], and [Hit] result rolled, this character gains 1 power. Then, if this character has 5 or more power, this character gains a Psychosis token and drops all objective tokens it is holding.',
      },
      {
        name: 'Ready to Roll',
        type: 'Passive',
        text: 'At the start of the first Power Phase, and when this character would be Dazed, this character gains a Psychosis token. While it has a Psychosis token, it counts [Failure] results in its attack, defense, and dodge rolls as successes. While this character has a Psychosis token, it cannot hold, Contest, or Interact with objective tokens. This character can have a maximum of 1 Psychosis token at any time.',
      },
      {
        name: 'Flight, Immunity [Bleed, Hex, Incinerate, Poison], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
      attacks: [
        {
          name: 'Hellfire Blasters',
          range: 4,
          damage: 6,
          cost: 0,
          type: 'Energy',
          desc: [
            'After this attack is resolved, this character gains 1 power.',
          ],
        },
        {
          name: 'Power Cosmic Penance Stare',
          range: 2,
          damage: 12,
          cost: 8,
          type: 'Mystic',
          desc: [
            'The defender does not gain power for damage dealt by this attack.',
            "[Crit] [Wildcard] [Hit] [Block] [Failure] Dust to Dust: Change each of the target defender's [Block] results to a [Failure].",
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '1',
              keyword: 'Dust to Dust',
              text: "Dust to Dust: Change each of the target defender's [Block] results to a [Failure].",
            },
          ],
        },
      ],
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/05/CP90-Cosmic-Ghost-Rider-Product-Image.webp',
    expansion: 'CP90',
  },
  {
    index: 'mighty-thor',
    name: 'Mighty Thor',
    alias: '',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['A-Force', 'Asgard'],
    attacks: [
      {
        name: 'Hammer Strike',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard]Throw: After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Away Short.',
          },
        ],
      },
      {
        name: 'Lightning Blast',
        range: 4,
        damage: 8,
        cost: 4,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Shock special condition.',
          '[Wildcard] Electric Shock: Before damage is dealt, all other characters within Range 2 of the defender suffer 2 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Electric Shock',
            text: 'Electric Shock: Before damage is dealt, all other characters within Range 2 of the defender suffer 2 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Renegade Thor of Asgardia (Affiliation: Asgard)',
        type: 'Leadership',
        text: 'Once per Turn, when an allied character attacks an enemy character within Range 2 of itself, the allied character may reroll 1 of its attack dice. Additionally, once per Turn, when an enemy character targets an allied character with an attack, if the enemy character is not within Range 2 of it, the allied character may reroll 1 of its defense dice.',
      },
      {
        name: 'For Midgard!',
        type: 'Active',
        cost: 3,
        text: 'Action: This character makes a move action followed by an attack action. When making this attack, this character may reroll up to 2 of its dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Inner Strength',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'If She Be Worthy',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is defending against a Physical or Energy attack, during the Modify Dice step, it may use this superpower. This character may reroll any number of its defense dice.',
      },
      {
        name: 'Blessed by the All-Mother',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight, Immunity [Shock]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP91_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 45.7,
      zoom: 1.17,
      pan: 50,
    },
    expansion: 'CP91',
  },
  {
    index: 'lady-sif',
    name: 'Lady Sif',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Asgard'],
    attacks: [
      {
        name: 'Warrior Born',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard]Push: After this attack is resolved, if the defender is Size 3 or less, this character may Push it Short.',
          '[Crit] [Wildcard] Follow-Up: After this attack is resolved, this character may Advance Short Toward the defender.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 3 or less, this character may Push it Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Follow-Up',
            text: 'Follow-Up: After this attack is resolved, this character may Advance Short Toward the defender.',
          },
        ],
      },
      {
        name: 'Warrior Forged',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Crit] [Hit] Mighty Bash: After this attack is resolved, if the defender is Size 3 or less, Throw it Medium. Then this character Advances Short.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Mighty Bash',
            text: 'Mighty Bash: After this attack is resolved, if the defender is Size 3 or less, Throw it Medium. Then this character Advances Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'For Glory! for Asgard!',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by a Physical attack or targets a character with a Physical attack, it may use this superpower. If the enemy character is within Range 2, this character may reroll any number of its attack or defense dice.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Battle-Tested',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount of damage suffered by 1 to a minimum of 1.',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP91_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1.17,
      pan: 47,
    },
    expansion: 'CP91',
  },
  {
    index: 'thor-hero-of-midgard',
    name: 'Thor, Hero of Midgard',
    alias: '',
    statistics: {
      health: 9,
      speed: 'M',
      height: 3,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Asgard'],
    attacks: [
      {
        name: "Odinson's Ire",
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard]Lightning Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] results in the attack roll. The chosen characters suffer 1 damage.',
          '[Wildcard][Hit]Push: After this attack is resolved, this character may Push the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Lightning Arc',
            text: 'Lightning Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] results in the attack roll. The chosen characters suffer 1 damage.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, this character may Push the defender Short.',
          },
        ],
      },
      {
        name: 'I Would Have Words with Thee!',
        range: 3,
        damage: 10,
        cost: 4,
        type: 'Physical',
        desc: [
          'Before damage is dealt, this character Places itself within Range 1 of the defender.',
          'After this attack is resolved, if the defender is Size 4 or less, Throw it Away Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Have at Thee!',
        type: 'Active',
        cost: 3,
        text: 'This character Throws itself Medium. It does not suffer damage if it collides with another character or terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'The Power of Thor',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 2 and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: 'I Say Thee Nay, Villain!',
        type: 'Reactive',
        cost: 3,
        text: 'After an attack targeting this character is resolved, it may use this superpower. If the attacker is within Range 3 of this character, roll 7 dice. The attacker suffers 1 damage for each [Crit] and [Wildcard] in the result. This superpower can be used only once per Turn.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight, Immunity [Shock], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP91_Gallery_4.webp',
    imageFocus: {
      x: 50,
      y: 48.3,
      zoom: 1.2,
      pan: 44,
    },
    expansion: 'CP91',
  },
  {
    index: 'loki-prince-of-lies',
    name: 'Loki, Prince of Lies',
    alias: '',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 5,
    },

    affiliation: ['Asgard', 'Criminal Syndicate'],
    attacks: [
      {
        name: 'Mischiefs and Magicks',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Crit] [Wildcard] Bamboozle: After the attack is resolved, this character may Advance the defender Short. Then the defender gains the Root special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Bamboozle',
            text: 'Bamboozle: After the attack is resolved, this character may Advance the defender Short. Then the defender gains the Root special condition.',
          },
        ],
      },
      {
        name: 'Clever Ploy',
        range: 'A3',
        damage: 5,
        cost: 4,
        type: 'Mystic',
        desc: [
          'After each attack is resolved, if that attack dealt damage, this character Advances the defender Short.',
          'Allied characters in Range of this attack do not suffer damage from it.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'I Come Bearing Gifts (Affiliation: Asgard)',
        type: 'Leadership',
        text: 'While another allied character is attacking, defending, or dodging, during the Modify Dice step, it may spend 1 power. If it does, it may reroll 1 of its dice and this character gains 1 power.',
      },
      {
        name: 'Go Forth!',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 4. Place the chosen character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Oh My, What a Pa P ity',
        type: 'Reactive',
        cost: 1,
        text: "After an attack targeting this character or an allied character within Range 3, or after an attack made by this character is resolved, it may use this superpower. If the enemy character's roll contains any [Failure] results, that character suffers 1 damage.",
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: "A Thissgardianisn't Mischief, This is Mayhem",
        type: 'Passive',
        text: "When attacking or defending, this character adds [Failure] results in the enemy character's roll to its total successes.",
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP91_Gallery_5.webp',
    imageFocus: {
      x: 50,
      y: 48.7,
      zoom: 1.52,
      pan: 46,
    },
    expansion: 'CP91',
  },
  {
    index: 'malekith',
    name: 'Malekith',
    alias: '',
    statistics: {
      health: 9,
      speed: 'M',
      height: 4,
      points: 7,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Cabal'],
    attacks: [
      {
        name: 'Blade of Midnight',
        range: 2,
        damage: 7,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Blood Boil',
        range: 'B4',
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Poison: After each attack is resolved, the defender gains the Poison special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Poison',
            text: 'Poison: After each attack is resolved, the defender gains the Poison special condition.',
          },
        ],
      },
      {
        name: 'Butcher of Thors',
        range: 3,
        damage: 10,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          '[Wildcard] Dark Curse: After this attack is resolved, for each [Wildcard] in the attack roll the defender gains 1 of the following special conditions: Bleed, Hex, Shock, Slow, or Stun.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Dark Curse',
            text: 'Dark Curse: After this attack is resolved, for each [Wildcard] in the attack roll the defender gains 1 of the following special conditions: Bleed, Hex, Shock, Slow, or Stun.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'The Dark Council (Affiliation: Cabal)',
        type: 'Leadership',
        text: "When this character or an allied character Dazes or KO's an enemy character, choose another non-Dazed allied character. After the effect is resolved, the chosen character may remove 1 damage, may gain 1 power, and may Advance Short. A character can be affected by this Leadership ability only once per Round.",
      },
      {
        name: 'Ferocity',
        type: 'Active',
        cost: 3,
        text: 'Action: This character immediately makes a move action followed by a Blade of Midnight attack. After that attack is resolved, If it dealt damage and the defender is Size 3 or less, this character may Throw the defender Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Cloak of Shadows',
        type: 'Reactive',
        cost: 'X',
        text: 'After this character rolls attack, defense, or dodge dice but before the Resolve Criticals step, it may spend any amount of power to use this superpower. For each 1 power spent, choose one [Failure] to treat as a [Crit] for the remainder of the roll.',
      },
      {
        name: 'Conqueror of the Ten Realms',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight, Immunity [Hex, Stun], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/10/MalekithGlamourShot_FB.webp',
    expansion: 'CP93',
  },
  {
    index: 'valkyrie-on-elendil',
    name: 'Valkyrie on Elendil',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 4,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Asgard'],
    attacks: [
      {
        name: 'Dragonfang',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Hit] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
      {
        name: 'Geirr',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'If this character has Advanced or been Placed this Turn, it may add 3 dice to this attack roll. This special rule can be used only once per Turn.',
          '[Wildcard] Vault: After this attack is resolved, Place this character within Range 2 of the defender.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Vault',
            text: 'Vault: After this attack is resolved, Place this character within Range 2 of the defender.',
          },
        ],
      },
      {
        name: 'Fury of the Valkyrior',
        range: 3,
        damage: 5,
        cost: 4,
        type: 'Physical',
        desc: [
          "Add dice to this attack roll equal to the defender's Threat.",
          '[Hit] [Hit] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Take Wing',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Need a Lift?',
        type: 'Reactive',
        cost: 2,
        text: 'During its Activation, when this character begins a move action within Range 2 of another allied character of Size 3 or less, it may use this superpower. After that move action is resolved, Place that allied character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Guardian of Valhalla',
        type: 'Passive',
        text: "When another allied non-Grunt character is Dazed or KO'd, this character gains 1 power and may remove 1 damage or 1 special condition from itself.",
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/02/CP94_ValkyrieElendilWarriorsThree_Widescreen.webp',
    imageFocus: {
      x: 35,
      y: 50,
      zoom: 1.5,
    },
    expansion: 'CP94',
  },
  {
    index: 'warriors-three',
    name: 'Warriors Three',
    alias: 'Hogun, Volstagg & Fandral',
    statistics: {
      health: 5,
      speed: 'S',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Asgard'],
    attacks: [
      {
        name: 'Hridgandr',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Fimbuldraugr',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          "[Wildcard] [Hit] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Brandrheid Undrsigr',
        range: 2,
        damage: 4,
        cost: 4,
        type: 'Physical',
        desc: [
          "Add dice to this attack roll equal to the defender's Threat.",
          '[Wildcard] [Failure] [Failure] Clumsy Warrior: After this attack is resolved, the defender suffers 3 damage and this character gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Clumsy Warrior',
            text: 'Clumsy Warrior: After this attack is resolved, the defender suffers 3 damage and this character gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Strike One for Volstagg!',
        type: 'Active',
        cost: 2,
        text: 'This character may immediately make an attack with a power cost of 0 targeting an enemy character within Range 2. After that attack is resolved, if the attack roll contains any [Failure] results, this character suffers 1 damage. This superpower can be used only once per Turn.',
      },
      {
        name: 'My Steel Shall Strike for Thee!',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, this character may use this superpower. If the attacker is within Range 3, this character may make a Fimbuldraugr attack targeting it.',
      },
      {
        name: 'Grim Resolve',
        type: 'Passive',
        text: 'When this character suffers damage from an enemy attack, after that attack is resolved, this character may Advance Short Toward the attacker. If it does, after that Advance is resolved, it may remove 1 damage from itself.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/02/CP94_ValkyrieElendilWarriorsThree_Widescreen.webp',
    imageFocus: {
      x: 50,
      y: 35,
      zoom: 2,
      pan: 100,
    },
    expansion: 'CP94',
  },
  {
    index: 'iceman',
    name: 'Iceman',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Servants of the Apocalypse', 'Uncanny X-Men'],
    attacks: [
      {
        name: 'Freezing Blast',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Slow: After each attack is resolved, the defender gains the Slow special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After each attack is resolved, the defender gains the Slow special condition.',
          },
        ],
      },
      {
        name: 'Chill',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Freeze and Fade',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This character counts as Size 5 during this move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Ice Slide',
        type: 'Reactive',
        cost: 2,
        text: "During this character's Activation, when it begins a move action within Range 2 of another allied character of Size 2 or less, it may use this superpower. After this move action is resolved, Place the allied character within Range 2 of its current position. This superpower can be used only once per Turn.",
      },
      {
        name: 'Cold Snap',
        type: 'Passive',
        text: 'When an enemy character ends a move action or attack action within Range 2 of this character, it gains the Slow special condition. If the enemy character already has the Slow special condition, it suffers 1 damage instead.',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/01/CP96_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 52.8,
      zoom: 1.37,
      pan: 41,
    },
    expansion: 'CP96',
  },
  {
    index: 'shadowcat',
    name: 'Shadowcat',
    alias: '',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['New Mutants', 'Uncanny X-Men'],
    attacks: [
      {
        name: 'Phasing Strike',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'During this attack, the defender does not add [Crit] results in its defense roll to its total successes and cannot add additional dice to the defense roll as a result of [Crit] results.',
          '[Wildcard] Sidestep: After this attack is resolved, Place this character within Range 1 of its current position.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sidestep',
            text: 'Sidestep: After this attack is resolved, Place this character within Range 1 of its current position.',
          },
        ],
      },
      {
        name: 'Get‘em Lockheed!',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Intangible Assault',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'During this attack, the defender does not add [Crit] results in its defense roll to its total successes and cannot add additional dice to the defense roll as a result of [Crit] results.',
          '[Wildcard] Ghosted: After this attack is resolved, Place this character within Range 2 of itself.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Ghosted',
            text: 'Ghosted: After this attack is resolved, Place this character within Range 2 of itself.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Phase Rush',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: "Can't Touch This",
        type: 'Reactive',
        cost: 2,
        text: 'When this character or an allied character within Range 2 is targeted by a Physical or Energy attack or would make a dodge roll, this character may use this superpower. This character adds 2 dice to the defense or dodge roll. If this character or the allied character is Pushed or Thrown by the special rules of the attack, after the effect is resolved, this character may Place the Pushed or Thrown character within Range 1 of its current position.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/01/CP96_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1.36,
      pan: 41,
    },
    expansion: 'CP96',
  },
  {
    index: 'rhino',
    name: 'Rhino',
    alias: '',
    statistics: {
      health: 7,
      speed: 'S',
      height: 4,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Gore',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'Before damage is dealt, Place this character within Range 1 of the defender.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Stampede',
        type: 'Active',
        cost: 3,
        text: 'This character is Pushed Medium. It does not stop its movement if it contacts a Size 2 or smaller interactive terrain feature. Instead, the contacted terrain feature is destroyed, then this character continues being Pushed. The next time it makes a Gore attack this Turn, add 2 dice to the attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Nobody Ever Accused the Rhino of Good Manners',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less and within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Aggressive',
        type: 'Passive',
        text: 'After an attack targeting this character is resolved, if this character suffered damage, it may Advance Short Toward the attacking character.',
      },
      {
        name: 'Ornery',
        type: 'Passive',
        text: 'When this character is damaged by an enemy or allied effect, after the effect is resolved, if it is not Dazed, it gains 1 power.',
      },
      {
        name: 'Rhino Hide',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/12/Rhino-Transparent-.webp',
    imageFocus: {
      x: 51.1,
      y: 49.5,
      zoom: 1.01,
    },
    expansion: 'CP98',
  },
  {
    index: 'agent-venom',
    name: 'Agent Venom',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Guardians of the Galaxy', 'S.H.I.E.L.D.', 'Thunderbolts', 'Web Warriors'],
    attacks: [
      {
        name: 'Klyntar Firepower',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Incendiary Grenade',
        range: 3,
        damage: 5,
        cost: 1,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
      },
      {
        name: 'Symbiote Special Forces',
        range: 'B3',
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          '[Wildcard] [Hit] Lashing Tendrils: After each attack is resolved, deal 1 damage to each other enemy character within Range 2 of this character.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Lashing Tendrils',
            text: 'Lashing Tendrils: After each attack is resolved, deal 1 damage to each other enemy character within Range 2 of this character.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Symbiote Web Swing',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Project Rebirth2.0',
        type: 'Active',
        cost: 1,
        text: 'This character immediately makes a Shake action.',
      },
      {
        name: 'All-Star Quarterback',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Symbiotic Instincts',
        type: 'Passive',
        text: 'While this character is attacking, the defender cannot modify its defense dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      superpowers: [
        {
          name: 'Symbiote Web Swing',
          type: 'Active',
          cost: 2,
          text: 'Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
        },
        {
          name: 'Project Rebirth2.0',
          type: 'Active',
          cost: 1,
          text: 'This character immediately makes a Shake action.',
        },
        {
          name: 'All-Star Quarterback',
          type: 'Active',
          cost: 3,
          text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2, and Throw it Short. This superpower can be used only once per Turn.',
        },
        {
          name: 'Symbiotic Instincts',
          type: 'Passive',
          text: 'While this character is attacking, the defender character cannot modify its defense dice.',
        },
        {
          name: 'Wall Crawler',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/01/AgentVenom_FB-1.webp',
    imageFocus: {
      x: 50,
      y: 50.5,
      zoom: 1.01,
      pan: 48,
    },
    expansion: 'CP100',
  },
  {
    index: 'spider-woman',
    name: 'Spider-Woman',
    alias: '',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Avengers', 'Hydra', 'S.H.I.E.L.D.', 'Web Warriors'],
    attacks: [
      {
        name: 'Bio-Electric Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Neuro-Disruption: Before damage is dealt, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Poison, Shock, or Stun.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Neuro-Disruption',
            text: 'Neuro-Disruption: Before damage is dealt, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Poison, Shock, or Stun.',
          },
        ],
      },
      {
        name: 'Intoxicating Blast',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          '[Wildcard] Sensory Overload: If the defender has the Poison special condition, before damage is dealt, this character may Advance it Short.',
          'After this attack is resolved, the defender drops all objective tokens it is holding.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sensory Overload',
            text: 'Sensory Overload: If the defender has the Poison special condition, before damage is dealt, this character may Advance it Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "I Don't Fly, I Glide",
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Interrogate',
        type: 'Reactive',
        cost: 3,
        text: 'At the start of the Cleanup Phase, if this character is within Range 2 of 1 or more Dazed enemy characters, it may use this superpower. Its controlling player increases the amount of VPs they score from Crisis Cards during this Cleanup Phase by 1.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Immunity [Poison], Stealth, Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/01/Spider-Woman_FB.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 47,
    },
    expansion: 'CP100',
  },
  {
    index: 'heimdall',
    name: 'Heimdall',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Asgard'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Hofund',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'If this attack deals damage, after this attack is resolved, this character may Push the defender Away Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Guardian of the Bifrost',
        type: 'Active',
        cost: 3,
        text: 'Choose this character or another allied character within Range 4 and Place it within Range 2 of its current position. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'All-Seeing Eyes',
        type: 'Reactive',
        cost: 2,
        text: 'When an allied character within Range 4 is attacking, defending, or dodging, during the Modify Dice step, this character may use this superpower. The allied character may reroll up to 2 of its own dice. Alternatively, when an allied character within Range 4 rolls dice for a Crisis Card or Team Tactic Card, this character may use this superpower. The allied character may reroll up to 2 of its own dice.',
      },
      {
        name: 'Forefend',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character ends a movement within Range 2 of this character, this character may use this superpower. Immediately make a Strike attack against the enemy character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Heimdall_FB.webp',
    imageFocus: {
      x: 50,
      y: 48.5,
      zoom: 1.2,
      pan: 47,
    },
    expansion: 'CP102',
  },
  {
    index: 'skurge',
    name: 'Skurge',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 2,
    },

    affiliation: ['Asgard', 'Cabal'],
    attacks: [
      {
        name: 'Battle-Axe',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'The Executioner',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'If the defender has the Bleed special condition, this character may reroll up to 2 of its attack dice.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Storm Giant Strength',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 3 or less and within Range 2 and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Right-Hand Man',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character within Range 2 of this character targets another allied character with an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Aggressive',
        type: 'Passive',
        text: 'After an attack targeting this character is resolved, if this character suffered damage, it may Advance Short Toward the attacking character.',
      },
      {
        name: 'Asgardian',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/06/Skurge_FB.webp',
    imageFocus: {
      x: 50,
      y: 52.3,
      zoom: 1.25,
      pan: 53,
    },
    expansion: 'CP102',
  },
  {
    index: 'emma-frost',
    name: 'Emma Frost',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 5,
    },

    affiliation: ['Brotherhood of Mutants', 'Hellfire Club', 'New Mutants', 'Uncanny X-Men'],
    attacks: [
      {
        name: 'Psychic Spike',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Hit] Bend Will: After this attack is resolved, this character may Advance the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bend Will',
            text: 'Bend Will: After this attack is resolved, this character may Advance the defender Short.',
          },
        ],
      },
      {
        name: 'Hands Off',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Mystic',
        desc: [
          '[Wildcard] Terrify: Before damage is dealt, this character may Advance the defender its Speed Away from this character. If it does, the defender suffers 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Terrify',
            text: 'Terrify: Before damage is dealt, this character may Advance the defender its Speed Away from this character. If it does, the defender suffers 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Telepathic Lash',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character within Range 3 of this character and roll 3 dice. The chosen character suffers 1 damage for each [Crit], [Wildcard], and [Hit] rolled. If this superpower deals at least 1 damage, Advance the chosen character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Diamond Form',
        type: 'Reactive',
        cost: 0,
        text: 'When this character is targeted by an attack or would make a dodge roll, it may use this superpower. This character transforms into Emma Frost (Diamond).',
      },
      {
        name: 'Shield Mind',
        type: 'Reactive',
        cost: 2,
        text: 'When this character or an allied character within Range 4 of it would be Advanced, Placed, or Pushed by the effects of an enemy Mystic attack or enemy superpower, this character may use this superpower. The allied character is not Advanced, Placed, or Pushed.',
      },
      {
        name: 'Power Inhibition',
        type: 'Passive',
        text: "During this character's Activation, enemy characters cannot use Reactive superpowers or Reactive Team Tactic Cards.",
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/02/EmmaFrost_FB-1.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 51,
    },
    expansion: 'CP103',
  },
  {
    index: 'psylocke',
    name: 'Psylocke',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Hellfire Club', 'Servants of the Apocalypse', 'Uncanny X-Men', 'X-Force'],
    attacks: [
      {
        name: 'Telekinetic Katana',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Energy or Mystic.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Neural Disruption: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Neural Disruption',
            text: 'Neural Disruption: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
          },
        ],
      },
      {
        name: 'Psi-Bow',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          },
        ],
      },
      {
        name: 'Psionic Assault',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Mystic',
        desc: [
          'Before damage is dealt, the defender gains the Stun special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Telekinetic Combat Enhancement',
        type: 'Active',
        cost: 2,
        text: 'This character may immediately Advance Short. The next time it makes a Telekinetic Katana attack this Turn, add 2 dice to the attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Telepathic Precognition',
        type: 'Reactive',
        cost: 'X',
        text: 'While this character is attacking or defending, during the Modify Dice step of the attack, it may spend any amount of power to use this superpower. For each 1 power spent, this character may reroll 1 of its attack or defense dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/02/Psylocke_FB-1.webp',
    imageFocus: {
      x: 50,
      y: 46,
      zoom: 1.2,
      pan: 53,
    },
    expansion: 'CP103',
  },
  {
    index: 'apocalypse',
    name: 'Apocalypse',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 4,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Servants of the Apocalypse'],
    attacks: [
      {
        name: 'Biomorphic Arsenal',
        range: 3,
        damage: 7,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical, Energy, or Mystic.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Cower Before Me: After this attack is resolved, the defender gains either the Shock or Root special condition. Then, if the defender already had the Shock and Root special conditions before this attack was chosen, Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Cower Before Me',
            text: 'Cower Before Me: After this attack is resolved, the defender gains either the Shock or Root special condition. Then, if the defender already had the Shock and Root special conditions before this attack was chosen, Throw it Away Short.',
          },
        ],
      },
      {
        name: "En Sabah Nur's Judgment",
        range: 2,
        damage: 8,
        cost: 3,
        type: 'Energy',
        desc: [
          'Add 2 dice to this attack roll for each special condition the defender has.',
        ],
      },
    ],
    superpowers: [
      {
        name: "Apocalypse's Horsemen (Affiliation: Servants of the Apocalypse)",
        type: 'Leadership',
        text: 'When this Leadership is chosen, this character is assigned the Master of the Horsemen Card. Then you may assign the Death, Famine, Pestilence, and War Horsemen Cards to eligible Servants of the Apocalypse characters in your Squad. No character may be assigned more than 1 Horsemen Card.',
      },
      {
        name: 'Celestial Technology',
        type: 'Reactive',
        cost: 4,
        text: 'During the Power Phase, choose up to 2 other allied characters within Range 5 of this character. Each chosen character drops all objective tokens they are holding and is Placed within Range 1 of this character.',
      },
      {
        name: 'You Will be Remade Through Me',
        type: 'Reactive',
        cost: 1,
        text: 'When an enemy character within Range 5 of this character would gain a special condition it already has, this character may use this superpower. The enemy character gains the Bleed, Shock, Slow, or Incinerate special condition instead. A character can be affected by this superpower only once per Turn.',
      },
      {
        name: 'Only the Strong Remain',
        type: 'Passive',
        text: 'After an attack against this character is resolved, if this character suffered damage, it may remove 1 damage from itself. Additionally, once per Turn when this character would gain a special condition it is immune to, after the effect is resolved, it may either gain 1 power or remove 1 damage from itself.',
      },
      {
        name: 'Immunity [Bleed, Incinerate, Stun], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
      superpowers: [
        {
          name: "Apocalypse's Horsemen (Affiliation: Servants of the Apocalypse)",
          type: 'Leadership',
          text: 'When this Leadership is chosen, this character is assigned the Master of the Horsemen Card. Then you may assign the Death, Famine, Pestilence, and War Horsemen Cards to eligible Servants of the Apocalypse characters in your Squad. No character may be assigned more than 1 Horsemen Card.',
        },
        {
          name: 'Celestial Technology',
          type: 'Reactive',
          cost: 4,
          text: 'During the Power Phase, choose up to 2 other allied characters within Range 5 of this character. Each chosen character drops all objective tokens they are holding and is Placed within Range 1 of this character.',
        },
        {
          name: 'You Will be Remade Through Me',
          type: 'Reactive',
          cost: 1,
          text: 'When an enemy character within Range 5 of this character would gain a special condition it already has, this character may use this superpower. The enemy character gains the Bleed, Shock, Slow, or Incinerate special condition instead. A character can be affected by this superpower only once per Turn.',
        },
        {
          name: 'Only the Strong Remain',
          type: 'Passive',
          text: 'After an attack against this character is resolved, if this character suffered damage, it may remove 1 damage from itself. Additionally, once per Turn when this character would gain a special condition it is immune to, after the effect is resolved, it may either gain 1 power or remove 1 damage from itself.',
        },
        {
          name: 'Immunity [Special Conditions], Peerless',
          type: 'Passive',
        },
      ],
    },
    extraCards: [
      {
        name: 'Master of the Horsemen',
        kind: 'Horsemen Card',
        rules: [
          "Once per Turn during his Activation, Apocalypse may use 1 of the Active superpowers on any Horsemen Card that was assigned to an allied character by the Apocalypse's Horsemen Leadership.",
          "When Apocalypse is KO'd, this card is removed from play after the effect is resolved.",
          'During the Power Phase, this card gains 1 Evolution token.',
          'This card can have a maximum of 6 Evolution tokens on it.',
          'Once per Turn, while an allied character assigned a Horsemen Card is attacking, defending, or dodging, during the Modify Dice step, it may remove up to 3 Evolution tokens from this card. For each Evolution token removed by a character in this way, that character may reroll one of its dice.',
          'An allied character assigned a Horsemen Card may spend Evolution tokens on this card as if they were power on its Stat Card to pay the power cost of superpowers on Horsemen Cards.',
        ],
      },
      {
        name: 'Death',
        kind: 'Horsemen Card',
        eligible: [
          'archangel',
          'cassandra-nova',
          'gambit',
          'honey-badger',
          'iceman',
          'psylocke',
          'toad',
          'wolverine',
        ],
        rules: [
          'The assigned character gains the following superpowers:',
        ],
        superpowers: [
          {
            name: 'Created to End',
            type: 'Active',
            cost: 3,
            text: 'During the next attack this character makes this Turn, add 1 die to the attack roll for each damage the target character has, to a maximum of 3. This superpower can be used only once per Turn.',
          },
          {
            name: 'Horseman of Death',
            type: 'Passive',
            text: "Once per Turn, when another character is Dazed or KO'd by this character or this character is Dazed or KO'd, after the effect is resolved, Master of the Horsemen gains 3 Evolution tokens.",
          },
        ],
      },
      {
        name: 'Famine',
        kind: 'Horsemen Card',
        eligible: [
          'cassandra-nova',
          'deadpool',
          'gambit',
          'iceman',
          'magik',
          'mister-sinister',
          'psylocke',
          'the-blob',
        ],
        rules: [
          'The assigned character gains the following superpowers:',
        ],
        superpowers: [
          {
            name: 'Vanish Into Dust',
            type: 'Active',
            cost: 2,
            text: 'Choose up to one enemy character within Range 2 of this character. If an enemy character is chosen this way, it loses 1 power. Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
          },
          {
            name: 'Horseman of Famine',
            type: 'Passive',
            text: "At the end of this character's Activation, if no non-Dazed enemy characters are within Range 3 of it, Master of the Horsemen gains 1 Evolution token.",
          },
        ],
      },
      {
        name: 'Pestilence',
        kind: 'Horsemen Card',
        eligible: [
          'archangel',
          'beast',
          'cable',
          'colossus',
          'mister-sinister',
          'sabretooth',
          'the-blob',
          'toad',
        ],
        rules: [
          'The assigned character gains the following superpowers:',
        ],
        superpowers: [
          {
            name: 'Consuming Blight',
            type: 'Active',
            cost: 2,
            text: 'For each enemy character within Range 2, choose one of the following effects: • If that character has the Poison, Root, or Slow special conditions, it suffers 1 damage. • That character gains one of the following special conditions: Poison, Root, or Slow. This superpower can be used only once per Turn.',
          },
          {
            name: 'Horseman of Pestilence',
            type: 'Passive',
            text: "At the end of this character's Activation, Master of the Horsemen gains 1 Evolution token for each enemy character that gained one or more special conditions during this character's Activation.",
          },
        ],
      },
      {
        name: 'War',
        kind: 'Horsemen Card',
        eligible: [
          'beast',
          'cable',
          'colossus',
          'deadpool',
          'honey-badger',
          'magik',
          'sabretooth',
          'wolverine',
        ],
        rules: [
          'The assigned character gains the following superpowers:',
        ],
        superpowers: [
          {
            name: 'Fury',
            type: 'Active',
            cost: 2,
            text: 'During the next attack made by this character this Turn, if the target character is within Range 2, this character may change 1 die result to a [Hit] for each [Crit] or [Wildcard] in the attack roll.',
          },
          {
            name: 'Horseman of War',
            type: 'Passive',
            text: 'The first time each Turn this character suffers damage from an enemy effect and the first time each Turn this character deals damage, after the effect is resolved, Master of the Horsemen gains 1 Evolution token.',
          },
        ],
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/07/CP107_Gallery_1.webp',
    imageFocus: {
      x: 50,
      y: 51,
      zoom: 1.02,
      pan: 49,
    },
    expansion: 'CP107',
  },
  {
    index: 'weapon-x',
    name: 'Weapon X',
    alias: '',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Weapon X'],
    attacks: [
      {
        name: 'Berserker Rage',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'If this character has already attacked the defender this Turn, add 1 die to its attack roll.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Uncontrollable Weapon',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          '[Wildcard] [Hit] Rampage: After this attack is resolved, deal 1 damage to each other character within Range 2 of this character.',
          '[Wildcard] [Wildcard] Wild Abandon: After this attack is resolved, this character may make an additional Uncontrollable Weapon attack without paying the power cost. The additional attack must target the original defender and does not have the Wild Abandon special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rampage',
            text: 'Rampage: After this attack is resolved, deal 1 damage to each other character within Range 2 of this character.',
          },
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Wild Abandon',
            text: 'Wild Abandon: After this attack is resolved, this character may make an additional Uncontrollable Weapon attack without paying the power cost. The additional attack must target the original defender and does not have the Wild Abandon special rule.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Adamantium Skeleton',
        type: 'Passive',
        text: 'When determining if this character can be Thrown or Pushed by an effect or special rule, or when it is colliding with another character or a terrain feature, this character counts as Size 3.',
      },
      {
        name: 'Savagery Protocols',
        type: 'Passive',
        text: 'This character cannot pick up, hold, Contest, or Interact with Extract objective tokens. Additionally, while within Range 1 of a Secure objective token, this character adds 2 dice to its attack rolls and removes 1 die from its defense rolls.',
      },
      {
        name: 'Healing Factor [3]',
        type: 'Passive',
      },
    ],
    injured: {
      attacks: [
        {
          name: 'Berserker Rage',
          range: 'A2',
          damage: 5,
          cost: 0,
          type: 'Physical',
          desc: [
            'After each attack is resolved, this character gains 1 power.',
            "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Pierce',
              text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
            },
          ],
        },
        {
          name: 'Uncontrollable Weapon',
          range: 2,
          damage: 7,
          cost: 4,
          type: 'Physical',
          desc: [
            '[Wildcard] [Hit] Rampage: After this attack is resolved, deal 1 damage to each other character within Range 2 of this character.',
            '[Wildcard] [Wildcard] Wild Abandon: After this attack is resolved, this character may make an additional Uncontrollable Weapon attack without paying the power cost. The additional attack must target the original defender and does not have the Wild Abandon special rule.',
          ],
          special: [
            {
              wildcardcost: '1',
              skullcost: '',
              critcost: '',
              keyword: 'Rampage',
              text: 'Rampage: After this attack is resolved, deal 1 damage to each other character within Range 2 of this character.',
            },
            {
              wildcardcost: '2',
              skullcost: '',
              critcost: '',
              keyword: 'Wild Abandon',
              text: 'Wild Abandon: After this attack is resolved, this character may make an additional Uncontrollable Weapon attack without paying the power cost. The additional attack must target the original defender and does not have the Wild Abandon special rule.',
            },
          ],
        },
      ],
      superpowers: [
        {
          name: 'Charge',
          type: 'Active',
          cost: 2,
          text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
        },
        {
          name: 'Adamantium Skeleton',
          type: 'Passive',
          text: 'When determining if this character can be Thrown or Pushed by an effect or special rule, or when it is colliding with another character or a terrain feature, this character counts as Size 3.',
        },
        {
          name: 'Aimless Aggression',
          type: 'Passive',
          text: "When this character would be KO'd, it rolls 5 dice. For each [Crit] and [Wildcard] result in the roll, it deals 1 damage to all other characters within Range 2 of it. Then it is KO'd.",
        },
        {
          name: 'Berserker Wrath',
          type: 'Passive',
          text: 'This character cannot pick up, hold, Contest, or Interact with Extract objective tokens.',
        },
        {
          name: 'Healing Factor [3]',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP109_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 55.1,
      zoom: 1.34,
      pan: 45,
    },
    expansion: 'CP109',
  },
  {
    index: 'maverick',
    name: 'Maverick',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Weapon X'],
    attacks: [
      {
        name: 'Plasma Blasters',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Rapid Fire: After this attack is resolved, this character may make an additional Plasma Blasters attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make an additional Plasma Blasters attack. The additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
      {
        name: 'Adamantium Knife',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Agent Zero',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          '[Wildcard]Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Anti-Healing Factor Corrosive',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character within Range 3 would remove damage from itself, this character may use this superpower. The enemy character does not remove any damage.',
      },
      {
        name: 'Kinetic Energy Absorption',
        type: 'Passive',
        text: 'When this character is dealt damage by a Physical attack, after the attack is resolved, if it is not Dazed, it gains 1 power and may Advance Short.',
      },
      {
        name: 'Healing Factor [1]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP109_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 50.4,
      zoom: 1.3,
      pan: 46,
    },
    expansion: 'CP109',
  },
  {
    index: 'bishop',
    name: 'Bishop',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Uncanny X-Men', 'X-Force'],
    attacks: [
      {
        name: 'Xse Blaster',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if the defender is within Range 3, it gains the Incinerate special condition.',
        ],
      },
      {
        name: 'Return with Interest',
        range: 'A2',
        damage: 7,
        cost: 5,
        type: 'Physical',
        desc: [
          "When this attack is chosen, this character chooses whether this attack's type is Physical, Energy, or Mystic.",
          'During the Pay power Cost step of this attack, this character may spend up to 3 additional power. Add 1 die to each attack for each power spent in this way.',
          '[Wildcard] Extreme Force: After each attack is resolved, this character Pushes the defender Away Short. Then the defender gains the Slow special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Extreme Force',
            text: 'Extreme Force: After each attack is resolved, this character Pushes the defender Away Short. Then the defender gains the Slow special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Absorbed Energy Conversion',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Mutant Energy Absorption',
        type: 'Passive',
        text: "When this character is defending against an attack, for each [Wildcard] in the defense roll, it may change 1 of the attacker's [Crit], [Wildcard], or [Hit] results to a Blank. This character gains 1 power for each die changed this way.",
      },
      {
        name: 'Overload',
        type: 'Passive',
        text: 'During the Cleanup Phase, if this character has 8 or more power, it suffers 1 damage.',
      },
      {
        name: 'Immunity [Incinerate, Poison, Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/01/CP112_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 49,
      zoom: 1.19,
      pan: 49,
    },
    expansion: 'CP112',
  },
  {
    index: 'nightcrawler',
    name: 'Nightcrawler',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Uncanny X-Men'],
    attacks: [
      {
        name: 'Teleporting Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'Ha-HA!: After this attack is resolved, if it dealt damage and this character is not within Range 2 of the defender, the defender gains the Stun special condition.',
        ],
      },
      {
        name: 'Brimstone Blitz',
        range: 2,
        damage: 5,
        cost: 1,
        type: 'Physical',
        desc: [
          'Add dice to this attack equal to the number of times this character has been Placed this Turn.',
          '[Crit] [Hit] Flurry of Blows: After this attack is resolved, this character may make an additional attack action. This attack must target the original defender.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Flurry of Blows',
            text: 'Flurry of Blows: After this attack is resolved, this character may make an additional attack action. This attack must target the original defender.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Bamf!',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend 1 to 3 power to use this superpower. Place this character within Range X of itself, where X is the amount of power spent. This superpower can be used only once per Turn.',
      },
      {
        name: 'Puff of Smoke',
        type: 'Reactive',
        cost: 0,
        text: 'When this character makes an attack, after that attack is resolved, this character may use this superpower. Place this character within Range 2 of the defender.',
      },
      {
        name: 'Unglaublich Acrobatics',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack or would make a dodge roll, it may use this superpower. Add 2 dice to this character's defense or dodge roll.",
      },
      {
        name: 'Invisible in Shadow',
        type: 'Passive',
        text: 'While this character is within Range 1 of a terrain feature of Size 2 or more, this character gains the Stealth Passive superpower.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/01/CP112_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 48.2,
      zoom: 1.25,
      pan: 47,
    },
    expansion: 'CP112',
  },
  {
    index: 'klaw',
    name: 'Klaw',
    alias: '',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 5,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Sonic Blast',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Suppressive: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
          '[Crit] [Wildcard] Stun: Before damage is dealt, the defender suffers the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppressive',
            text: 'Suppressive: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Stun',
            text: 'Stun: Before damage is dealt, the defender suffers the Stun special condition.',
          },
        ],
      },
      {
        name: 'Sonic Shockwave',
        range: 'B5',
        damage: 7,
        cost: 5,
        type: 'Energy',
        desc: [
          'After the Range Tool is placed for this attack, destroy all Size 2 or smaller interactive terrain features it overlaps.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Black Market Entrepreneur (Affiliation: Criminal Syndicate)',
        type: 'Leadership',
        text: "When an allied character is Dazed or KO'd, after the effect is resolved, Klaw may Advance Short.",
      },
      {
        name: 'Reconstitute Form',
        type: 'Active',
        cost: 2,
        text: 'This character removes up to 2 damage from itself. This superpower can be used only once per Turn.',
      },
      {
        name: 'Soundwave Barrier',
        type: 'Reactive',
        cost: 3,
        text: 'When an enemy character ends its Activation within Range 3 of this character, it may use this superpower. This character may Push the enemy character Away Short.',
      },
      {
        name: 'Absorb Vibrations',
        type: 'Passive',
        text: 'When this character is targeted by an enemy Physical or Energy attack or makes a Dodge roll, after the effect is resolved, it gains 1 power. Additionally, this character cannot be Pushed or Advanced by effects of Energy attacks or enemy superpowers.',
      },
      {
        name: 'Immunity [Bleed, Incinerate, Poison, Shock]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/05/Klaw_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 51,
      zoom: 1.05,
      pan: 48,
    },
    expansion: 'CP116',
  },
  {
    index: 'mbaku',
    name: 'M\'Baku',
    alias: '',
    statistics: {
      health: 8,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 4,
    },

    affiliation: ['Criminal Syndicate', 'Wakanda'],
    attacks: [
      {
        name: 'Knobkerrie',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to damage dealt.',
          '[Wildcard] Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          '[Crit] Push: Before damage is dealt, this character may Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, this character may Push the defender Away Short.',
          },
        ],
      },
      {
        name: 'Wrath of the Jabari',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Medium.',
          '[Wildcard] [Hit] Avalanche: After this attack is resolved, this character may Advance Short. It may then make a Knobkerrie attack targeting a different enemy character.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Avalanche',
            text: 'Avalanche: After this attack is resolved, this character may Advance Short. It may then make a Knobkerrie attack targeting a different enemy character.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Blessed by Ghekre (Affiliation: Wakanda)',
        type: 'Leadership',
        text: 'Once per Turn, when an allied character is Contesting an objective token and would be Pushed or Placed by an enemy effect, roll a die. If the result is a [Crit], [Wildcard], or [Block], the character is not Pushed or Placed. Additionally, once per Turn, when an allied character makes an attack, if there are 1 or more [Wildcard] results in its attack roll, it may change 1 of its dice to a [Hit].',
      },
      {
        name: 'Strength of the White Gorilla',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 3 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Chieftain of the Jabari',
        type: 'Passive',
        text: 'This character cannot be Pushed or Advanced by the special effects of Physical or Energy attacks from characters of Size 3 or less.',
      },
      {
        name: 'Solid Frame',
        type: 'Passive',
        text: 'This character does not suffer damage from collisions with other characters.',
      },
      {
        name: 'Immunity [Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/05/MBaku_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 48.5,
      zoom: 1.03,
      pan: 48,
    },
    expansion: 'CP116',
  },
  {
    index: 'yondu',
    name: 'Yondu',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Yaka Arrow',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'The defender does not benefit from Cover.',
          '[Wildcard] Slow: After this attack is resolved, the defender gains the Slow special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After this attack is resolved, the defender gains the Slow special condition.',
          },
        ],
      },
      {
        name: 'Whistle While You Work',
        range: 4,
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] [Hit] Yaka Mastery: After this attack is resolved, this character may make a Whistle While You Work attack without paying the power cost. This attack must target another character within Range 3 of the original target character and any distance from this character that has not been targeted by a Whistle While You Work attack this Round.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Yaka Mastery',
            text: 'Yaka Mastery: After this attack is resolved, this character may make a Whistle While You Work attack without paying the power cost. This attack must target another character within Range 3 of the original target character and any distance from this character that has not been targeted by a Whistle While You Work attack this Round.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes an attack action followed immediately by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Ravager Code: Steal Everything',
        type: 'Reactive',
        cost: 1,
        text: 'When a character within Range 2 of this character would drop 1 or more objective tokens, this character may use this superpower. Move 1 objective token that character would drop to this character. This character is now holding that token. This character may not hold more tokens than the Crisis specifies.',
      },
      {
        name: 'Quickdraw',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an attack and the attacker is not within Range 2 of this character, this character may use this superpower. Instead of rolling dice equal to its Defense, it rolls 5 defense dice. Then, if this character suffers no damage from the attack, after the attack is resolved, the attacker suffers 2 damage.',
      },
      {
        name: 'The Pirate Way',
        type: 'Passive',
        text: 'While this character is holding 1 or more objective tokens or Contesting a Secure objective, it may reroll 1 die in its attack and defense rolls.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/11/CP126-Product-Image.webp',
    imageFocus: {
      x: 31.8,
      y: 49.3,
      zoom: 1.8,
    },
    expansion: 'CP126',
  },
  {
    index: 'nova',
    name: 'Nova',
    alias: '',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Nova Burst',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Away Short.',
          },
        ],
      },
      {
        name: 'Gravimetric Cannon',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'Push: After this attack is resolved, if it dealt damage, Push the defender Away Short.',
          '[Wildcard] [Block] Judgment: After this attack is resolved, the defender gains the Judgment special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Judgment',
            text: 'Judgment: After this attack is resolved, the defender gains the Judgment special condition.',
          },
        ],
      },
      {
        name: 'Lightspeed Lance',
        range: 'B5',
        damage: 7,
        cost: 5,
        type: 'Energy',
        desc: [
          'After all attacks generated by this attack are resolved, Place this character within Range 1 of the last character targeted by this attack.',
          '[Wildcard] Push: After each attack is resolved, Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After each attack is resolved, Push the defender Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Faster Than Light',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes an attack action. After the attack is resolved, Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Xandarian Worldmind',
        type: 'Reactive',
        cost: 'X',
        text: 'When this character or an allied character within Range 3 makes a defense or dodge roll, during the Modify Dice step, this character may spend up to 3 power to use this superpower. For each power spent, the allied character may reroll 1 of its defense or dodge dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Nova Force',
        type: 'Passive',
        text: 'When this character makes a move action during its Activation, after the effect is resolved, it gains 2 power and may remove all special conditions from itself. Add 3 dice to the next attack roll made as part of a Nova Burst or Lightspeed Lance attack made by this character this Activation. This character can be affected by this superpower only once per Turn.',
      },
      {
        name: 'Flight, Immunity [Incinerate]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/11/CP126_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 45.7,
      zoom: 1.54,
      pan: 46,
    },
    expansion: 'CP126',
  },
  {
    index: 'blue-marvel',
    name: 'Blue Marvel',
    alias: 'Adam Brashear',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },
    affiliation: [
      'Mighty Avengers',
      'Defenders',
    ],
    attacks: [
      {
        name: 'Anti-Matter Blast',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Stun: After the attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After the attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Let Loose',
        range: 'A2',
        damage: 8,
        cost: 5,
        type: 'Energy',
        desc: [
          '[Crit] [Wildcard] Energy Pulse: After each attack is resolved, deal 1 damage to each other enemy character within Range 2 of this character. Then this character loses 1 power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Energy Pulse',
            text: 'Energy Pulse: After each attack is resolved, deal 1 damage to each other enemy character within Range 2 of this character. Then this character loses 1 power.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "Time's Up",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 3, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Anti-Matter Barrier',
        type: 'Reactive',
        cost: 3,
        text: 'When this character or another allied character within Range 3 is defending, during the Modify Dice step, this character may use this superpower. The defender may reroll any number of defense dice, including [Failure] results.',
      },
      {
        name: 'Hyper Cosmic Awareness',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Failure].',
      },
      {
        name: 'Living Anti-Matter Reactor',
        type: 'Passive',
        text: 'When attacking, defending, or dodging, this character adds [Failure] results to its total successes.',
      },
      {
        name: 'Flight, Immunity [Incinerate, Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/01/CP129-web@1400.webp',
    imageFocus: {
      x: 69.6,
      y: 47.8,
      zoom: 1.26,
    },
    expansion: 'CP129',
  },
  {
    index: 'spectrum',
    name: 'Spectrum',
    alias: 'Monica Rambeau',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },
    affiliation: [
      'Mighty Avengers',
    ],
    attacks: [
      {
        name: 'Gamma Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Photon Blast',
        range: 'B4',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          'This character may reroll all of the attack dice for this attack.',
        ],
      },
      {
        name: 'Pulsar Wave',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, Place this character within Range 1 of its current position.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Medium.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Medium.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Stronger Together Than Apart (Affiliation: Mighty Avengers)',
        type: 'Leadership',
        text: 'Once per Turn, when an allied character would gain 1 or more power, it may choose to gain 1 less power. If it does, after the effect is resolved, choose an allied character. The chosen character gains 1 power.',
      },
      {
        name: 'Energy Boost',
        type: 'Reactive',
        cost: 2,
        text: 'When this character or another allied character within Range 4 of this character makes an attack, during the Create Attack Dice Pool step, this character may use this superpower. The attacking character adds 2 dice to its attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'Multi-Spectrum Energy Absorption',
        type: 'Passive',
        text: "When this character is defending against an attack, for each [Wildcard] in the defense roll, it may change 1 of the attacker's [Crit], [Wildcard], or [Hit] results to a Blank. This character gains 1 power for each die changed in this way.",
      },
      {
        name: 'Flight, Immunity [Bleed, Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/01/CP129-web@1400.webp',
    imageFocus: {
      x: 30.7,
      y: 49.6,
      zoom: 1.81,
    },
    expansion: 'CP129',
  },
  {
    index: 'beta-ray-bill',
    name: 'Beta Ray Bill',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Asgard', 'Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Stormbreaker',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Summon the Storm',
        range: 4,
        damage: 6,
        cost: 2,
        type: 'Energy',
        desc: [
          'If the defender has the Flight Passive superpower, this character may reroll up to 2 of its attack dice, including [Failure] results.',
          '[Wildcard] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Godhunter',
        range: 2,
        damage: 5,
        cost: 3,
        type: 'Energy',
        desc: [
          "Add dice to the attack roll equal to the defender's Size.",
          '[Crit] [Wildcard] [Hit] Hurl: After this attack is resolved, Throw the defender Medium.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Hurl',
            text: 'Hurl: After this attack is resolved, Throw the defender Medium.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Immeasurable Strength',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Korbinite Cybernetics',
        type: 'Reactive',
        cost: 1,
        text: 'If this character would suffer damage, it may use this superpower. Reduce the amount of damage suffered by 1.',
      },
      {
        name: 'Honorbound',
        type: 'Passive',
        text: 'After an attack targeting this character is resolved, if this character suffered damage, it may Advance Short Toward the attacker.',
      },
      {
        name: 'Blessed by the All-Father',
        type: 'Passive',
        text: 'During the Power Phase this character gains 1 additional power.',
      },
      {
        name: 'Flight, Immunity [Bleed, Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/01/CP130-Transparent.webp',
    imageFocus: {
      x: 28.3,
      y: 34.7,
      zoom: 1.44,
    },
    expansion: 'CP130',
  },
  {
    index: 'ulik',
    name: 'Ulik',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Criminal Syndicate'],
    attacks: [
      {
        name: 'Pounders',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: After this attack is resolved, if the defender is Size 4 or less, this character may Push it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 4 or less, this character may Push it Short.',
          },
        ],
      },
      {
        name: 'Shatter Mountains, Shatter Bones',
        range: 2,
        damage: 9,
        cost: 5,
        type: 'Physical',
        desc: [
          'After this attack is resolved, the defender gains the Stagger special condition.',
          '[Crit], [Wildcard], [Hit], [Failure]Shatter: After this attack is resolved, instead of inflicting the Stagger special condition, if the defender does not have an Activated token, you may give it an Activated token.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: ', [Wildcard], [Hit], [Failure]Shatter',
            text: ', [Wildcard], [Hit], [Failure]Shatter: After this attack is resolved, instead of inflicting the Stagger special condition, if the defender does not have an Activated token, you may give it an Activated token.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Bad Manners',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Crushing Leap',
        type: 'Active',
        cost: 3,
        text: 'Action: This character makes a Short Advance. Then this character is Placed within Range 2 of its current position. Then this character may make a Pounders attack.',
      },
      {
        name: 'Trollish Temper',
        type: 'Passive',
        text: 'During the Power Phase this character gains 1 additional power.',
      },
      {
        name: 'Trollhide',
        type: 'Passive',
        text: 'When this character would suffer damage, reduce the amount suffered by 1, to a minimum of 1.',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/01/Ulik_FB.webp',
    imageFocus: {
      x: 50,
      y: 51,
      zoom: 1.08,
      pan: 48,
    },
    expansion: 'CP130',
  },
  {
    index: 'gwenpool',
    name: 'Gwenpool',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['A-Force', 'Avengers', 'Criminal Syndicate'],
    attacks: [
      {
        name: 'Stabby Swords',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: "Gwenpool's Bag of Tricks",
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] [Hit] Gwenpool Special: After this attack is resolved, the defender gains 1 of the following special conditions: Bleed, Incinerate, Poison, or Shock.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Gwenpool Special',
            text: 'Gwenpool Special: After this attack is resolved, the defender gains 1 of the following special conditions: Bleed, Incinerate, Poison, or Shock.',
          },
        ],
      },
      {
        name: 'This End Toward Target',
        range: 4,
        damage: 8,
        cost: 4,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender gains the Incinerate and Stun special conditions.',
          '[Wildcard] Scorched Earth: Before damage is dealt, all other characters within Range 2 of the defender suffer 1 damage and gain the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Scorched Earth',
            text: 'Scorched Earth: Before damage is dealt, all other characters within Range 2 of the defender suffer 1 damage and gain the Incinerate special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Travel Through Gutter Space',
        type: 'Active',
        cost: 2,
        text: 'This character drops all objective tokens it is holding. Then Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Retcon Powers Activate!',
        type: 'Reactive',
        cost: 'X',
        text: 'While this character is attacking or defending, during the Modify Dice step, it may spend up to 3 power to use this superpower. For each 1 power spent, this character may reroll 1 of its attack or defense dice. This superpower may be used only once per Turn.',
      },
      {
        name: 'Plot Armor',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/03/Gwenpool_FB.webp',
    imageFocus: {
      x: 50,
      y: 48.6,
      zoom: 1.09,
      pan: 44,
    },
    expansion: 'CP137',
  },
  {
    index: 'squirrel-girl',
    name: 'Squirrel Girl',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Avengers'],
    attacks: [
      {
        name: 'Knuckle Spike Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Ambush: After this attack is resolved, Place this character within Range 1 of the defender.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Ambush',
            text: 'Ambush: After this attack is resolved, Place this character within Range 1 of the defender.',
          },
        ],
      },
      {
        name: 'Army of Squirrels',
        range: 4,
        damage: 6,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Bleed and Stun special conditions.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 3 or less, Push it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 3 or less, Push it Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Tippy-Toe Takedown!',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend any amount of power to use this superpower. Choose an enemy character within Range 3 of this character that has Threat equal to or lower than the amount of power spent to use this superpower. Move the Tippy-Toe token to that character. While that character has the Tippy-Toe token, it does not add [Crit] results in its attack, defense, or dodge rolls to its total successes and cannot add dice to its attack, defense, or dodge rolls as a result of [Crit] results.',
      },
      {
        name: 'Tippy Come Back!',
        type: 'Reactive',
        cost: 0,
        text: 'When this character is targeted by an attack, it may use this superpower. Move the Tippy-Toe token to this character from anywhere.',
      },
      {
        name: 'Squirrelese',
        type: 'Passive',
        text: "This character begins the Game with a Tippy-Toe token. While this character has the Tippy-Toe token, it may reroll up to 2 dice when making an attack, defense, or dodge roll. During the Power Phase, you may move the token from anywhere to this character. Whenever a character is Dazed or KO'd while it has the Tippy-Toe token, move the Tippy-Toe token to this character. This character cannot have a Tippy- Toe token except the one it begins the Game with. When this character is removed from the battlefield, remove its Tippy-Toe token from the Game. Additionally, when this character is Dazed, move the Tippy-Toe token to this character from anywhere.",
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      superpowers: [
        {
          name: 'Tippy-Toe Takedown!',
          type: 'Active',
          cost: 'X',
          text: 'This character may spend any amount of power to use this superpower. Choose an enemy character within Range 3 of this character that has Threat equal to or lower than the amount of power spent to use this superpower. Move the Tippy-Toe token to that character. While that character has the Tippy-Toe token, it does not add [Crit] results in its attack, defense, or dodge rolls to its total successes and cannot add dice to its attack, defense, or dodge rolls as a result of [Crit] results.',
        },
        {
          name: 'Guardian Squirrel',
          type: 'Passive',
          text: "When this character would be KO'd by an enemy effect, if it has the Tippy-Toe token, remove the token from the Game. This character removes 1 damage, is not KO'd, and may be Placed within Range 2 of its current position. Then this character cannot have Tippy-Toe tokens for the rest of the Game.",
        },
        {
          name: 'Squirrelese',
          type: 'Passive',
          text: "This character begins the Game with a Tippy-Toe token. While this character has the Tippy-Toe token, it may reroll up to 2 dice when making an attack, defense, or dodge roll. During the Power Phase, you may move the token from anywhere to this character. Whenever a character is Dazed or KO'd while it has the Tippy-Toe token, move the Tippy-Toe token to this character. This character cannot have a Tippy- Toe token except the one it begins the Game with. When this character is removed from the battlefield, remove its Tippy-Toe token from the Game.",
        },
        {
          name: 'Wall Crawler',
          type: 'Passive',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/04/CP137-Product-Image.webp',
    imageFocus: {
      x: 22.3,
      y: 37.9,
      zoom: 1.34,
    },
    expansion: 'CP137',
  },
  {
    index: 'the-black-widow',
    name: 'The Black Widow',
    alias: 'Natasha Romanova',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['A-Force', 'Avengers', 'S.H.I.E.L.D.', 'Thunderbolts'],
    attacks: [
      {
        name: 'Shock Batons',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Shock: Before damage is dealt, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: Before damage is dealt, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Widow Stingers',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Stun: Before damage is dealt, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: Before damage is dealt, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Deadly Origins',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] [Hit] Finisher: After this attack is resolved, this character may make a Shock Batons attack. This character may reroll any number of its dice during that attack, including [Failure] results.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Finisher',
            text: 'Finisher: After this attack is resolved, this character may make a Shock Batons attack. This character may reroll any number of its dice during that attack, including [Failure] results.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Calculated Risk',
        type: 'Reactive',
        cost: 2,
        text: 'While this character is defending against a Physical or Mystic attack, during the Modify Dice step of the attack, it may use this superpower. This character may reroll any number of its defense dice, including [Failure] results.',
      },
      {
        name: 'All that Matters is the Mission',
        type: 'Passive',
        text: 'When this character would drop an objective token, its controlling player chooses where to Place the token instead of their opponent.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if this attacker is within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_BlackWidow_Widescreen.webp',
    imageFocus: {
      x: 50,
      y: 60.1,
      zoom: 1.41,
      pan: 54,
    },
    expansion: 'CP143',
  },
  {
    index: 'invincible-iron-man',
    name: 'Invincible Iron Man',
    alias: 'Tony Stark',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Repulsor Mk2',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if it did not deal damage, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, Push the defender Away Short.',
          },
        ],
      },
      {
        name: 'Billion-Dollar Punch',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'Before damage is dealt, Place this character within Range 1 of the defender.',
          '[Wildcard] [Hit] Throw: After the attack is resolved, if the defender is Size 3 or less, Throw it Away Medium.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After the attack is resolved, if the defender is Size 3 or less, Throw it Away Medium.',
          },
        ],
      },
      {
        name: 'Focused Unibeam',
        range: 5,
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          'When rolling additional dice for [Crit] results during this attack, roll 2 additional dice instead of 1 for each [Crit] in the attack roll.',
          'After this attack is resolved, if the attack roll contains any [Crit] results, this character suffers 2 damage.',
        ],
      },
    ],
    superpowers: [
      {
        name: "Let's Get You an Upgrade (Affiliation: S.H.I.E.L.D.)",
        type: 'Leadership',
        text: 'While an allied character is attacking, defending, or dodging, during the Modify Dice step, it may spend 1 power. If it does, it may reroll 1 of its dice.',
      },
      {
        name: 'J.A.R.V.I.S.',
        type: 'Reactive',
        cost: 'X',
        text: 'While another allied character within Range 4 is attacking, during the Modify Dice step of the attack, this character may spend 1 – 3 power to use this superpower. For each power spent, the allied character may reroll 1 of its attack dice.',
      },
      {
        name: 'I Am Iron Man',
        type: 'Reactive',
        cost: 1,
        text: 'If this character would suffer damage from an enemy effect, it may use this superpower. Reduce the amount of damage suffered by 1.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_IronMan_Widescreen.webp',
    imageFocus: {
      x: 50,
      y: 59.6,
      zoom: 1.32,
      pan: 53,
    },
    expansion: 'CP143',
  },
  {
    index: 'captain-america-first-avenger',
    name: 'Captain America, First Avenger',
    alias: 'Steve Rogers',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Shield Bounce',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Hit] Bounce: After this attack is resolved, this character may make an additional Shield Bounce attack. The additional attack must target another character within Range 3 of the original defender, may be any distance from this character, and does not have the Bounce special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bounce',
            text: 'Bounce: After this attack is resolved, this character may make an additional Shield Bounce attack. The additional attack must target another character within Range 3 of the original defender, may be any distance from this character, and does not have the Bounce special rule.',
          },
        ],
      },
      {
        name: 'Brooklyn Brawler',
        range: 3,
        damage: 5,
        cost: 4,
        type: 'Physical',
        desc: [
          "Add dice to the attack roll equal to the defender's Size.",
          '[Crit] Push: After this attack is resolved, if the defender is Size 3 or less, this character may Push it Away Short.',
          '[Wildcard] [Hit] [Block] Frontliner: After this attack is resolved, this character may make an additional Brooklyn Brawler attack without paying the power cost. The additional attack must target a different defender and does not have the Frontliner special rule.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 3 or less, this character may Push it Away Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Frontliner',
            text: 'Frontliner: After this attack is resolved, this character may make an additional Brooklyn Brawler attack without paying the power cost. The additional attack must target a different defender and does not have the Frontliner special rule.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "Earth's Mightiest Heroes (Affiliation: Avengers)",
        type: 'Leadership',
        text: 'Once per turn, when an allied character is attacking, during the Modify Dice step, if there are 1 or more [Hit] results in the attack roll, it may spend 1 power. If it does, it changes 1 of its results to any other result.',
      },
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per turn.',
      },
      {
        name: 'Perfect Block',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by an attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      superpowers: [
        {
          name: "Earth's Mightiest Heroes (Affiliation: Avengers)",
          type: 'Leadership',
          text: 'Once per turn, when an allied character is attacking, during the Modify Dice step, if there are 1 or more [Hit] results in the attack roll, it may spend 1 power. If it does, it changes 1 of its results to any other result.',
        },
        {
          name: 'Charge',
          type: 'Active',
          cost: 2,
          text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per turn.',
        },
        {
          name: 'Perfect Block',
          type: 'Reactive',
          cost: 2,
          text: "When this character is targeted by an attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
        },
        {
          name: 'I Can Do This All Day',
          type: 'Passive',
          text: 'When defending against attacks, this character adds Blanks in its defense roll to its total successes.',
        },
      ],
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_CaptainAmerica_Widescreen.webp',
    imageFocus: {
      x: 50,
      y: 49.9,
      zoom: 1.22,
      pan: 40,
    },
    expansion: 'CP143',
  },
  {
    index: 'spectacular-spider-man',
    name: 'Spectacular Spider-Man',
    alias: 'Peter Parker',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['S.H.I.E.L.D.', 'Web Warriors'],
    attacks: [
      {
        name: 'Swinging Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] [Hit] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
      {
        name: 'Impact Webbing',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Web-Head Wallop',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          '[Wildcard] [Hit] Catch!: After this attack is resolved, you may choose an interactive terrain feature of Size 2 or less and within Range 3 of this character and destroy it. The defender suffers a collision as if the terrain feature had collided with it.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Catch!',
            text: 'Catch!: After this attack is resolved, you may choose an interactive terrain feature of Size 2 or less and within Range 3 of this character and destroy it. The defender suffers a collision as if the terrain feature had collided with it.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Web-Slinger',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Proportionate Strength of a Spider',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character of Size 3 or less within Range 3 and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Spider-Sense',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_SpiderMan_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 52.7,
      zoom: 1.37,
      pan: 64,
    },
    expansion: 'CP143',
  },
  {
    index: 'winter-soldier-operative',
    name: 'Winter Soldier, Operative',
    alias: 'James "Bucky" Barnes',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Avengers', 'Cabal', 'Hydra', 'S.H.I.E.L.D.', 'Thunderbolts', 'Winter Guard'],
    attacks: [
      {
        name: 'Spec Ops Rifle',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Suppressive: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppressive',
            text: 'Suppressive: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
          },
        ],
      },
      {
        name: 'Concussion Grenade',
        range: 3,
        damage: 5,
        cost: 1,
        type: 'Energy',
        desc: [
          'If this attack deals damage, after the attack is resolved, the defender gains the Stun special condition.',
          '[Wildcard] Blinding Flash: After the attack is resolved, the defender and enemy characters within Range 2 of it gain the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Blinding Flash',
            text: 'Blinding Flash: After the attack is resolved, the defender and enemy characters within Range 2 of it gain the Shock special condition.',
          },
        ],
      },
      {
        name: 'The Red Agent',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] [Hit] Clean Sweep: After this attack is resolved, deal 1 damage to each other enemy character within Range 3 of this character.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Clean Sweep',
            text: 'Clean Sweep: After this attack is resolved, deal 1 damage to each other enemy character within Range 3 of this character.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Kill Box',
        type: 'Reactive',
        cost: 3,
        text: 'When an enemy character ends an Advance or is Placed within Range 4 of this character, this character may use this superpower. Choose an interactive terrain feature of Size 3 or less and within Range 2 of the enemy character that was Advanced or Placed. Destroy that terrain feature. The enemy character suffers a collision as if the terrain feature had collided with it. This superpower can be used only once per Turn.',
      },
      {
        name: 'Spetsnaz Training',
        type: 'Passive',
        text: 'This character may reroll 1 die when either attacking or being attacked by a character that is within Range 1.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_WinterSoldier_Widescreen-1-e1704466060534.webp',
    imageFocus: {
      x: 50,
      y: 48.1,
      zoom: 1.04,
      pan: 48,
    },
    expansion: 'CP143',
  },
  {
    index: 'captain-marvel-cosmic-avenger',
    name: 'Captain Marvel, Cosmic Avenger',
    alias: 'Carol Danvers',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['A-Force', 'Avengers', 'Mighty Avengers'],
    attacks: [
      {
        name: 'Photon Blast',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          },
        ],
      },
      {
        name: 'Sonic Boom',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Concussive: After this attack is resolved, the defender loses 1 power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Concussive',
            text: 'Concussive: After this attack is resolved, the defender loses 1 power.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Enhanced Energy Absorption',
        type: 'Passive',
        text: "When this character is defending against an Energy or Mystic attack, for each [Wildcard] in the defense roll, it may change 1 of the attacker's [Crit], [Wildcard], or [Hit] results to a Blank. This character gains 1 power for each die changed in this way.",
      },
      {
        name: 'Higher, Further, Faster',
        type: 'Passive',
        text: "At the start of this character's Activation, if it has six or more power, it transforms into Captain Marvel, Cosmic Avenger (Binary).",
      },
      {
        name: 'You Call That a Punch?',
        type: 'Passive',
        text: 'When this character is dealt damage by an enemy effect, after the effect is resolved, it gains 1 power.',
      },
      {
        name: 'Flight, Immunity [Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_CaptainMarvel_Widescreen.webp',
    imageFocus: {
      x: 50,
      y: 48.5,
      zoom: 1.03,
      pan: 48,
    },
    expansion: 'CP143',
  },
  {
    index: 'doc-ock-sinister-scientist',
    name: 'Doc Ock, Sinister Scientist',
    alias: 'Otto Octavius',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Spider-Foes'],
    attacks: [
      {
        name: 'Striking Tentacles',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Flurry of Arms: When making this attack, each [Wildcard] in the attack roll counts as 2 successes.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Flurry of Arms',
            text: 'Flurry of Arms: When making this attack, each [Wildcard] in the attack roll counts as 2 successes.',
          },
        ],
      },
      {
        name: 'Arm Lasers2.0',
        range: 'B4',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          '[Wildcard] Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Scientific Breakthrough',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'If this attack deals damage, after this attack is resolved, the defender gains the Bleed, Poison, and Shock special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Sinister Six (Affiliation: Spider-Foes)',
        type: 'Leadership',
        text: 'Once per Turn, after an attack targeting an allied character is resolved, if that character is not Dazed, it gains 1 power. Additionally, once per Turn, when an allied character suffers damage from an enemy attack, after that attack is resolved, it may remove 1 of the following special conditions from itself: Shock, Slow, or Incinerate.',
      },
      {
        name: "Ock's Grasp",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or enemy character, both of Size 3 or less and within Range 3, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Scientific Hubris',
        type: 'Passive',
        text: 'When this character rolls dice, after the effect is resolved, if the roll contained 1 or more [Crit] results, this character gains 1 power.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_DocOck_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 46.4,
      zoom: 1.08,
      pan: 45,
    },
    expansion: 'CP143',
  },
  {
    index: 'red-skull-master-of-the-world',
    name: 'Red Skull, Master of the World',
    alias: 'Johann Schmidt',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Cosmic Burst',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Energy or Mystic.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Reality Bows to Me!',
        range: 4,
        damage: 7,
        cost: 4,
        type: 'Mystic',
        desc: [
          '[Crit] [Wildcard] [Hit] Reality Rupture: After this attack is resolved, this character may make an additional Reality Bows to Me! attack without paying the power cost. This additional attack must target a character within Range 2 of the original defender that has not been targeted by Reality Bows to Me! this Round.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Reality Rupture',
            text: 'Reality Rupture: After this attack is resolved, this character may make an additional Reality Bows to Me! attack without paying the power cost. This additional attack must target a character within Range 2 of the original defender that has not been targeted by Reality Bows to Me! this Round.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'My Cabal is Only for the Strong (Affiliation: Cabal)',
        type: 'Leadership',
        text: 'Once per Turn, after a non-Grunt allied character rolls attack dice but before the Resolve Criticals step, it may treat 1 [Failure] result in the attack roll as a [Crit] result for the remainder of the roll. If it does, after the attack is resolved, the attacking character loses 1 power. If it does not lose power, it suffers 1 damage instead.',
      },
      {
        name: 'Reshape the World',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 3 or less and within Range 3, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Nothing is Beyond My Reach',
        type: 'Active',
        cost: 4,
        text: 'Choose this character or another character within Range 2 of it and Place it within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Power is Only for the One Who Rules',
        type: 'Passive',
        text: 'When this character spends power to make an attack action or to use a superpower, it may spend power for the attack or superpower from an allied character within Range 3 of it.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_RedSkull_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 43.7,
      zoom: 1.18,
      pan: 47,
    },
    expansion: 'CP143',
  },
  {
    index: 'crossbones-merciless-merc',
    name: 'Crossbones, Merciless Merc',
    alias: 'Brock Rumlow',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Hydra', 'Intelligencia'],
    attacks: [
      {
        name: 'Plasma Beam',
        range: 'B3',
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          "[Wildcard] [Failure] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Up Close and Personal',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if the defender is Size 2 or less, this character Throws it Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Aggressive',
        type: 'Passive',
        text: 'After an attack targeting this character is resolved, if this character suffered damage, it may Advance Toward the attacker Short.',
      },
      {
        name: 'I Can Take It',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1.',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_Crossbones_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 57,
      zoom: 1.3,
      pan: 50,
    },
    expansion: 'CP143',
  },
  {
    index: 'baron-helmut-zemo',
    name: 'Baron Helmut Zemo',
    alias: 'Helmut Zemo',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Hydra'],
    attacks: [
      {
        name: 'Sword Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Crit] [Wildcard] Dancing Strike: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Dancing Strike',
            text: 'Dancing Strike: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
      {
        name: 'Adhesive X Pistol',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          '[Wildcard] Slow: After this attack is resolved, the defender gains the Slow special condition.',
          '[Crit] [Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
          '[Crit] [Wildcard] [Failure] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After this attack is resolved, the defender gains the Slow special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
      {
        name: 'Coup de Grâce',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          "After this attack is resolved, if the defender was Dazed or KO'd by this attack, this character may Advance Short.",
        ],
      },
    ],
    superpowers: [
      {
        name: 'Army of Evil (Affiliation: Hydra)',
        type: 'Leadership',
        text: 'When this Leadership becomes active, add 1 Hydra or Unaffiliated Team Tactic Card from your unused Team Tactic Cards to your available Team Tactic Cards. It may be played this Game. Additionally, once each Turn, after 1 or more allied characters pay power to play a Team Tactic Card, choose 1 of the characters that paid power to play the card. The chosen character gains 1 power.',
      },
      {
        name: 'Quick Step',
        type: 'Active',
        cost: 2,
        text: 'This character Advances Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Master Duelist',
        type: 'Passive',
        text: 'If this character makes a Sword Strike attack against a character it has already made an attack against this Turn, add 2 dice to the attack roll.',
      },
      {
        name: 'Strategic Genius',
        type: 'Passive',
        text: 'This character and allied characters within Range 2 of it may reroll 1 die in their attack or defense rolls.',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_BaronZemo_Widescreen.webp',
    imageFocus: {
      x: 50,
      y: 57.2,
      zoom: 1.26,
      pan: 43,
    },
    expansion: 'CP143',
  },
  {
    index: 'ultron-metal-tyrant',
    name: 'Ultron, Metal Tyrant',
    alias: 'Ultron',
    statistics: {
      health: 8,
      speed: 'M',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 5,
    },

    affiliation: ['Cabal'],
    attacks: [
      {
        name: 'Concussion Blasters',
        range: 4,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Nano-Corruption: After this attack is resolved, the defender gains the Poison and Bleed special conditions.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Nano-Corruption',
            text: 'Nano-Corruption: After this attack is resolved, the defender gains the Poison and Bleed special conditions.',
          },
        ],
      },
      {
        name: 'Extinction Protocols',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the target character is Size 4 or less, this character Throws it Short.',
          '[Wildcard] Explosive Force: After this attack is resolved, other characters within Range 2 of this character are Pushed Away from this character Short. Pushed characters suffer 1 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Explosive Force',
            text: 'Explosive Force: After this attack is resolved, other characters within Range 2 of this character are Pushed Away from this character Short. Pushed characters suffer 1 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Kinetic Field Generator',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Encephalo-Beam',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3 and Advance it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Metal Mind',
        type: 'Passive',
        text: 'When this character is defending against a Mystic attack, count each [Wildcard] in the defense roll as 2 successes. Additionally, this character cannot be Pushed or Advanced by the special rules of Mystic enemy attacks or enemy superpowers.',
      },
      {
        name: 'I Will Create a Better Age',
        type: 'Passive',
        text: 'When a terrain feature is destroyed by an allied effect, if there is not an allied Ultron Drones in play, you may Place an Ultron Drones into play within Range 3 of this character. It gains the Stagger special condition and is part of your Squad.',
      },
      {
        name: 'Flight, Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_Ultron_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 54.7,
      zoom: 1.14,
      pan: 79,
    },
    expansion: 'CP143',
  },
  {
    index: 'ultron-drones',
    name: 'Ultron Drones',
    alias: '',
    statistics: {
      health: 3,
      speed: 'M',
      height: 2,
      points: null,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 2,
    },

    affiliation: [],
    attacks: [
      {
        name: 'Energy Blast',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [],
      },
    ],
    superpowers: [
      {
        name: 'Rough Around the Edges',
        type: 'Reactive',
        cost: 0,
        text: 'When this character would be removed from the battlefield, enemy characters within Range 2 of this character suffer 1 damage. An allied Ultron, Metal Tyrant gains 1 power for each damage dealt this way. Then this character is removed from the battlefield.',
      },
      {
        name: 'Programmed for Destruction',
        type: 'Passive',
        text: 'This character cannot pick up, hold, Interact with, or Contest objective tokens.',
      },
      {
        name: 'Flight, Grunts [Ultron, Metal Tyrant], Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/08/CP143_Ultron_Widescreen-1.webp',
    imageFocus: {
      x: 50,
      y: 63,
      zoom: 1.61,
      pan: 29,
    },
    expansion: 'CP143',
  },
  {
    index: 'immortal-hulk',
    name: 'Immortal Hulk',
    alias: '',
    statistics: {
      health: 15,
      speed: 'S',
      height: 4,
      points: 7,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 5,
    },

    affiliation: ['Defenders', 'Midnight Sons'],
    attacks: [
      {
        name: 'Smash',
        range: 2,
        damage: 7,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Throw: After this attack is resolved, if the target character is Size 4 or less, this character may Throw the target character Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the target character is Size 4 or less, this character may Throw the target character Short.',
          },
        ],
      },
      {
        name: 'Gamma Burst',
        range: 3,
        damage: 10,
        cost: 5,
        type: 'Physical',
        desc: [
          'Before damage is dealt, this character may Throw the target character Short.',
          'The target character does not gain power for damage dealt by this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Gamma Leap',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per turn.',
      },
      {
        name: 'Leave Hulk Alone!!!',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per turn.',
      },
      {
        name: 'Endless Rage',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 2 additional power.',
      },
      {
        name: 'Immortality',
        type: 'Passive',
        text: "During the Cleanup Phase, if this character has a Dazed token and an Immortality token, it is KO'd. Otherwise, during the Cleanup Phase, while this character is Dazed, if this character does not have an Immortality token, it removes all special conditions and all power from itself. For each power removed this way, it removes 1 damage from itself. It then removes its Dazed token and gains an Immortality token.",
      },
      {
        name: 'The Green Door',
        type: 'Passive',
        text: 'At the end of each turn, if this character has an Immortality token, it may remove 1 damage from itself. If this character ever has no damage, it removes its Immortality token.',
      },
      {
        name: 'Immunity [Hex, Poison, Stun], Peerless',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/03/CP144-Product-Image.webp',
    expansion: 'CP144',
  },
  {
    index: 'm-o-d-o-k-scientist-supreme',
    name: 'M.O.D.O.K., Scientist Supreme',
    alias: '',
    statistics: {
      health: 8,
      speed: 'S',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 5,
    },

    affiliation: ['Criminal Syndicate', 'Hydra', 'Intelligencia'],
    attacks: [
      {
        name: 'Doomsday Chair Arsenal',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'Before choosing a target, this character chooses whether the attack type is Physical or Energy.',
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Psionic Assault',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Mystic',
        desc: [
          'Before damage is dealt, this character may Advance the defender Short.',
          '[Wildcard] Disorient: Before damage is dealt, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Disorient',
            text: 'Disorient: Before damage is dealt, the defender gains the Stun special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Advanced Idea Mechanics (Affiliation: Criminal Syndicate)',
        type: 'Leadership',
        text: 'Once per Turn, when an allied character is attacking or defending, if it is holding or Contesting an objective token and has 1 or more [Wildcard] results in its roll, it may change 1 of its dice to a [Hit] or [Block].',
      },
      {
        name: "By My Calculations, You'll Be Dead in Seconds!",
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'All in This World Are Beneath Me!',
        type: 'Reactive',
        cost: 'X',
        text: 'While this character is attacking, during the Modify Dice step, if there is another allied character within Range 3 of it, this character may use this superpower. The allied character may spend up to 3 power. For each power spent this way, this character may reroll 1 attack die.',
      },
      {
        name: 'Genius Requires Sacrifice; Your Sacrifice to Be Precise!',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an enemy attack, this character may use this superpower. Choose another allied character within Range 2. The chosen character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Iam M.O.D.O.K., Master of the Mental Arts!',
        type: 'Passive',
        text: 'While this character is defending against a Mystic attack, it adds Blanks in its roll to its total successes. Additionally, this character cannot be Pushed or Advanced by the effect of enemy Mystic attacks or enemy superpowers.',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
      superpowers: [
        {
          name: 'Advanced Idea Mechanics (Affiliation: Criminal Syndicate)',
          type: 'Leadership',
          text: 'Once per Turn, when an allied character is attacking or defending, if it is holding or Contesting an objective token and has 1 or more [Wildcard] results in its roll, it may change 1 of its dice to a [Hit] or [Block].',
        },
        {
          name: "By My Calculations, You'll Be Dead in Seconds!",
          type: 'Active',
          cost: 2,
          text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Short. This superpower can be used only once per Turn.',
        },
        {
          name: 'All in This World Are Beneath Me!',
          type: 'Reactive',
          cost: 'X',
          text: 'While this character is attacking, during the Modify Dice step, if there is another allied character within Range 3 of it, this character may use this superpower. The allied character may spend up to 3 power. For each power spent this way, this character may reroll 1 attack die.',
        },
        {
          name: 'Genius Requires Sacrifice; Your Sacrifice to Be Precise!',
          type: 'Reactive',
          cost: 0,
          text: 'When this character is targeted by an enemy attack, this character may use this superpower. Choose another allied character within Range 2. The chosen character becomes the target of the attack regardless of Range and LOS.',
        },
        {
          name: 'Iam M.O.D.O.K., Master of the Mental Arts!',
          type: 'Passive',
          text: 'While this character is defending against a Mystic attack, it adds Blanks in its roll to its total successes. Additionally, this character cannot be Pushed or Advanced by the effect of enemy Mystic attacks or enemy superpowers.',
        },
      ],
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/03/CP145-Product-Image.webp',
    expansion: 'CP145',
  },
  {
    index: 'professor-x',
    name: 'Professor X',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 6,
    },

    affiliation: ['Uncanny X-Men'],
    attacks: [
      {
        name: 'Psychic Dart',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Root: After this attack is resolved, the defender gains the Root special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Root',
            text: 'Root: After this attack is resolved, the defender gains the Root special condition.',
          },
        ],
      },
      {
        name: 'Mental Suggestion',
        range: 3,
        damage: 6,
        cost: 1,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, if it dealt damage, this character may Advance the defender its Speed.',
        ],
      },
      {
        name: 'Astral Duel',
        range: 3,
        damage: 4,
        cost: 3,
        type: 'Mystic',
        desc: [
          "Add dice to the attack roll equal to the defender's Mystic Defense.",
          'The defender cannot reroll or modify dice in the defense roll during this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: "Xavier's School for Gifted Youngsters (Affiliation: Uncanny X-Men)",
        type: 'Leadership',
        text: 'Once per Turn, when an allied character spends 1 or more power to use an Active or Reactive superpower, after the effect is resolved, another allied character may gain 1 power.',
      },
      {
        name: "Professor's Guidance",
        type: 'Reactive',
        cost: 'X',
        text: 'While another allied character within Range 4 is attacking or defending, during the Modify Dice step of the attack, this character may spend 1–3 power to use this superpower. For each power spent, the allied attacking or defending character may reroll 1 of its dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Telepathic Lock',
        type: 'Passive',
        text: "When an enemy character targets this character with an attack, it may use its Mystic Defense regardless of the attack's type unless the attacker pays 2 power.",
      },
      {
        name: 'Omega-Level Telepath',
        type: 'Passive',
        text: 'This character cannot be Pushed or Advanced by the effects of Mystic attacks or enemy superpowers.',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/01/CP151_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 54.3,
      zoom: 1.56,
      pan: 42,
    },
    expansion: 'CP151',
  },
  {
    index: 'shadow-king',
    name: 'Shadow King',
    alias: '',
    statistics: {
      health: 8,
      speed: 'S',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 5,
    },

    affiliation: ['Brotherhood of Mutants', 'Hellfire Club'],
    attacks: [
      {
        name: 'Mental Shackle',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if it dealt damage, this character may Advance the defender Short.',
          '[Wildcard] Root: After this attack is resolved, the defender gains the Root special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Root',
            text: 'Root: After this attack is resolved, the defender gains the Root special condition.',
          },
        ],
      },
      {
        name: 'Astral Disintegration',
        range: 2,
        damage: 5,
        cost: 4,
        type: 'Mystic',
        desc: [
          'Add dice to the attack roll equal to the amount of power the target character has, to a maximum of 5.',
          'The defender cannot reroll or modify dice in the defense roll during this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Astral Fiend',
        type: 'Active',
        cost: 0,
        text: "Action: Place a Projection token within Range 3 of this character. When measuring Range for this character's attacks and superpowers, measure from the Projection token. When measuring Range for enemy Mystic attacks, enemy characters may measure to this character or its Projection token. When this character is dealt damage by an enemy Mystic attack, remove this token. At the beginning of the Cleanup Phase, remove this token. This superpower can be used only once per Turn.",
      },
      {
        name: 'Immortal Essence',
        type: 'Active',
        cost: 3,
        text: 'This character removes up to 3 damage from itself. This superpower can be used only once per Turn.',
      },
      {
        name: 'Nightmare Visions',
        type: 'Reactive',
        cost: 4,
        text: 'When a character ends an Advance within Range 3 of this character, this character may use this superpower. Roll 4 dice. The enemy character suffers 1 damage for each [Crit] and [Wildcard] in the result. If this superpower deals at least 1 damage, this character may Advance the enemy character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Omega Level Multi-Versal Entity',
        type: 'Passive',
        text: '. During the Power Phase, this character gains 1 additional power',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
      superpowers: [
        {
          name: 'Astral Fiend',
          type: 'Active',
          cost: 0,
          text: "Action: Place a Projection token within Range 3 of this character. When measuring Range for this character's attacks and superpowers, measure from the Projection token. When measuring Range for enemy Mystic attacks, enemy characters may measure to this character or its Projection token. When this character is dealt damage by an enemy Mystic attack, remove this token. At the beginning of the Cleanup Phase, remove this token. This superpower can be used only once per Turn.",
        },
        {
          name: 'Immortal Essence',
          type: 'Active',
          cost: 3,
          text: 'This character removes up to 3 damage from itself. This superpower can be used only once per Turn.',
        },
        {
          name: 'Nightmare Visions',
          type: 'Reactive',
          cost: 4,
          text: 'When a character ends an Advance within Range 3 of this character, this character may use this superpower. Roll 4 dice. The enemy character suffers 1 damage for each [Crit] and [Wildcard] in the result. If this superpower deals at least 1 damage, this character may Advance the enemy character Short. This superpower can be used only once per Turn.',
        },
        {
          name: 'Omega Level Multi-Versal Entity',
          type: 'Passive',
          text: 'During the Power Phase, this character gains 1 additional power.',
        },
      ],
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/01/CP151_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 48.1,
      zoom: 1.04,
      pan: 53,
    },
    expansion: 'CP151',
  },
  {
    index: 'angel',
    name: 'Angel',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Hellfire Club', 'Uncanny X-Men', 'X-Factor'],
    attacks: [
      {
        name: 'Flyby',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          'After all attacks generated by this attack are resolved, Place this character within Range 1 of the last character targeted by this attack.',
        ],
      },
      {
        name: 'Avenging Angel',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Short.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Air Lift',
        type: 'Reactive',
        cost: 2,
        text: 'During its Activation, when this character begins a move action within Range 2 of another allied character of Size 2 or less, it may use this superpower. After this move action is resolved, Place that allied character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Hostile Takeover',
        type: 'Reactive',
        cost: 2,
        text: 'During its Activation, when this character begins a move action within Range 2 of an enemy character, this character may use this superpower. After this move action is resolved, Push the enemy character Toward this character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Healing Factor [1], Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP152_Gallery_1.webp',
    imageFocus: {
      x: 50,
      y: 49.5,
      zoom: 1.01,
      pan: 49,
    },
    expansion: 'CP152',
  },
  {
    index: 'archangel',
    name: 'Archangel',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Hellfire Club', 'Servants of the Apocalypse', 'X-Force'],
    attacks: [
      {
        name: 'Razor Wing Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Toxic Flechettes: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed or Poison.',
          '[Crit] Overwing: After this attack is resolved, Place this character within Range 1 of the defender.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Toxic Flechettes',
            text: 'Toxic Flechettes: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed or Poison.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Overwing',
            text: 'Overwing: After this attack is resolved, Place this character within Range 1 of the defender.',
          },
        ],
      },
      {
        name: 'Avatar of Death',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] Neurotoxin: After this attack is resolved, the defender gains the Stagger special condition. If the defender has the Bleed and Poison special conditions, and it does not have an Activated token, it gains an Activated token instead of gaining the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Neurotoxin',
            text: 'Neurotoxin: After this attack is resolved, the defender gains the Stagger special condition. If the defender has the Bleed and Poison special conditions, and it does not have an Activated token, it gains an Activated token instead of gaining the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Wing Shield',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack or is making a dodge roll, it may use this superpower. Add 2 dice to this character's defense or dodge roll.",
      },
      {
        name: 'Chosen of Apocalypse',
        type: 'Passive',
        text: 'When this character makes an attack, it may change 1 die result to a [Hit] for each [Wildcard] in the attack roll.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP152_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 58.3,
      zoom: 1.2,
      pan: 46,
    },
    expansion: 'CP152',
  },
  {
    index: 'sunspot',
    name: 'Sunspot',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Hellfire Club', 'New Mutants', 'X-Force'],
    attacks: [
      {
        name: 'Uv Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Hit] Heating Up: After this attack is resolved, this character gains 1 Flare token.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Heating Up',
            text: 'Heating Up: After this attack is resolved, this character gains 1 Flare token.',
          },
        ],
      },
      {
        name: 'Dark Solar Blast',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          '[Wildcard] [Hit] Thermokinetic Concussion: After this attack is resolved, other characters within Range 2 of the defender suffer 1 damage. Characters dealt damage by this special rule do not gain power for this damage. This character cannot damage itself with this special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Thermokinetic Concussion',
            text: 'Thermokinetic Concussion: After this attack is resolved, other characters within Range 2 of the defender suffer 1 damage. Characters dealt damage by this special rule do not gain power for this damage. This character cannot damage itself with this special rule.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'High Energy Conversion',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature or enemy character, both within Range 2 and of Size equal to or less than the number of Flare tokens this character has, and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Sunburn',
        type: 'Active',
        cost: 2,
        text: 'Action: This character Advances its Speed. If it has 3 Flare tokens, it Advances Long instead and gains the Flight Passive superpower during this Advance. After Advancing, it makes an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Thermokinesis',
        type: 'Reactive',
        cost: 0,
        text: 'Before rolling attack dice, this character may use this superpower. Spend 1 or more Flare tokens. Add 1 die to the attack roll for each Flare token spent. If at least 1 Flare token was spent, after the attack is resolved, the defender gains the Incinerate special condition.',
      },
      {
        name: 'Flare State',
        type: 'Passive',
        text: "After this character ends a movement, it gains 1 Flare token. This character can have a maximum of 3 Flare tokens at any time. Additionally, when this character would become Dazed or KO'd, this character may choose to spend all its Flare tokens. If it does, this character deals 1 damage to all enemy characters within Range X of it, where X is the number of Flare tokens spent. Then this character is Dazed or KO'd.",
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP153_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1.15,
      pan: 41,
    },
    expansion: 'CP153',
  },
  {
    index: 'warlock',
    name: 'Warlock',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['New Mutants', 'X-Force'],
    attacks: [
      {
        name: 'T-O Talons',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard]Infection: After this attack is resolved, the defender gains the Bleed and Poison special conditions.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Infection',
            text: 'Infection: After this attack is resolved, the defender gains the Bleed and Poison special conditions.',
          },
        ],
      },
      {
        name: 'Buster Cannon',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Self Must Protect Selffriend',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          "When creating the dice pool for this attack, this character may choose an interactive terrain feature of Size 3 or less within Range 3 and destroy it. If it does, it may reroll a number of its attack dice up to the destroyed terrain feature's Size.",
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Techno-Organic Absorption',
        type: 'Active',
        cost: 2,
        text: "Choose an interactive terrain feature within Range 3 of Size 3 or less and destroy it. Then this character removes damage from itself up to the destroyed terrain feature's Size.",
      },
      {
        name: 'Transmode Virus Infection',
        type: 'Active',
        cost: 2,
        text: 'This character and enemy characters within Range 2 of this character that have the Poison special condition suffer 2 damage in the order of your choosing. This superpower can be used only once per Turn.',
      },
      {
        name: 'Unstable Outline',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack, if the attacker is not within Range 3 of this character, this character may add 1 die to its defense roll.',
      },
      {
        name: 'Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP153_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 49.8,
      zoom: 1.32,
      pan: 45,
    },
    expansion: 'CP153',
  },
  {
    index: 'kang-the-conqueror',
    name: 'Kang the Conqueror',
    alias: '',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 6,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Cabal'],
    attacks: [
      {
        name: '30th Century Arsenal',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If the defender is within Range 2, this character may reroll 1 die in the attack roll.',
          '[Wildcard] Future Tech: After this attack is resolved, the defender gains 1 of the following special conditions: Incinerate, Bleed, Hex, or Slow.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Future Tech',
            text: 'Future Tech: After this attack is resolved, the defender gains 1 of the following special conditions: Incinerate, Bleed, Hex, or Slow.',
          },
        ],
      },
      {
        name: 'Neuroshock Field',
        range: 'A2',
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          'After each attack is resolved, if damage was dealt, the defender gains the Shock and Stun special conditions.',
        ],
      },
      {
        name: 'The Once and Future Kang',
        range: 3,
        damage: 9,
        cost: 6,
        type: 'Energy',
        desc: [
          'This character may reroll any number of attack dice for this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'The Kang Dynasty (Affiliation: Cabal)',
        type: 'Leadership',
        text: 'Once per Turn, each allied character may reroll 1 die in its attack roll. Additionally, allied characters can modify and reroll [Failure] results while they are holding or Contesting an objective token.',
      },
      {
        name: 'Anti-Gravity Device',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 3 or less within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Temporal Rewind',
        type: 'Reactive',
        cost: 4,
        text: 'When this character is attacking or defending, at the end of the Modify Dice step or after the Temporal Rewind Reactive superpower has been resolved, this character may use this superpower. The attacking and defending characters reroll all their attack and defense dice.',
      },
      {
        name: 'Neurokinetic Chronal Armor',
        type: 'Passive',
        text: "At the start of this character's Activation, it may Place itself within Range 1 of its current position, remove up to 1 damage from itself, or remove up to 1 special condition from itself. Additionally, the first time each Turn that this character rerolls dice, after the effect is resolved, it gains 1 power.",
      },
      {
        name: 'Flight, Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/02/1400x1400-_WEB-ONLY_CP154-web@1400.png.webp',
    imageFocus: {
      x: 36.8,
      y: 20.7,
      zoom: 2.42,
    },
    expansion: 'CP154',
  },
  {
    index: 'iron-lad',
    name: 'Iron Lad',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Unaffiliated'],
    attacks: [
      {
        name: 'Concussion Blasts',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Discombobulate: After this attack is resolved, for each [Wildcard] result in the attack roll, the defender gains 1 of the following special conditions: Slow or Stun.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Discombobulate',
            text: 'Discombobulate: After this attack is resolved, for each [Wildcard] result in the attack roll, the defender gains 1 of the following special conditions: Slow or Stun.',
          },
        ],
      },
      {
        name: 'Energy Blast',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: After this attack is resolved, if the defender is Size 3 or less, Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 3 or less, Push it Away Short.',
          },
        ],
      },
      {
        name: 'The Once and Future Iron Lad',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          'This character may reroll any number of attack dice for this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Neurokinetic Armor',
        type: 'Active',
        cost: 1,
        text: 'This character removes 1 damage or special condition from itself. This superpower can be used only once per Turn.',
      },
      {
        name: 'Strength Actuators',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 2 or less within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Temporal Divergence',
        type: 'Reactive',
        cost: 2,
        text: "When this character is defending, during the Modify Opponent's Dice step of the attack, it may use this superpower. This character may reroll up to 2 of the attacker's dice. This superpower can be used only once per Turn.",
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/02/1400x1400-_WEB-ONLY_CP154-web@1400.png.webp',
    imageFocus: {
      x: 72.3,
      y: 27.2,
      zoom: 2.39,
    },
    expansion: 'CP154',
  },
  {
    index: 'iron-monger',
    name: 'Iron Monger',
    alias: '',
    statistics: {
      health: 6,
      speed: 'S',
      height: 4,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Integrated Armaments',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
        ],
      },
      {
        name: 'Aggressive Acquisition',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Away Medium.',
          '[Crit] [Hit] Hostile Takeover: After this attack is resolved, move 1 Asset or Civilian token the defender is holding to this character. This character is now holding that token. This character cannot hold more tokens than the Crisis specifies.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Away Medium.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Hostile Takeover',
            text: 'Hostile Takeover: After this attack is resolved, move 1 Asset or Civilian token the defender is holding to this character. This character is now holding that token. This character cannot hold more tokens than the Crisis specifies.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Jump Jets',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 1 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Onboard Tactical Computer',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is attacking or defending, during the Modify Dice step, this character may use this superpower. This character may reroll 2 of its attack or defense dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Reinforced Armor Plating',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount of damage suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/02/1400x1400-_WEB-ONLY_CP154-web@1400.png.webp',
    imageFocus: {
      x: 35.2,
      y: 68.8,
      zoom: 1.6,
    },
    expansion: 'CP154',
  },
  {
    index: 'rescue',
    name: 'Rescue',
    alias: '',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['A-Force', 'Avengers', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Triage',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'If this attack would deal more than 1 damage, it deals 1 damage instead.',
          '[Hit] Medic: After this attack is resolved, choose up to 1 other allied character within Range 3. Remove 1 special condition from the chosen character or remove 1 damage for each [Hit] in the attack roll from the chosen character.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Medic',
            text: 'Medic: After this attack is resolved, choose up to 1 other allied character within Range 3. Remove 1 special condition from the chosen character or remove 1 damage for each [Hit] in the attack roll from the chosen character.',
          },
        ],
      },
      {
        name: 'Sonic Barrage',
        range: 'B4',
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          '[Wildcard] Stun: After each attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After each attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Life Support Systems',
        type: 'Active',
        cost: 1,
        text: 'This character immediately makes a Shake action.',
      },
      {
        name: 'Medevac',
        type: 'Active',
        cost: 3,
        text: 'Action: This character immediately Advances Long. Then this character may choose another allied character within Range 2 that has an Activated token. If it does, Place the chosen character within Range 1 of this character. Then this character may remove up to 2 damage or 1 special condition from the chosen character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Sonic Force Fields',
        type: 'Reactive',
        cost: 2,
        text: 'When this character or another allied character within Range 3 is targeted by a Physical or Energy attack or would make a dodge roll, this character may use this superpower. This character adds 2 dice to the defense or dodge roll.',
      },
      {
        name: 'Rescue Armor',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount of damage suffered by 1, to a minimum of 1. Additionally, when this character removes 1 or more damage or special conditions from another allied character, after the effect is resolved, this character gains 1 power.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/02/1400x1400-_WEB-ONLY_CP154-web@1400.png.webp',
    imageFocus: {
      x: 76,
      y: 78.4,
      zoom: 2.31,
    },
    expansion: 'CP154',
  },
  {
    index: 'gwenom',
    name: 'Gwenom',
    alias: '',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Symbiote Spider Technique',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If this character has already attacked the defender during its Activation this Turn, this character may reroll any number of its attack dice for this attack.',
          'After this attack is resolved, if this character has Advanced or been Placed during its Activation this Turn, it may Advance Long.',
        ],
      },
      {
        name: 'Maximum Gwenom',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character removes 1 damage from itself for each damage dealt.',
          '[Wildcard] [Hit] Rampage: After this attack is resolved, deal 1 damage to each other enemy character within Range 3 of this character.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rampage',
            text: 'Rampage: After this attack is resolved, deal 1 damage to each other enemy character within Range 3 of this character.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Dark Rage',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 3 or less and within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Pick on Someone Your Own Size',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting another allied character is resolved, this character may use this superpower. If the attacker is within Range 3, this character may make an attack against it. This superpower can be used only once per Turn.',
      },
      {
        name: 'Spider-Sense',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP155_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 52.2,
      zoom: 1.66,
      pan: 51,
    },
    expansion: 'CP155',
  },
  {
    index: 'scarlet-spider',
    name: 'Scarlet Spider',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Scarlet Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Hit] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
      {
        name: 'Impact Webbing',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: Before damage is dealt, if the defender is Size 2 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Whatever a Spider Can',
        range: 2,
        damage: 8,
        cost: 5,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] Catch!: After this attack is resolved, this character may choose an interactive terrain feature of Size 2 or less within Range 3 and destroy it. The defender suffers a collision as if the terrain feature were Thrown into it.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Catch!',
            text: 'Catch!: After this attack is resolved, this character may choose an interactive terrain feature of Size 2 or less within Range 3 and destroy it. The defender suffers a collision as if the terrain feature were Thrown into it.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Web Whip',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3 and in LOS, and Push it Toward this character Short. Then Place this character within Range 1 of the enemy character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Proportionate Strength of a Spider',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character of Size 3 or less within Range 3 and Throw it Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Spider-Sense',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP155_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 46.4,
      zoom: 1.81,
      pan: 44,
    },
    expansion: 'CP155',
  },
  {
    index: 'vulture',
    name: 'Vulture',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Raptor Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After the attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After the attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Skyline Hunter',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 3 or less, this character may Throw it Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Abduct',
        type: 'Reactive',
        cost: 2,
        text: 'During its Activation, when this character begins a move action within Range 2 of an enemy character, it may use this superpower. After this move action is resolved, Place the enemy character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Scientific Hubris',
        type: 'Passive',
        text: 'Whenever this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Crit].',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP156_Gallery_5.webp',
    imageFocus: {
      x: 50,
      y: 50.6,
      zoom: 1.1,
      pan: 49,
    },
    expansion: 'CP156',
  },
  {
    index: 'shocker',
    name: 'Shocker',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Vibro-Shock Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Stun: After the attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After the attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Shake‘em Down',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Vibrational Shield',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
      },
      {
        name: 'If the Ground Is Rocking. . .',
        type: 'Passive',
        text: 'When an enemy character within Range 2 of this character makes an attack, it rolls 1 fewer die on its attack roll.',
      },
      {
        name: 'Immunity [Stun]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP156_Gallery_4.webp',
    imageFocus: {
      x: 50,
      y: 54.9,
      zoom: 1.31,
      pan: 54,
    },
    expansion: 'CP156',
  },
  {
    index: 'electro',
    name: 'Electro',
    alias: '',
    statistics: {
      health: 7,
      speed: 'S',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Electric Discharge',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Overload the Grid',
        range: 3,
        damage: 6,
        cost: 4,
        type: 'Energy',
        desc: [
          "When creating the dice pool for this attack, this character may destroy a terrain feature of Size 3 or less within Range 3 of this character. If it does, add dice to the attack roll equal to the destroyed terrain feature's Size.",
        ],
      },
    ],
    superpowers: [
      {
        name: 'Ride the Wires',
        type: 'Active',
        cost: 2,
        text: 'Choose a terrain feature of Size 2 or greater within Range 3 of this character. This character drops all objective tokens it is holding, then is Placed within Range 2 of the chosen terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'Live Wire',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character ends a movement within Range 3 of this character, this character may use this superpower. Roll 4 dice. The enemy character suffers 1 damage for each [Crit] and [Hit] rolled.',
      },
      {
        name: 'Electrostatic',
        type: 'Reactive',
        cost: 1,
        text: 'After an attack targeting this character is resolved, it may use this superpower. If the attacking character is within Range 3, it suffers 1 damage and gains the Shock special condition.',
      },
      {
        name: 'Flight, Immunity [Shock]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP156_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 52.9,
      zoom: 1.25,
      pan: 49,
    },
    expansion: 'CP156',
  },
  {
    index: 'sandman',
    name: 'Sandman',
    alias: '',
    statistics: {
      health: 7,
      speed: 'S',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Silicate Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 2 or less, this character may Throw it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 2 or less, this character may Throw it Short.',
          },
        ],
      },
      {
        name: 'Sand Blast',
        range: 'B3',
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'Underfoot: After each attack is resolved, if it dealt damage, this character Pushes the defender Short.',
        ],
      },
      {
        name: "Punchin' Your Ticket",
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'Add 2 dice to this attack for each allied Sand Construct within Range 2 of the defender.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Reabsorb',
        type: 'Active',
        cost: 3,
        text: "Choose an allied Sand Construct within Range 3 of this character. Place this character within Range 1 of the chosen Sand Construct. Then the chosen Sand Construct is KO'd, and this character removes 1 damage from itself.",
      },
      {
        name: 'Create Sand Construct',
        type: 'Passive',
        text: "You may have 2 Sand Constructs in your Squad instead of the normal 1. You must Activate all allied Sand Constructs before this character's Activation. At the start of this character's Activation, if there are fewer than 2 Sand Constructs in play, this character may suffer 2 damage. If it does, Place 1 Sand Construct into play within Range 2 of this character. It gains an Activated token and is part of your Squad.",
      },
      {
        name: 'Sand Manipulation',
        type: 'Passive',
        text: 'This character gains 1 power whenever an allied Sand Construct deals damage or suffers damage from an enemy effect.',
      },
      {
        name: 'Healing Factor [1], Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP156_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 48.8,
      zoom: 1.15,
      pan: 31,
    },
    expansion: 'CP156',
  },
  {
    index: 'sand-construct',
    name: 'Sand Construct',
    alias: '',
    statistics: {
      health: 2,
      speed: 'S',
      height: 3,
      points: null,
    },
    defence: {
      physical: 1,
      energy: 1,
      mystic: 1,
    },

    affiliation: [],
    attacks: [
      {
        name: 'Sand Slap',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'Underfoot: After this attack is resolved, if it dealt damage, this character Pushes the target character Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Crumbling Form',
        type: 'Passive',
        text: 'This character cannot pick up, hold, contest, or Interact with objective tokens.',
      },
      {
        name: 'Difficult Terrain',
        type: 'Passive',
        text: 'When this character suffers damage from a Physical attack, reduce the amount of damage suffered by 1, to a minimum of 1. Additionally, this character cannot be Thrown and does not suffer damage from collisions.',
      },
      {
        name: 'Dust to Dust',
        type: 'Passive',
        text: "At the end of an allied Sandman's Activation, if this character is not within Range 3 of it, this character is KO'd. Additionally, when an allied Sandman is Dazed, this character is KO'd.",
      },
      {
        name: 'Grunts [Sandman]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/03/CP156-Product-Image.webp',
    imageFocus: {
      x: 18.7,
      y: 26.6,
      zoom: 2.21,
    },
    expansion: 'CP156',
  },
  {
    index: 'black-panther-chosen-of-bast',
    name: 'Black Panther, Chosen of Bast',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Defenders', 'Midnight Sons', 'Mighty Avengers', 'Wakanda'],
    attacks: [
      {
        name: 'Panther Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Spirit Predator',
        range: 2,
        damage: 7,
        cost: 4,
        type: 'Mystic',
        desc: [
          '[Wildcard] [Hit] Finisher: After this attack is resolved, this character may make a Panther Strike attack. This character may reroll any number of its attack dice during that attack.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Finisher',
            text: 'Finisher: After this attack is resolved, this character may make a Panther Strike attack. This character may reroll any number of its attack dice during that attack.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Pounce',
        type: 'Active',
        cost: 2,
        text: 'Throw this character Short. It does not suffer damage if it collides with another character or terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'Insight of the Ancients',
        type: 'Reactive',
        cost: 1,
        text: 'When this character rolls dice while Interacting with an objective token, after the dice are rolled, it may use this superpower. This character may reroll any number of its dice, including [Failure] results.',
      },
      {
        name: 'Superior Agility',
        type: 'Passive',
        text: 'Enemy characters cannot modify attack dice when targeting this character with attacks.',
      },
      {
        name: 'Stealth, Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP158_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 58,
      zoom: 1.3,
      pan: 52,
    },
    expansion: 'CP158',
  },
  {
    index: 'namor-the-sub-mariner',
    name: 'Namor the Sub-Mariner',
    alias: '',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Defenders', 'S.H.I.E.L.D.'],
    attacks: [
      {
        name: 'Trident',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'Before damage is dealt, this character may Advance Toward the defender Short.',
        ],
      },
      {
        name: 'Armies of the Deep',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          ' Each time this attack is chosen, this character may use 1 of the following effects:',
          'Swarm of Crabs: Before damage is dealt, the defender drops all Asset tokens it is holding.',
          "Octopus' Grasp: Before damage is dealt, other enemy characters within Range 2 of the defender suffer 1 damage and are Pushed Away from the defender Short.",
          'Wave of Turtles: After this attack is resolved, this character may immediately Interact with any number of objective tokens without spending power. If it does, after all effects are resolved, this character may Advance Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Imperius Rex!',
        type: 'Active',
        cost: 3,
        text: 'Action: This character immediately makes a move action followed by a Trident attack. If this attack deals at least 1 damage, the defender gains the Stagger special condition. This superpower can be used only once per Turn.',
      },
      {
        name: 'Atlantean Might',
        type: 'Passive',
        text: "During the Power Phase, this character gains 1 additional power. damage caused by this character's attacks and effects cannot be reduced or prevented by superpowers or Team Tactic Cards.",
      },
      {
        name: 'Charismatic Leader',
        type: 'Passive',
        text: 'This character and allied characters within Range 2 of it may reroll 1 die in their attack and defense rolls.',
      },
      {
        name: 'Flight, Gem Bearer [Time]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/05/CP158_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 54.8,
      zoom: 1.17,
      pan: 52,
    },
    expansion: 'CP158',
  },
  {
    index: 'sentinel-prime-mk-iv',
    name: 'Sentinel Prime MK IV',
    alias: '',
    statistics: {
      health: 9,
      speed: 'S',
      height: 5,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Sentinels'],
    attacks: [
      {
        name: 'Plasma Blast Mk2',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'During the Pay power Cost step of this attack, this character may spend up to 2 additional power. Add 1 die to the attack for each power spent this way.',
        ],
      },
      {
        name: 'Suppression Protocols Mk2',
        range: 4,
        damage: 8,
        cost: 3,
        type: 'Physical',
        desc: [
          '[Wildcard] Suppression: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Incinerate, Shock, or Slow.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppression',
            text: 'Suppression: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Incinerate, Shock, or Slow.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Mutant Hunters (Affiliation: Sentinels)',
        type: 'Leadership',
        text: "When an enemy character is Dazed or KO'd, after the effect is resolved, choose a number of allied characters up to that enemy character's Threat. Each chosen character gains 1 power. A character cannot gain more than 1 power as a result of this Leadership ability each Turn.",
      },
      {
        name: 'Restraint Cables',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 4 and in LOS. Push the chosen character Toward this character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Pattern Analysis',
        type: 'Reactive',
        cost: 'X',
        text: 'While this character or another allied character within Range 4 is attacking or defending, during the Modify Dice step, this character may spend up to 3 power to use this superpower. For each power spent, that allied character may reroll 1 die in their roll. A character can reroll dice with this superpower only once per Turn.',
      },
      {
        name: 'Power Matrix',
        type: 'Passive',
        text: "At the end of this character's Activation, it gains 2 power.",
      },
      {
        name: 'Sentinel Programming',
        type: 'Passive',
        text: 'This character cannot be Advanced or Pushed by Mystic attacks or enemy superpowers. When defending against Mystic attacks, this character counts [Wildcard] results in the defense roll as 2 successes.',
      },
      {
        name: 'Flight, Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
      superpowers: [
        {
          name: 'Mutant Hunters (Affiliation: Sentinels)',
          type: 'Leadership',
          text: "When an enemy character is Dazed or KO'd, after the effect is resolved, choose a number of allied characters up to that enemy character's Threat. Each chosen character gains 1 power. A character cannot gain more than 1 power as a result of this Leadership ability each Turn.",
        },
        {
          name: 'Restraint Cables',
          type: 'Active',
          cost: 2,
          text: 'Choose an enemy character within Range 4 and in LOS. Push the chosen character Toward this character Short. This superpower can be used only once per Turn.',
        },
        {
          name: 'Pattern Analysis',
          type: 'Reactive',
          cost: 'X',
          text: 'While this character or another allied character within Range 4 is attacking or defending, during the Modify Dice step, this character may spend up to 3 power to use this superpower. For each power spent, that allied character may reroll 1 die in their roll. A character can reroll dice with this superpower only once per Turn.',
        },
        {
          name: 'Overloading Power Core',
          type: 'Passive',
          text: 'During the Power Phase, roll 5 dice. For each [Crit] and [Hit] rolled, this character gains 1 power. If at least 1 [Failure] was rolled, this character suffers 1 damage.',
        },
        {
          name: 'Sentinel Programming',
          type: 'Passive',
          text: 'This character cannot be Advanced or Pushed by Mystic attacks or enemy superpowers. When defending against Mystic attacks, this character counts [Wildcard] results in the defense roll as 2 successes.',
        },
        {
          name: 'Flight, Immunity [Bleed, Poison]',
          type: 'Passive',
        },
      ],
    },
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/SentinelPrime_FB-3.webp',
    imageFocus: {
      x: 50,
      y: 48.1,
      zoom: 1.07,
      pan: 48,
    },
    expansion: 'CP160',
  },
  {
    index: 'abomination',
    name: 'Abomination',
    alias: 'Emil Blonsky',
    statistics: {
      health: 7,
      speed: 'M',
      height: 4,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Hydra', 'Intelligencia'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 7,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Poison: After this attack is resolved, the defender gains the Poison special condition.',
          '[Wildcard] [Hit] Push: After this attack is resolved, Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Poison',
            text: 'Poison: After this attack is resolved, the defender gains the Poison special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, Push the defender Away Short.',
          },
        ],
      },
      {
        name: 'Hurl Debris',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
        ],
      },
      {
        name: 'Gamma Bomb',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if it dealt damage, the defender gains the Poison special condition.',
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, Throw it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, Throw it Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "I'm the Strongest There Is!",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less and within Range 2 and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: 'Radiation Zone',
        type: 'Active',
        cost: 3,
        text: 'Each enemy character within Range 2 that has the Poison special condition suffers 2 damage. Then each enemy character within Range 2 gains the Poison special condition. Each character that gained the Poison special condition in this way loses 1 power. This superpower can be used only once per Turn.',
      },
      {
        name: 'Gamma Mutated Hide',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount suffered by 1, to a minimum of 1. After the effect is resolved, if this character suffered damage, it gains 1 power.',
      },
      {
        name: 'Irradiated Strength',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/08/CP162-Product-Image.webp',
    imageFocus: {
      x: 70.4,
      y: 36.3,
      zoom: 1.47,
    },
    expansion: 'CP162',
  },
  {
    index: 'wrecking-crew',
    name: 'Wrecking Crew',
    alias: 'Wrecker, Thunderball, Bulldozer & Piledriver',
    statistics: {
      health: 7,
      speed: 'S',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Indestructi-Ball',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Thunderous Impact: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Thunderous Impact',
            text: 'Thunderous Impact: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Piledriver',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if damage was dealt and the defender is Size 3 or less, this character may Push it Away Short.',
          '[Wildcard] Suplex: After this attack is resolved, if the defender has the Stun special condition, it gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suplex',
            text: 'Suplex: After this attack is resolved, if the defender has the Stun special condition, it gains the Stagger special condition.',
          },
        ],
      },
      {
        name: 'Wrecking Bar Fling',
        range: 'B4',
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After the Range Tool is placed for this attack, destroy all Size 2 or smaller interactive terrain features it overlaps. Add 1 die to each attack roll made as part of this attack for each terrain feature destroyed in this way.',
          'After each attack is resolved, this character gains 1 power.',
          'After each attack is resolved, if damage was dealt and the defender has the Stagger special condition, Throw it Away Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Bulldoze',
        type: 'Active',
        cost: 3,
        text: 'Push this character Medium. It does not stop its movement if it contacts a Size 2 or smaller interactive terrain feature. Instead, the contacted terrain feature is destroyed. Then this character continues being Pushed. If this character contacts 1 or more enemy characters, choose 1 of those characters. The chosen character suffers 1 damage. Then this character stops as normal. This superpower can be used only once per Turn.',
      },
      {
        name: "Let's Take'em Down Boys!",
        type: 'Reactive',
        cost: 3,
        text: 'After an attack made by this character during its Activation is resolved, it may use this superpower. This character makes an attack action and must choose an attack it has not used yet this Activation. This superpower can be used only once per Turn.',
      },
      {
        name: 'Enchanted by Karnilla',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/08/CP162_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 52.2,
      zoom: 1.16,
      pan: 52,
    },
    expansion: 'CP162',
  },
  {
    index: 'king-black-bolt',
    name: 'King Black Bolt',
    alias: 'Blackagar Boltagon',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Inhumans'],
    attacks: [
      {
        name: 'Sonic Blast',
        range: 'B4',
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard]Push: After each attack is resolved, if the defender is Size 3 or less, this character may Push it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After each attack is resolved, if the defender is Size 3 or less, this character may Push it Away Short.',
          },
        ],
      },
      {
        name: 'Wrath of the Midnight King',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] Throw: Before damage is dealt, this character may Throw the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, this character may Throw the defender Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Increase the Volume',
        type: 'Active',
        cost: 3,
        text: 'During the next attack action made by this character this Turn, add 2 dice to the attack rolls.',
      },
      {
        name: 'Hit and Run',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes an attack action immediately followed by a move action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Telepathic Command',
        type: 'Active',
        cost: 2,
        text: 'Choose another allied character within Range 4. The chosen character Advances Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack and defense rolls.',
      },
      {
        name: 'Anti-Graviton Control',
        type: 'Passive',
        text: 'When this character would suffer damage, reduce the amount of damage suffered by 1, to a minimum of 1. Additionally, during the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Inhuman King',
        type: 'Passive',
        text: 'At the start of the Activation Phase, you may choose 1 allied character that has the Inhuman Passive superpower. The chosen character removes 1 special condition.',
      },
      {
        name: 'Flight, Immunity [Poison], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP166-Product-Image.webp',
    imageFocus: {
      x: 27.8,
      y: 65.9,
      zoom: 1.76,
    },
    expansion: 'CP166',
  },
  {
    index: 'maximus-the-mad',
    name: 'Maximus the Mad',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 5,
    },

    affiliation: ['Inhumans'],
    attacks: [
      {
        name: 'Brain Freeze',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Suppressive: After this attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppressive',
            text: 'Suppressive: After this attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
          },
        ],
      },
      {
        name: 'Neuro-Annihilation',
        range: 3,
        damage: 9,
        cost: 5,
        type: 'Mystic',
        desc: [
          'The defender cannot add additional dice to its defense roll or modify its defense dice.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Call Me Maximus the Magnificent! (Affiliation: Inhumans)',
        type: 'Leadership',
        text: 'The first time each Turn an allied character attacks or defends, during the Modify Dice step, it must use this Leadership ability. Reroll 1 of its attack or defense dice. If the rerolled result is a [Failure], after the attack is resolved, your opponent Places the allied character within Range 1 of its current position and this character gains 1 power.',
      },
      {
        name: "Did You Forget Why You're Here?",
        type: 'Active',
        cost: 2,
        text: 'Choose a character within Range 3 that has an Activated token. Advance the chosen character Short. This superpower can be used only once per Turn.',
      },
      {
        name: "It's Madness, My Favorite Kind",
        type: 'Reactive',
        cost: 2,
        text: "When an enemy character within Range 3 of this character makes an attack, during the Modify Dice step, this character may use this superpower. This character rerolls 2 of the attacker's dice.",
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack or defense rolls.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP166-Product-Image.webp',
    imageFocus: {
      x: 45,
      y: 25.4,
      zoom: 2.52,
    },
    expansion: 'CP166',
  },
  {
    index: 'gorgon',
    name: 'Gorgon',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Inhumans'],
    attacks: [
      {
        name: 'Mace Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Hoof Quake',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          '[Wildcard] Shock: After each attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After each attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'God Crusher',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Away Short.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes a move action immediately followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: "You're Going to Have to Deal with Me First",
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character within Range 2 of this character targets another allied character with an attack, this character may use this superpower. This character becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack or defense rolls.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP166-Product-Image.webp',
    imageFocus: {
      x: 73.6,
      y: 25.2,
      zoom: 2.47,
    },
    expansion: 'CP166',
  },
  {
    index: 'karnak',
    name: 'Karnak',
    alias: '',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Inhumans'],
    attacks: [
      {
        name: 'Shattering Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: After this attack is resolved, Push the defender Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, Push the defender Away Short.',
          },
        ],
      },
      {
        name: 'Let me Show You Your Flaw',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'When calculating successes for this attack, this character adds the number of [Failure] in both the attack and defense rolls to its total successes.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Meditate',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 2 power. This superpower can be used only once per Turn.',
      },
      {
        name: 'Pinpoint Weakness',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved or this character resolves an attack, it may use this superpower. Place a Weakness token on or move an existing Weakness token to the attacking or defending enemy character. This character may only have 1 Weakness token in play at a time.',
      },
      {
        name: 'Teachings of the Three Worlds',
        type: 'Reactive',
        cost: 4,
        text: 'After another allied character within Range 3 makes an attack or defense roll, during the Calculate Success step, this character may use this superpower. The allied character may add up to 2 of their [Failure] results to its total successes.',
      },
      {
        name: 'Analyzing Strike',
        type: 'Passive',
        text: 'When this character attacks or defends against an attack from an enemy character with a Weakness token, this character rolls 3 additional dice. Before damage is dealt, the Weakness token is removed.',
      },
      {
        name: 'Inhuman',
        type: 'Passive',
        text: 'This character may reroll 1 die in its attack or defense rolls.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack targeting it from within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/01/CP166-Product-Image.webp',
    imageFocus: {
      x: 72.1,
      y: 71,
      zoom: 2.27,
    },
    expansion: 'CP166',
  },
  {
    index: 'echo',
    name: 'Echo',
    alias: '',
    statistics: {
      health: 5,
      speed: 'L',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Defenders'],
    attacks: [
      {
        name: 'Studied Strike',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'If this character has already attacked the defender this Turn, add 3 dice to this attack roll.',
        ],
      },
      {
        name: 'Bullseye',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'The defender cannot modify its defense dice during this attack.',
        ],
      },
      {
        name: 'I Know Your Moves Better Than You',
        range: 2,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'The defender does not add [Crit] results in its defense roll to its total successes and cannot add additional dice to its defense roll from [Crit] results.',
          'After this attack is resolved, this character may Advance Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Death Dancer',
        type: 'Passive',
        text: 'While attacking, during the Modify Dice step, this character may change 1 of its attack dice to a [Hit] for each [Crit] in the opposing defense roll. While defending, during the Modify Dice step, this character may change 1 of its defense dice to a [Block] for each [Crit] in the opposing attack roll.',
      },
      {
        name: 'On the Prowl',
        type: 'Passive',
        text: 'While this character is within Range 1 of a terrain feature of Size 2 or more, this character gains the Stealth Passive superpower.',
      },
      {
        name: 'Wallcrawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP168-web@1400.webp',
    imageFocus: {
      x: 70.1,
      y: 66.9,
      zoom: 1.81,
    },
    expansion: 'CP168',
  },
  {
    index: 'tigra',
    name: 'Tigra',
    alias: '',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Avengers', 'Defenders'],
    attacks: [
      {
        name: 'Feline Slash',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] [Hit] Hex: After this attack is resolved, the defender gains the Hex special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Hex',
            text: 'Hex: After this attack is resolved, the defender gains the Hex special condition.',
          },
        ],
      },
      {
        name: 'Sorry, No Autographs',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, Place this character within Range 3 of itself.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Ambush Predator',
        type: 'Active',
        cost: 3,
        text: 'Throw this character Medium. It does not suffer damage when colliding with another character or terrain feature. If this character began the Throw overlapping a terrain feature with a Size larger than itself, ends the Throw no longer overlapping it, and collides with a character, that character suffers 4 collision damage instead of 3. This superpower can be used only once per Turn.',
      },
      {
        name: 'Mess with the Cat and You Get the Claws',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, if the attacker is within Range 3, this character may use this superpower. Roll 4 dice. The attacker suffers 1 damage for each [Crit] and [Wildcard] in the result.',
      },
      {
        name: 'Empathetic Aura',
        type: 'Passive',
        text: 'Other allied characters within Range 2 may reroll 1 die in their defense rolls.',
      },
      {
        name: 'On the Prowl',
        type: 'Passive',
        text: 'While this character is within Range 1 of a terrain feature of Size 2 or more, this character gains the Stealth Passive superpower.',
      },
      {
        name: 'Superior Agility',
        type: 'Passive',
        text: 'Enemy characters cannot reroll or modify attack dice when targeting this character with attacks.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP168-web@1400.webp',
    imageFocus: {
      x: 23.6,
      y: 65.5,
      zoom: 1.76,
    },
    expansion: 'CP168',
  },
  {
    index: 'ronin',
    name: 'Ronin',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Defenders'],
    attacks: [
      {
        name: 'Shadow Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: "The Hawk's Blades",
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'The Cutting Wind',
        range: 'B3',
        damage: 6,
        cost: 4,
        type: 'Physical',
        desc: [
          'After all attacks generated by this attack are resolved, Place this character within Range 1 of the last character targeted by this attack.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Grappling Hook',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Specter of Death',
        type: 'Reactive',
        cost: 2,
        text: 'When this character targets a character with an attack, this character may use this superpower. During the Modify Dice step, this character may change 1 of its attack dice to a [Hit] for each [Crit] or [Wildcard] in its attack roll.',
      },
      {
        name: 'Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack targeting it from within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP168_Ronin_Widescreen.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1.15,
      pan: 45,
    },
    expansion: 'CP168',
  },
  {
    index: 'ultimate-spider-man',
    name: 'Ultimate Spider-Man',
    alias: 'Miles Morales',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Swinging Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Web Up: After this attack is resolved, the defender gains the Slow special condition. Then, if the defender is Size 3 or less, this character may Push it Toward this character Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Web Up',
            text: 'Web Up: After this attack is resolved, the defender gains the Slow special condition. Then, if the defender is Size 3 or less, this character may Push it Toward this character Short.',
          },
        ],
      },
      {
        name: 'Stun Web',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'After this attack is resolved, if it dealt damage, the defender gains the Stun special condition.',
        ],
      },
      {
        name: 'Mastered Venom Blast',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Energy',
        desc: [
          'Before damage is dealt, the defender gains the Shock and Stun special conditions.',
          '[Wildcard]Electric Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] results in the attack roll. The chosen characters suffer 2 damage.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Electric Arc',
            text: 'Electric Arc: After this attack is resolved, choose a number of other enemy characters within Range 3 of the defender equal to or less than the number of [Wildcard] results in the attack roll. The chosen characters suffer 2 damage.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Web Swing',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 3 of its current position. The next time it makes a Swinging Strike attack this Turn, add 2 dice to that attack roll. This superpower can be used only once per Turn.',
      },
      {
        name: 'You Did You. Now Imma Do My Thing.',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, this character may use this superpower. This character Advances Toward the attacker Short. Then, if the attacker is within Range 2, this character may make a Swinging Strike attack targeting it. This superpower can be used only once per Turn.',
      },
      {
        name: 'Ultimate Spider-Sense',
        type: 'Passive',
        text: 'This character can reroll [Failure] results in its defense and dodge rolls. This character may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Stealth, Wall Crawler',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP169-web@1400.webp',
    imageFocus: {
      x: 26.4,
      y: 73.2,
      zoom: 2.14,
    },
    expansion: 'CP169',
  },
  {
    index: 'prowler',
    name: 'Prowler',
    alias: 'Aaron Davis',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Criminal Syndicate', 'Spider-Foes'],
    attacks: [
      {
        name: 'Prowler Gauntlet Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] Suppressive: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppressive',
            text: 'Suppressive: Before damage is dealt, for each [Wildcard] in the attack roll, the defender loses 1 power.',
          },
        ],
      },
      {
        name: 'Covert Armament',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'The defender cannot modify its defense dice during this attack.',
        ],
      },
      {
        name: 'Nothing Personal, Just Business',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 3 or less, this character may Throw it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 3 or less, this character may Throw it Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: "You're Right, I Can Do Better",
        type: 'Reactive',
        cost: 2,
        text: 'When this character attacks, during the Modify Dice step, it may use this superpower. This character may reroll all of its attack dice, including [Failure] results.',
      },
      {
        name: 'Custom-Designed Burglar Gadgets',
        type: 'Passive',
        text: 'The first time this character interacts with an objective each Turn, after the effect is resolved, this character gains 1 power.',
      },
      {
        name: 'Stealth, Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP169-web@1400.webp',
    imageFocus: {
      x: 46.1,
      y: 26.9,
      zoom: 1.86,
    },
    expansion: 'CP169',
  },
  {
    index: 'spider-man-2099',
    name: 'Spider-Man 2099',
    alias: 'Miguel O\'Hara',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Spider Talons',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] Heal: After this attack is resolved, if it dealt 1 or more damage, this character may remove 1 damage from itself.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Heal',
            text: 'Heal: After this attack is resolved, if it dealt 1 or more damage, this character may remove 1 damage from itself.',
          },
        ],
      },
      {
        name: 'Organic Web Shot',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Hit] Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Pursuit',
            text: 'Pursuit: Before damage is dealt, this character may Advance Toward the defender Short.',
          },
        ],
      },
      {
        name: '2099 Sends Its Regards',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'Before damage is dealt, the defender gains the Poison and Stun special conditions.',
          'After this attack is resolved, this character may Place itself within Range 1 of the defender.',
          '[Wildcard] Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Web Whip',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3 and in LOS and Push it Toward this character Short. Then, Place this character within Range 1 of the chosen character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Acceleration Decoy',
        type: 'Reactive',
        cost: 3,
        text: 'While this character is defending, during the Modify Dice step of the attack, it may use this superpower. This character may reroll any number of its defense dice, including [Failure] results. After the attack is resolved, this character may Place itself within Range 2 of its current position.',
      },
      {
        name: 'Future Tech Genius',
        type: 'Passive',
        text: 'When this character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Crit]. When this character attacks, it ignores the Stealth Passive superpower and the defender does not benefit from Cover.',
      },
      {
        name: 'Healing Factor [1], Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP169-web@1400.webp',
    imageFocus: {
      x: 75,
      y: 71.6,
      zoom: 1.84,
    },
    expansion: 'CP169',
  },
  {
    index: 'silk',
    name: 'Silk',
    alias: '',
    statistics: {
      health: 6,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Spider Strike',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: After this attack is resolved, if the defender is Size 2 or less, this character may Push it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 2 or less, this character may Push it Short.',
          },
        ],
      },
      {
        name: 'Fingertip Spinnerets',
        range: 'B3',
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Slow: After each attack is resolved, the defender gains the Slow special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After each attack is resolved, the defender gains the Slow special condition.',
          },
        ],
      },
      {
        name: 'The Spectacular Spinning Jenny',
        range: 'A2',
        damage: 7,
        cost: 5,
        type: 'Physical',
        desc: [
          'After each attack is resolved, the defender is Pushed Toward this character Short.',
          'After all attacks generated by this attack have been resolved, Place this character within Range 3 of itself.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Caught in the Web',
        type: 'Reactive',
        cost: 2,
        text: 'When an enemy character ends a movement within Range 3 of this character, this character may use this superpower. Roll 4 dice. The enemy character suffers 1 damage for each [Crit] and [Wildcard] result rolled. Then, if this superpower dealt 1 or more damage, this character may Advance Short.',
      },
      {
        name: 'Silk Sense',
        type: 'Passive',
        text: 'When this character is defending against an attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice, including [Failure] results.',
      },
      {
        name: 'Web of the Bride',
        type: 'Passive',
        text: 'When an enemy character with the Slow special condition ends a movement within Range 3 of this character, this character gains 1 power.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP170-web@1400.webp',
    imageFocus: {
      x: 27.1,
      y: 67.4,
      zoom: 1.79,
    },
    expansion: 'CP170',
  },
  {
    index: 'spider-ham',
    name: 'Spider-Ham',
    alias: '',
    statistics: {
      health: 3,
      speed: 'M',
      height: 1,
      points: 2,
    },
    defence: {
      physical: 2,
      energy: 2,
      mystic: 2,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: 'Porker Hijinks',
        range: 2,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Slow: After this attack is resolved, the defender gains the Slow special condition.',
          '[Crit] Stun: After this attack is resolved, the defender gains the Stun special condition.',
          '[Block] [Hit] [Hit] Elusive: After this attack is resolved, this character may Advance Short.',
          '[Crit] [Hit] [Hit] Push: After this attack is resolved, Push the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Slow',
            text: 'Slow: After this attack is resolved, the defender gains the Slow special condition.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, Push the defender Short.',
          },
        ],
      },
      {
        name: "Here's Pie in Your Eye",
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          '[Wildcard] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: "Who's You Calling a Cartoon?",
        range: 2,
        damage: 6,
        cost: 4,
        type: 'Physical',
        desc: [
          'Outrageously Oversized Cartoon Hammer: After this attack is resolved, if the defender has the Shock and Stun special conditions, it gains the Stagger special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Web Yoink',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 4 and roll a die. On a [Crit], [Wildcard], or [Hit] result, if the chosen character is Size 3 or less, Push it Toward this character Short. On any other result, Push this character Toward the chosen character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Animation Domination',
        type: 'Passive',
        text: 'When this character would suffer 1 or more damage, it reduces the amount of damage suffered by 1 to a minimum of 1.',
      },
      {
        name: 'Spider-Nonsense',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice. Additionally, when this character suffers damage, after the effect is resolved, it drops any objective tokens it is holding.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP170-web@1400.webp',
    imageFocus: {
      x: 47.3,
      y: 24.3,
      zoom: 2.61,
    },
    expansion: 'CP170',
  },
  {
    index: 'spider-man-noir',
    name: 'Spider-Man Noir',
    alias: '',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Web Warriors'],
    attacks: [
      {
        name: "The Ol' One, Two",
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If this character has already attacked the defender during its Activation this Turn, it adds 3 dice to this attack roll.',
          '[Wildcard] [Hit] Elusive: After this attack is resolved, this character may Advance Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Elusive',
            text: 'Elusive: After this attack is resolved, this character may Advance Short.',
          },
        ],
      },
      {
        name: 'Crime Fighting Arsenal',
        range: 'B4',
        damage: 5,
        cost: 3,
        type: 'Physical',
        desc: [
          'After each attack is resolved, if it dealt damage, the defender gains the Slow and Shock special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hit the Pavement',
        type: 'Active',
        cost: 2,
        text: 'Choose an interactive terrain feature of Size 2 or less and within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Inured to Pain',
        type: 'Reactive',
        cost: 1,
        text: 'If this character would suffer damage, it may use this superpower. Reduce the amount of damage suffered by 1.',
      },
      {
        name: 'Spider-Sense',
        type: 'Passive',
        text: 'When this character is defending against a Physical or Energy attack or making a dodge roll, it may reroll up to 2 of its defense or dodge dice.',
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/08/CP170-web@1400.webp',
    imageFocus: {
      x: 73,
      y: 57.4,
      zoom: 2,
    },
    expansion: 'CP170',
  },
  {
    index: 'avalanche',
    name: 'Avalanche',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Brotherhood of Mutants'],
    attacks: [
      {
        name: 'Seismokinesis',
        range: 'B3',
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After each attack is resolved, this character gains 1 power.',
          '[Wildcard] Stun: After each attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After each attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Epicenter of Destruction',
        range: 'A2',
        damage: 5,
        cost: 3,
        type: 'Physical',
        desc: [
          'After each attack is resolved, the defender gains the Stun special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Landslide',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character of Size 4 or less within Range 3. Push the chosen character Away Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Beware Falling Debris',
        type: 'Reactive',
        cost: 3,
        text: 'When an enemy character ends an Advance within Range 3 of this character, this character may use this superpower. Choose an interactive terrain feature of Size 3 or less within Range 2 of the enemy character that was Advanced. Destroy that terrain feature. The enemy character suffers a collision as if the terrain feature had collided with it.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/05/CP173-web@1400.webp',
    imageFocus: {
      x: 62.1,
      y: 70.6,
      zoom: 2.1,
    },
    expansion: 'CP173',
  },
  {
    index: 'exodus',
    name: 'Exodus',
    alias: '',
    statistics: {
      health: 8,
      speed: 'M',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Brotherhood of Mutants'],
    attacks: [
      {
        name: 'Psionic Vampirism',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, this character removes 1 damage from itself.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll, and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Psionic Concussion',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Pull: After this attack is resolved, if damage was dealt and the defender is Size 4 or less, this character may Push it Toward this character Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pull',
            text: 'Pull: After this attack is resolved, if damage was dealt and the defender is Size 4 or less, this character may Push it Toward this character Short.',
          },
        ],
      },
      {
        name: 'You Can Do Nothing but Fall',
        range: 'A2',
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          'After each attack is resolved, the defender gains the Incinerate special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'My Faith Can Move Mountains',
        type: 'Active',
        cost: 'X',
        text: 'This character may spend up to 4 power to use this superpower. Choose an interactive terrain feature within Range 3 with a Size equal to or less than the power spent on this superpower. Throw the chosen terrain feature Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Teleportation',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Telekinetic Shield',
        type: 'Reactive',
        cost: 2,
        text: "When this character or an allied character within Range 3 of this character is targeted by an attack, this character may use this superpower. Add 2 dice to the defender's defense roll against this attack. This superpower can be used only once per Turn.",
      },
      {
        name: 'Psionic of the Highest Order',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight, Healing Factor [1], Immunity [Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/05/CP173-web@1400.webp',
    imageFocus: {
      x: 29.8,
      y: 55.9,
      zoom: 1.76,
    },
    expansion: 'CP173',
  },
  {
    index: 'lady-mastermind',
    name: 'Lady Mastermind',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Brotherhood of Mutants', 'Hellfire Club'],
    attacks: [
      {
        name: 'Deadly Illusions',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'If this attack would deal 1 or more damage, it deals 1 damage instead.',
          'Mind Over Matter: Before damage is dealt, this character may remove 2 special conditions from the defender. If it does, the defender suffers 2 damage.',
          '[Wildcard] Psychosomatic Effects: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Poison, Shock, or Incinerate.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Psychosomatic Effects',
            text: 'Psychosomatic Effects: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Poison, Shock, or Incinerate.',
          },
        ],
      },
      {
        name: 'Mass Hallucinations',
        range: 'A2',
        damage: 6,
        cost: 4,
        type: 'Mystic',
        desc: [
          '[Wildcard] Puppeteer: After each attack is resolved, this character may Advance the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Puppeteer',
            text: 'Puppeteer: After each attack is resolved, this character may Advance the defender Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Your Reality Is Whatever I Want it to Be',
        type: 'Active',
        cost: 'X',
        text: "This character may spend any amount of power to use this superpower. Choose an enemy character within Range 5 of this character that has a Mystic Defense equal to or less than the amount of power spent to use this superpower. Then this character may make an attack targeting a different enemy character with a Range, Strength, and type equal to 1 of the chosen character's attacks that has a power cost of 0. Range and LOS are measured from the chosen enemy character instead of Lady Mastermind during this attack. This superpower can be used only once per Turn.",
      },
      {
        name: 'Brain Fog',
        type: 'Passive',
        text: "During this character's Activation, enemy characters cannot use Reactive superpowers or Reactive Team Tactic Cards.",
      },
      {
        name: 'Mental Lock',
        type: 'Passive',
        text: "When an enemy character targets this character with an attack, it may use its Mystic Defense regardless of the attack's type unless the attacking character pays 2 power.",
      },
      {
        name: 'Try a Little Harder Next Time',
        type: 'Passive',
        text: 'When an enemy character within Range 3 of this character rolls 1 or more [Failure] in any roll, after the effect is resolved, this character gains 1 power.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/05/CP173-web@1400.webp',
    imageFocus: {
      x: 60,
      y: 23.8,
      zoom: 2.47,
    },
    expansion: 'CP173',
  },
  {
    index: 'elsa-bloodstone',
    name: 'Elsa Bloodstone',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Defenders', 'Midnight Sons'],
    attacks: [
      {
        name: 'Monster Hunting Weapons',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether the attack's type is Physical or Energy.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Hellfire: After this attack is resolved, the defender gains the Incinerate and Slow special conditions.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Hellfire',
            text: 'Hellfire: After this attack is resolved, the defender gains the Incinerate and Slow special conditions.',
          },
        ],
      },
      {
        name: 'Bloodgem Blast',
        range: 3,
        damage: 6,
        cost: 1,
        type: 'Mystic',
        desc: [
          'During the Pay power step of this attack, this character may spend up to three additional power. Add 1 die to this attack for each power spent in this way.',
          '[Wildcard] Degeneration: After this attack is resolved, the defender cannot have damage removed from it during this Activation Phase.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Degeneration',
            text: 'Degeneration: After this attack is resolved, the defender cannot have damage removed from it during this Activation Phase.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Legion of Monsters (Affiliation: Midnight Sons)',
        type: 'Leadership',
        text: 'Once per Turn, when an allied character targets a character with an attack, it may pay 1 power. If it does, the attack gains your choice of 1 of the following effects: • Boom!: Before damage is dealt, each other character within Range 2 of the target character suffers 1 damage. • Horrify: After this attack is resolved, the target character gains the Root special condition. • Silver Bullet: damage caused by this attack cannot be reduced or prevented by superpowers or Team Tactic Cards.',
      },
      {
        name: 'Run and Gun',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes an attack action followed by a move action.',
      },
      {
        name: 'Supernatural Senses',
        type: 'Reactive',
        cost: 2,
        text: 'While this character is defending against a Physical or Mystic attack, during the Modify Dice step of the attack, it may use this superpower. This character may reroll any number of its defense dice, including [Failure] results.',
      },
      {
        name: 'Bearer of the Bloodgem',
        type: 'Passive',
        text: 'When an enemy character causes this character to gain one or more special conditions, after the effect is resolved, the enemy character suffers 1 damage. Additionally, this character cannot be Advanced or Placed by the effects of Mystic attacks or enemy superpowers.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/11/CP186-Product-Image.webp',
    imageFocus: {
      x: 25.5,
      y: 65.8,
      zoom: 1.96,
    },
    expansion: 'CP186',
  },
  {
    index: 'man-thing',
    name: 'Man-Thing',
    alias: 'Theodore Sallis',
    statistics: {
      health: 6,
      speed: 'S',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Defenders', 'Midnight Sons'],
    attacks: [
      {
        name: 'Lashing Tendrils',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] [Hit] Reel In: After this attack is resolved, if the defender is Size 3 or less, This character may Push the defender Toward this character Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Reel In',
            text: 'Reel In: After this attack is resolved, if the defender is Size 3 or less, This character may Push the defender Toward this character Short.',
          },
        ],
      },
      {
        name: 'Emotional Agitation',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, the defender gains the Incinerate and Poison special conditions.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Guardian of the Nexus of All Realities',
        type: 'Active',
        cost: 3,
        text: 'Choose this character or another allied character within Range 3 of it and Place the chosen character within Range 3 of its current position. A character can be affected by this superpower only once per Turn.',
      },
      {
        name: "All Who Know Fear Burn at the Man-Thing's Touch",
        type: 'Passive',
        text: 'After an attack made by this character is resolved or after an attack targeting this character is resolved, if damage was dealt and the enemy character is within Range 2 of this character, the enemy character gains the Incinerate special condition.',
      },
      {
        name: 'Moss and Mud and Swamp',
        type: 'Passive',
        text: 'When this character is defending, enemy characters do not roll additional dice for [Crit] results in their attack rolls.',
      },
      {
        name: 'Healing Factor [2], Immunity [Hex, Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 5,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/11/CP186-Product-Image.webp',
    imageFocus: {
      x: 68.2,
      y: 44.2,
      zoom: 1.42,
    },
    expansion: 'CP186',
  },
  {
    index: 'adam-warlock',
    name: 'Adam Warlock',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 7,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Karmic Blast',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] result in the attack roll and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] result in the attack roll and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Quantum Bolt',
        range: 4,
        damage: 9,
        cost: 5,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Away Medium.',
          '[Wildcard] Avatar of Life: After this attack is resolved, for each [Wildcard] result in the attack roll, this character may choose another allied character within Range 4. Each chosen character may remove 1 damage or 1 special condition from itself.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Avatar of Life',
            text: 'Avatar of Life: After this attack is resolved, for each [Wildcard] result in the attack roll, this character may choose another allied character within Range 4. Each chosen character may remove 1 damage or 1 special condition from itself.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Universal Translation',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Cosmic Energy Construct',
        type: 'Reactive',
        cost: 2,
        text: "When this character or another allied character within Range 4 is targeted by an attack, this character may use this superpower. Add 2 dice to that character's defense roll against that attack.",
      },
      {
        name: 'Chronokinesis',
        type: 'Reactive',
        cost: 4,
        text: 'When this character or another allied character within Range 4 is attacking or defending, at the end of the Modify Dice step, this character may use this superpower. The attacker and defender reroll all of their attack and defense dice.',
      },
      {
        name: 'Being of Immeasurable Power',
        type: 'Passive',
        text: 'When this character would suffer damage from an enemy effect, reduce the amount of damage suffered by 1. Additionally, this character may have 2 Infinity Gems rather than the normally allowed 1.',
      },
      {
        name: 'Flight, Gem Bearer [Bonded Soul, Mind, Power, Reality, Space, Time], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/05/CP191-web@1400.webp',
    imageFocus: {
      x: 51.7,
      y: 29.9,
      zoom: 1.77,
    },
    expansion: 'CP191',
  },
  {
    index: 'moondragon',
    name: 'Moondragon',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Avengers', 'Defenders', 'Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Psionic Barrage',
        range: 3,
        damage: 4,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Rapid Fire: After this attack is resolved, this character may make 1 additional Psionic Barrage attack targeting the original target character. This additional attack does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make 1 additional Psionic Barrage attack targeting the original target character. This additional attack does not have the Rapid Fire special rule.',
          },
        ],
      },
      {
        name: 'Dragon of the Moon',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Mystic',
        desc: [
          "Add [Failure] results in the defender's roll to this attack's total successes.",
          '[Wildcard] Hex: After this attack is resolved, the defender gains the Hex special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Hex',
            text: 'Hex: After this attack is resolved, the defender gains the Hex special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Distracting Illusions',
        type: 'Reactive',
        cost: 1,
        text: "When an enemy character within Range 3 makes an attack, during the Modify Dice step, this character may use this superpower. This character rerolls 1 of the attacker's dice. This superpower can be used only once per Turn.",
      },
      {
        name: 'Shield Mind',
        type: 'Reactive',
        cost: 2,
        text: 'When this character or another allied character within Range 4 would be Advanced, Placed, or Pushed by the effect of an enemy Mystic attack or enemy superpower, this character may use this superpower. That character is not Advanced, Placed, or Pushed.',
      },
      {
        name: 'Shao-Lom Martial Artist',
        type: 'Passive',
        text: 'When this character is defending against an attack targeting it from within Range 2, this character adds Blanks in its defense roll to its total successes.',
      },
      {
        name: 'Flight, Gem Bearer [Mind]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/05/CP191-web@1400.webp',
    imageFocus: {
      x: 76.7,
      y: 72.2,
      zoom: 2.27,
    },
    expansion: 'CP191',
  },
  {
    index: 'quasar',
    name: 'Quasar',
    alias: 'Phyla Vell',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Guardians of the Galaxy'],
    attacks: [
      {
        name: 'Quantum Sword',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Nega-Quantum Blast Wave',
        range: 'B3',
        damage: 8,
        cost: 5,
        type: 'Energy',
        desc: [
          '[Wildcard] Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After each attack is resolved, the defender gains the Incinerate special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Quantum Bands',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 2 and roll 4 dice. The chosen character loses power equal to the number of [Crit], [Wildcard], and [Hit] results. If the chosen character would lose more power than it has, it suffers 1 damage for each power it could not lose. The chosen character does not gain power for damage suffered in this way. This superpower can be used only once per Turn.',
      },
      {
        name: 'Force Field',
        type: 'Reactive',
        cost: 2,
        text: "When this character is targeted by a Physical or Energy attack, it may use this superpower. Add 2 dice to this character's defense roll against that attack.",
      },
      {
        name: 'Kree-Titan Hybrid Physiology',
        type: 'Reactive',
        cost: 1,
        text: 'When this character suffers damage from an enemy effect, after the effect is resolved, it may use this superpower. This character removes 1 damage or 1 special condition from itself. This superpower can be used only once per Turn.',
      },
      {
        name: 'Flight, Immunity [Poison, Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2025/05/CP191-web@1400.webp',
    imageFocus: {
      x: 21.3,
      y: 73.3,
      zoom: 2.35,
    },
    expansion: 'CP191',
  },
  {
    index: 'dracula',
    name: 'Dracula',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Thralls of Dracula'],
    attacks: [
      {
        name: 'Ancestral Blade',
        range: 2,
        damage: 7,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Hit] Curse of Shadows: After this attack is resolved, the defender gains 1 of the following special conditions: Bleed, Slow, Root, or Hex.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Curse of Shadows',
            text: 'Curse of Shadows: After this attack is resolved, the defender gains 1 of the following special conditions: Bleed, Slow, Root, or Hex.',
          },
        ],
      },
      {
        name: 'Blood Feast',
        range: 2,
        damage: 6,
        cost: 1,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character removes 1 damage from itself for each damage dealt.',
          'After this attack is resolved, the defender gains the Bleed special condition.',
        ],
      },
      {
        name: 'Fury of the Vampyr',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Mystic',
        desc: [
          'If the defender has the Bleed special condition, this character may reroll any number of attack dice.',
          'After this attack is resolved, if the defender is Size 4 or less, this character may Throw it Away Medium.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Hypnotic Stare',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3. Advance the chosen character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Eternal Hunger',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved, it may use this superpower. If the attacker is within Range 3, this character may make an attack against the attacker. This superpower can be used only once per Turn.',
      },
      {
        name: 'Shapeshifting',
        type: 'Reactive',
        cost: 1,
        text: "When this character begins a move action during its Activation, it may use this superpower. If it does, choose 1 of the following effects to resolve before moving: • Bat: This character gains the Flight Passive superpower during this move action. • Wolf: Increase this character's Speed to Long during this move action. • Mist: Drop all objective tokens and remove all special conditions and up to 2 damage from this character.",
      },
      {
        name: 'Unholy Vampiric Immortality',
        type: 'Passive',
        text: "At the end of this character's Activation, it gains 1 power and removes 1 damage from itself for each other character within Range 3 of it that has the Bleed special condition.",
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/08/CP245_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 48.5,
      zoom: 1.44,
      pan: 49,
    },
    expansion: 'CP245',
  },
  {
    index: 'werewolf-by-night',
    name: 'Werewolf by Night',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 2,
    },

    affiliation: ['Midnight Sons'],
    attacks: [
      {
        name: 'Savage Slash',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, if damage was dealt, the defender gains the Bleed special condition.',
          '[Wildcard] Leap: Before damage is dealt, Place this character within Range 1 of the defender.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Leap',
            text: 'Leap: Before damage is dealt, Place this character within Range 1 of the defender.',
          },
        ],
      },
      {
        name: 'Lethal Lycanthrope',
        range: 2,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if the target character is Size 3 or less, this character may Throw it Away Short.',
          '[Hit] Curse of the Wolf: After this attack is resolved, the defender gains the Bleed and Hex special conditions.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Curse of the Wolf',
            text: 'Curse of the Wolf: After this attack is resolved, the defender gains the Bleed and Hex special conditions.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Pounce',
        type: 'Active',
        cost: 2,
        text: 'Throw this character Short. It does not suffer damage if it collides with another character or terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'Unearthly Howl',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 3 of this character. Roll 4 dice. The chosen character loses power equal to the number of [Crit], [Wildcard], and [Hit] results. Additionally, for each [Failure] rolled, the chosen character gains 1 of the following special conditions: Slow or Root. A character can be affected by this superpower only once per Turn.',
      },
      {
        name: 'Midnight Massacre',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack against this character is resolved, it may use this superpower. If the attacker is within Range 3, this character may make a Savage Slash attack targeting the attacker. This superpower can be used only once per Turn.',
      },
      {
        name: 'Healing Factor [2]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 8,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/08/CP245-Product-Image.webp',
    imageFocus: {
      x: 71.3,
      y: 73.7,
      zoom: 2,
    },
    expansion: 'CP245',
  },
  {
    index: 'nkantu-the-living-mummy',
    name: 'N\'Kantu, the Living Mummy',
    alias: '',
    statistics: {
      health: 5,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 4,
      energy: 2,
      mystic: 4,
    },

    affiliation: ['Midnight Sons'],
    attacks: [
      {
        name: 'Swarili Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Push: After this attack is resolved, if the defender is Size 3 or less, Push it Away Short.',
          "[Wildcard] [Hit] Mummy's Curse: After this attack is resolved, the defender gains the Hex special condition.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 3 or less, Push it Away Short.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: "Mummy's Curse",
            text: "Mummy's Curse: After this attack is resolved, the defender gains the Hex special condition.",
          },
        ],
      },
      {
        name: 'Sever Soul',
        range: 4,
        damage: 6,
        cost: 2,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, if damage was dealt, this character gains a Captured Soul token.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Living Death',
        type: 'Active',
        cost: 0,
        text: 'This character may spend any number of Captured Soul tokens. For each Captured Soul token spent, this character may remove 1 special condition from itself, remove 1 damage from itself, or gain 1 power.',
      },
      {
        name: 'Undead Empowerment',
        type: 'Reactive',
        cost: 0,
        text: 'While this character is attacking, at the end of the Modify Dice step, it may use this superpower. Spend 1 or more Captured Soul tokens. For each Captured Soul token spent in this way, this character may treat 1 [Failure] result in its roll as a [Wildcard] for the remainder of the attack roll.',
      },
      {
        name: 'Alchemical Curse of Nephrus',
        type: 'Passive',
        text: 'When this character would suffer damage, reduce the amount suffered by 1, to a minimum of 1.',
      },
      {
        name: "Anubis's Soul Harvester",
        type: 'Passive',
        text: "When another character is Dazed or KO'd, this character gains a Captured Soul token. This character may have a maximum of 3 Captured Soul tokens at any time.",
      },
      {
        name: 'Immunity [Bleed, Hex, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/08/CP245-Product-Image.webp',
    imageFocus: {
      x: 75.9,
      y: 25.8,
      zoom: 2,
    },
    expansion: 'CP245',
  },
  {
    index: 'frankensteins-monster',
    name: 'Frankenstein\'s Monster',
    alias: '',
    statistics: {
      health: 8,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Midnight Sons'],
    attacks: [
      {
        name: "Frank's Fists",
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] [Hit] Push: After this attack is resolved, if the defender is Size 4 or less, this character may Push it Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Push',
            text: 'Push: After this attack is resolved, if the defender is Size 4 or less, this character may Push it Short.',
          },
        ],
      },
      {
        name: 'Thick Skull',
        range: 2,
        damage: 5,
        cost: 1,
        type: 'Physical',
        desc: [
          'After this attack is resolved, if damage was dealt, the defender gains the Stagger special condition.',
        ],
      },
      {
        name: "The Monster's Fury",
        range: 2,
        damage: 6,
        cost: 4,
        type: 'Physical',
        desc: [
          'Add dice to the attack roll equal to the amount of damage this character has.',
          '[Crit][Wildcard]Hurl: After this attack is resolved, if the defender is Size 4 or less, Throw it Medium.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Hurl',
            text: 'Hurl: After this attack is resolved, if the defender is Size 4 or less, Throw it Medium.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character immediately makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: "Frank's Rampage",
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less and within Range 2 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Replacement Parts',
        type: 'Active',
        cost: 2,
        text: 'Remove 2 damage from this character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Immunity [Shock]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2024/08/CP245-Product-Image.webp',
    imageFocus: {
      x: 32.3,
      y: 76.1,
      zoom: 2.18,
    },
    expansion: 'CP245',
  },
  {
    index: 'prime-sentinels',
    name: 'Prime Sentinels',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Sentinels'],
    attacks: [
      {
        name: 'Nano Bio-Weapons',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Crit] Nanotech: After this attack is resolved, the defender gains the Root special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Nanotech',
            text: 'Nanotech: After this attack is resolved, the defender gains the Root special condition.',
          },
        ],
      },
      {
        name: 'Nano Power Suppression Systems',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Energy',
        desc: [
          'After this attack is resolved, if damage was dealt, the defender gains the Root special condition.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Guided Infection',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is attacking, during the Modify Dice step, if the defender has the Root special condition, this character may use this superpower. Remove the Root special condition from the defender. This character may reroll up to 2 of its dice.',
      },
      {
        name: 'Sentinel Nanotech Corruption',
        type: 'Reactive',
        cost: 0,
        text: "When this character or another allied character is defending, during the Modify Dice step, if the attacker is within Range 3 and has the Root special condition, this character may use this superpower. Remove the Root special condition from the attacker. This character may reroll up to 2 of the attacker's dice.",
      },
      {
        name: 'Sentinel Nanotech Infection',
        type: 'Passive',
        text: 'When an enemy character ends its Activation, if it is within Range 2 of this character, it gains the Root special condition.',
      },
      {
        name: "Bastion's Legion",
        type: 'Passive',
        text: 'When building a Roster or a Squad, a player may include 2 of this character instead of the normal 1.',
      },
      {
        name: 'Flight, Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2026/05/CA23_SM_Minis2-1080x1080.webp',
    imageFocus: {
      x: 26.1,
      y: 53.3,
      zoom: 2.01,
    },
    expansion: 'CA23',
  },
  {
    index: 'bastion',
    name: 'Bastion',
    alias: 'Sebastion Gilberti',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Sentinels'],
    attacks: [
      {
        name: 'Disintegration Blast',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Degeneration: After this attack is resolved, the defender cannot have damage removed from it until the end of the Activation Phase this Round.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Degeneration',
            text: 'Degeneration: After this attack is resolved, the defender cannot have damage removed from it until the end of the Activation Phase this Round.',
          },
        ],
      },
      {
        name: 'Tolerance is Extinction',
        range: 'B4',
        damage: 8,
        cost: 5,
        type: 'Energy',
        desc: [
          '[Hit] Degeneration: After each attack is resolved, the defender cannot have damage removed from it until the end of the Activation Phase this Round.',
          '[Wildcard] Suppression: After each attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
          '[Crit] Nanotech: After each attack is resolved, the defender gains the Root special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Degeneration',
            text: 'Degeneration: After each attack is resolved, the defender cannot have damage removed from it until the end of the Activation Phase this Round.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppression',
            text: 'Suppression: After each attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
          },
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '1',
            keyword: 'Nanotech',
            text: 'Nanotech: After each attack is resolved, the defender gains the Root special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Operation Zero Tolerance (Affiliation: Sentinels)',
        type: 'Leadership',
        text: 'When an allied character makes an attack, if the defender would gain power for damage dealt by that attack, the defender gains 1 less power. If the defender has a greater Threat than the attacker, the defender gains 2 less power instead.',
      },
      {
        name: 'Advanced Teleportation Matrix',
        type: 'Active',
        cost: 2,
        text: 'Choose this character or another allied character within Range 2. Place the chosen character within Range 2 of its current position. A character can be Placed by this superpower only once per Turn.',
      },
      {
        name: 'Prime Nano-Virus Reanimation Protocols',
        type: 'Reactive',
        cost: 1,
        text: "When another allied non-Grunt character within Range 5 is Dazed or KO'd by an enemy effect, after the effect is resolved, this character may use this superpower. Choose 1 enemy character that caused the effect. The chosen character gains the Root special condition and suffers 1 damage.",
      },
      {
        name: 'Enhanced Sentinel Cybernetics',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power. Additionally, when this character would suffer 1 or more damage from an enemy effect, reduce the amount of damage suffered by 1, to a minimum of 1.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP09-image3_2000.jpg?v=1773928807&width=1000',
    imageFocus: {
      x: 33.6,
      y: 61.7,
      zoom: 1.49,
    },
    expansion: 'MCP09',
  },
  {
    index: 'nimrod',
    name: 'Nimrod',
    alias: '',
    statistics: {
      health: 7,
      speed: 'S',
      height: 4,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Sentinels'],
    attacks: [
      {
        name: 'Adaptive Energy Blast',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Countermeasures: After this attack is resolved, if its attack's type is Energy, the defender gains the Incinerate special condition. Otherwise, the defender gains the Root special condition.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Countermeasures',
            text: "Countermeasures: After this attack is resolved, if its attack's type is Energy, the defender gains the Incinerate special condition. Otherwise, the defender gains the Root special condition.",
          },
        ],
      },
      {
        name: 'Shockweb',
        range: 'A2',
        damage: 6,
        cost: 3,
        type: 'Energy',
        desc: [
          'After each attack is resolved, if it dealt damage, the defender gains the Shock special condition.',
        ],
      },
      {
        name: 'Total Annihilation',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Energy',
        desc: [
          'Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Away Short.',
          '[Wildcard] Degeneration: After this attack is resolved, the defender cannot have damage removed from it until the end of the Activation Phase this Round.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Degeneration',
            text: 'Degeneration: After this attack is resolved, the defender cannot have damage removed from it until the end of the Activation Phase this Round.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Magnetokinesis',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 3 and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Teleportation Matrix',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Metahuman Power Recognition and Adaptation Protocol',
        type: 'Active',
        cost: 2,
        text: "When this character is targeted by an attack, it may use this superpower. Add 2 dice to this character's defense roll. Add 1 additional die to this character's defense roll for each other time it has used Metahuman Power Recognition and Adaptation Protocol this Turn.",
      },
      {
        name: 'Enhanced Sentinel Power Core',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power. Additionally, this character cannot be Advanced or Pushed by Mystic attacks or enemy superpowers.',
      },
      {
        name: 'Flight, Healing Factor [2], Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP09-image4_2000.jpg?v=1773928807&width=1000',
    imageFocus: {
      x: 54.1,
      y: 49.8,
      zoom: 1.09,
    },
    expansion: 'MCP09',
  },
  {
    index: 'omega-sentinel',
    name: 'Omega Sentinel',
    alias: 'Karima Shapandar',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Sentinels'],
    attacks: [
      {
        name: 'Dynamistic Bio-Blast',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Suppression: After this attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppression',
            text: 'Suppression: After this attack is resolved, the defender loses 1 power for each [Wildcard] in the attack roll.',
          },
        ],
      },
      {
        name: 'Engineered Extermination',
        range: 3,
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          "Before choosing a target, this character chooses whether this attack's type is Physical or Energy.",
          'Before damage is dealt, if the defender is Size 4 or less, Throw it Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Charge',
        type: 'Active',
        cost: 2,
        text: 'Action: This character makes a move action followed by an attack action. This superpower can be used only once per Turn.',
      },
      {
        name: 'Omega Cycle',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is targeted by an enemy attack or would suffer a collision, it may use this superpower. Remove the current Nano-Shift type then choose a new Nano-Shift type.',
      },
      {
        name: 'Adaptive Nano-Shifting Protocols',
        type: 'Passive',
        text: 'During the Power Phase, this character chooses a Nano-Shift type: Hardened Carapace: This character rolls 2 additional dice when defending against Physical attacks. Additionally, when it would suffer damage from a collision, it reduces the amount of damage suffered by 1. Plasmatic Cloaking: This character gains the Stealth superpower and rolls 2 additional dice when defending against Energy attacks. Electrostatic Pole: When this character is attacking, it may reroll up to 2 of its dice. Additionally, this character cannot be Advanced or Pushed by Mystic attacks or enemy superpowers.',
      },
      {
        name: 'Cyberpathy',
        type: 'Passive',
        text: 'When this character rolls dice while Interacting with a Secure objective, it may reroll up to 2 of its dice. The first time each Turn this character Interacts with a Secure objective, after the effect is resolved, it gains 1 power.',
      },
      {
        name: 'Flight, Immunity [Bleed, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP09-image3_2000.jpg?v=1773928807&width=1000',
    imageFocus: {
      x: 65.5,
      y: 45.2,
      zoom: 1.45,
    },
    expansion: 'MCP09',
  },
  {
    index: 'logan-the-wolverine',
    name: 'Logan, the Wolverine',
    alias: '',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 2,
    },

    affiliation: ['Uncanny X-Men', 'Weapon X'],
    attacks: [
      {
        name: 'X-Slash',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Tornado Claw',
        range: 'B3',
        damage: 7,
        cost: 4,
        type: 'Physical',
        desc: [
          'After all attacks generated by this attack have been resolved, Place this character within Range 1 of the last character targeted by this attack.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: "What I Do Isn't Very Nice",
        type: 'Active',
        cost: 3,
        text: 'Action: This character immediately makes an X-Slash attack action. After the attack is resolved, if the defender is Size 3 or less, this character may Throw it Short. This superpower may be used only once per Turn.',
      },
      {
        name: 'Adamantium Skeleton',
        type: 'Passive',
        text: 'When determining whether this character can be Thrown or Pushed by an effect or special rule or when it is colliding with another character or terrain feature, this character counts as Size 3.',
      },
      {
        name: 'Get Out of my Head!',
        type: 'Passive',
        text: 'The first time this character is damaged by an enemy Mystic attack each turn, after the attack is resolved, other allied characters within Range 3 of this character suffer 1 damage. Characters that suffer damage this way gain 1 power.',
      },
      {
        name: 'On the Hunt',
        type: 'Passive',
        text: 'When this character makes an attack, if there are no allied characters within Range 3 of it, this character may reroll up to 2 of its attack dice.',
      },
      {
        name: 'Healing Factor [2], Immunity [Stun]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/Wolverine_Rivals_FB-1.webp',
    imageFocus: {
      x: 50,
      y: 56.1,
      zoom: 1.32,
      pan: 47,
    },
    expansion: 'CPE03',
  },
  {
    index: 'sabretooth-apex-predator',
    name: 'Sabretooth, Apex Predator',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Brotherhood of Mutants', 'Weapon X', 'X-Factor'],
    attacks: [
      {
        name: 'Claw Slash',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
      {
        name: 'Bloodthirsty Onslaught',
        range: 3,
        damage: 6,
        cost: 2,
        type: 'Physical',
        desc: [
          'After this attack is resolved, Place this character within Range 1 of the defender.',
          "[Wildcard] Pierce: Change 1 of the defending character's [Crit], [Wildcard], or [Block] results to a Blank.",
          '[Wildcard] Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defending character's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Bleed',
            text: 'Bleed: After this attack is resolved, the defender gains the Bleed special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Catch, Runt!',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character within Range 2 and of Size 3 or less and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Primal Pounce',
        type: 'Active',
        cost: 3,
        text: 'Throw this character Medium. It does not suffer damage if it collides with a character or terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'Stop Squealing and Die',
        type: 'Active',
        cost: 4,
        text: 'The next Claw Slash or Bloodthirsty Onslaught attack made by this character this turn adds 3 dice to its attack roll.',
      },
      {
        name: 'Healing Factor [1]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2022/11/Sabertooth_Rivals_FB-1.webp',
    imageFocus: {
      x: 50,
      y: 52.4,
      zoom: 1.21,
      pan: 45,
    },
    expansion: 'CPE03',
  },
  {
    index: 'king-tchalla',
    name: 'King T\'Challa',
    alias: '',
    statistics: {
      health: 7,
      speed: 'L',
      height: 2,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Avengers', 'Wakanda'],
    attacks: [
      {
        name: 'Vibranium Spear',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If the defender is within Range 2 of this character, this character may reroll up to 2 of its attack dice. If it is not and the defender is Size 3 or less, after the attack is resolved, Push it Toward this character Short.',
        ],
      },
      {
        name: "The Panther's Fury",
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          '[Wildcard] Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Medium.',
          'After this attack is resolved, this character may Advance Medium.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: After this attack is resolved, if the defender is Size 3 or less, this character may Throw it Medium.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Strength of the Ancestors (Affiliation: Wakanda)',
        type: 'Leadership',
        text: 'Once per Turn, when an allied character Pushes an enemy character, if that character contacts a terrain feature during the Push, it suffers 1 damage.',
      },
      {
        name: 'Bound',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. During the next Vibranium Spear attack this character makes this Activation, it may reroll up to 2 of its attack dice. This superpower can be used only once per Turn.',
      },
      {
        name: 'Royal Rebuke',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, if the attacker is within Range 3 of this character, this character may use this superpower. This character rolls 4 dice. For each [Crit] and [Wildcard] in the result, the attacker suffers 1 damage.',
      },
      {
        name: 'Defender of Wakanda',
        type: 'Passive',
        text: 'The first time each Turn that another allied character is dealt damage by an enemy effect, after the effect is resolved, this character gains 1 power.',
      },
      {
        name: 'Peerless',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/12/CPE04_Gallery_3.webp',
    imageFocus: {
      x: 50,
      y: 52.4,
      zoom: 1.05,
      pan: 46,
    },
    expansion: 'CPE04',
  },
  {
    index: 'killmonger-usurper',
    name: 'Killmonger, Usurper',
    alias: '',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Criminal Syndicate', 'Wakanda'],
    attacks: [
      {
        name: 'Vibranium Weapons',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved this character gains power equal to the damage dealt.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block]results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block]results to a Blank.",
          },
        ],
      },
      {
        name: 'Covert Armament',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          'The defender cannot modify its defense dice during this attack.',
        ],
      },
      {
        name: "K'liluna's Fury",
        range: 3,
        damage: 6,
        cost: 3,
        type: 'Physical',
        desc: [
          'Add dice to the attack roll equal to the number of damage this character has.',
          'The defender cannot modify its defense dice during this attack.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Strength of the New Generation (Affiliation: Wakanda)',
        type: 'Leadership',
        text: 'During the Power Phase, choose up to 3 allied characters. Give each chosen character an Herb token. When a character with an Herb token attacks, during the Create Attack Dice Pool step, it may spend its token to add 1 die to its attack roll. During the Cleanup Phase, remove all Herb tokens from non-Dazed characters. A character that has an Herb token removed in this way suffers 1 damage and gains 1 power.',
      },
      {
        name: 'Pounce',
        type: 'Active',
        cost: 2,
        text: 'Throw this character Short. It does not suffer damage if it collides with another character or terrain feature. This superpower can be used only once per Turn.',
      },
      {
        name: 'Untamed Force',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, it may use this superpower. If the attacker is within Range 3, this character may make an attack that has a power cost of 0 against the attacker. This superpower can be used only once per Turn.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.svc.asmodee.net/production-amgcom/uploads/image-converter/2023/12/CPE04_Gallery_2.webp',
    imageFocus: {
      x: 50,
      y: 50,
      zoom: 1,
      pan: 43,
    },
    expansion: 'CPE04',
  },
  {
    index: 'gladiator',
    name: 'Gladiator',
    alias: 'Kallark',
    statistics: {
      health: 9,
      speed: 'M',
      height: 2,
      points: 6,
    },
    defence: {
      physical: 4,
      energy: 5,
      mystic: 4,
    },

    affiliation: ['Unaffiliated'],
    attacks: [
      {
        name: 'Praetor Punch',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Suppressive: After this attack is resolved, the target character loses 1 power for each [Wildcard] in the attack roll.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Suppressive',
            text: 'Suppressive: After this attack is resolved, the target character loses 1 power for each [Wildcard] in the attack roll.',
          },
        ],
      },
      {
        name: 'Eye Beam',
        range: 'B4',
        damage: 5,
        cost: 2,
        type: 'Energy',
        desc: [
          '[Wildcard] Incinerate: After this attack is resolved, the target character gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the target character gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: "Majestor's Might",
        range: 3,
        damage: 10,
        cost: 5,
        type: 'Physical',
        desc: [
          '[Wildcard] Stagger: After this attack is resolved, the target character gains the Stagger special condition.',
          '[Wildcard] Throw: Before damage is dealt, this character may Throw the target character Away Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the target character gains the Stagger special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, this character may Throw the target character Away Short.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'For the Empress and Empire!',
        type: 'Active',
        cost: 3,
        text: 'Action: This character immediately makes a move action followed by a Praetor Punch attack. If this attack deals damage, this character gains 1 Confidence token. This superpower can be used only once per Turn.',
      },
      {
        name: 'Imperial Authority',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 2 of this character and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: "The Majestor's Bravado",
        type: 'Passive',
        text: 'When this character deals damage with a Praetor Punch attack, after the attack is resolved this character gains 1 Confidence token. When this character suffers damage, it loses 1 Confidence token. This character may have a maximum of 5 Confidence tokens at any time. When this character makes an attack, it adds 1 die to the attack roll for each Confidence token it has.',
      },
      {
        name: 'Alpha Strontian Physiology',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Flight',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/CA13-image2_2000.jpg?v=1736436386&width=1000',
    imageFocus: {
      x: 47.2,
      y: 51.8,
      zoom: 1.21,
    },
    expansion: 'CA13',
  },
  {
    index: 'onslaught',
    name: 'Onslaught',
    alias: 'Max Eisenhardt, Charles Xavier',
    statistics: {
      health: 8,
      speed: 'M',
      height: 5,
      points: 8,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ["Onslaught's Grip"],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 7,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Crit] [Wildcard] Throw: Before damage is dealt, this character may Throw the defender Short.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Throw',
            text: 'Throw: Before damage is dealt, this character may Throw the defender Short.',
          },
        ],
      },
      {
        name: 'Mind Spike',
        range: 3,
        damage: 8,
        cost: 1,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, Advance the defender Short.',
        ],
      },
      {
        name: 'Atomic Singularity',
        range: 4,
        damage: 8,
        cost: 6,
        type: 'Energy',
        desc: [
          'After this attack is resolved, the defender and each other character within Range 2 of it suffer 2 damage.',
        ],
      },
    ],
    superpowers: [
      {
        name: "Mass Mind Control (Affiliation: Onslaught's Grip)",
        type: 'Leadership',
        text: "If Onslaught is included in a Squad, that Squad is affiliated with Onslaught's Grip and must use this Leadership. When another allied character is Dazed or KO'd by an enemy effect, this character gains power equal to its Threat.",
      },
      {
        name: 'Astral Teleportation',
        type: 'Active',
        cost: 5,
        text: 'Place this character within Range 5 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Magnetic Projection',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 4 or less within Range 4 and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: 'Psychic Driver',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting another allied character is resolved, this character may use this superpower. Advance that allied character Toward the attacker Short. A character can be Advanced by this superpower only once per Turn.',
      },
      {
        name: 'Material Astral Manipulation',
        type: 'Passive',
        text: 'When this character would suffer 1 or more damage from an enemy effect, reduce the amount of damage suffered by 1. Additionally, during the Power Phase, this character gains 2 additional power.',
      },
      {
        name: 'Flight, Immunity [Bleed, Stagger, Stun], Peerless',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 9,
      },
    },
    baseType: '65mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP07-image3_2000.jpg?v=1783966354&width=1000',
    imageFocus: {
      x: 48.1,
      y: 49.2,
      zoom: 1.28,
    },
    expansion: 'MCP07',
  },
  {
    index: 'mirage',
    name: 'Mirage',
    alias: 'Danielle "Dani" Moonstar',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['New Mutants', 'S.H.I.E.L.D.', 'X-Force'],
    attacks: [
      {
        name: 'Neurokinetic Arrows',
        range: 5,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Neural Connection: After this attack is resolved, this character may put a Neural Connection token on the defender.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Neural Connection',
            text: 'Neural Connection: After this attack is resolved, this character may put a Neural Connection token on the defender.',
          },
        ],
      },
      {
        name: 'Psionic Salvo',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Mystic',
        desc: [
          '[Crit] [Wildcard] Rapid Shot: After this attack is resolved, this character may make an additional Psionic Salvo attack without paying the power cost. This additional attack may not target the original defender and does not have the Rapid Shot special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '1',
            keyword: 'Rapid Shot',
            text: 'Rapid Shot: After this attack is resolved, this character may make an additional Psionic Salvo attack without paying the power cost. This additional attack may not target the original defender and does not have the Rapid Shot special rule.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Coming of Age (Affiliation: New Mutants)',
        type: 'Leadership',
        text: 'When an allied character flips its Stat Card to the Injured side, it gains 3 power and a Self-Discovery token. A character that has a Self-Discovery token adds 3 dice to its defense and dodge rolls. When a character that has a Self-Discovery token ends its Activation, remove that token from it.',
      },
      {
        name: 'Figment of Fantasy',
        type: 'Active',
        cost: 2,
        text: 'Choose an enemy character within Range 1 or an enemy character within Range 5 that has a Neural Connection token. Advance the chosen character Short. Then remove all Neural Connection tokens from the chosen character. This superpower can be used only once per Turn.',
      },
      {
        name: 'Telepathic Emotion Manifestation',
        type: 'Reactive',
        cost: 2,
        text: "When an enemy character within Range 1 or an enemy character within Range 5 that has a Neural Connection token is attacking, during the Modify Dice step, this character may use this superpower. This character rerolls 2 of the attacking character's dice. Then remove all Neural Connection tokens from the attacking character. This superpower can be used only once per Turn.",
      },
      {
        name: 'Neural Connection',
        type: 'Passive',
        text: 'This character can have only 1 Neural Connection token in play. When this character would put a Neural Connection token on a character, if that token is already in play, it may move it to that character instead.',
      },
      {
        name: 'Stealth',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP08-image3_2000.jpg?v=1786114194&width=1000',
    imageFocus: {
      x: 41.9,
      y: 23.6,
      zoom: 2.17,
    },
    expansion: 'MCP08',
  },
  {
    index: 'havok',
    name: 'Havok',
    alias: 'Alexander Summers',
    statistics: {
      health: 7,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Uncanny X-Men', 'X-Factor'],
    attacks: [
      {
        name: 'Plasma Blast',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Plasma Wave',
        range: 'B4',
        damage: 7,
        cost: 5,
        type: 'Energy',
        desc: [
          'After each attack is resolved, the defender gains the Incinerate special condition.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Government Sanctioned (Affiliation: X-Factor)',
        type: 'Leadership',
        text: 'During the Power Phase, choose up to 3 allied characters. Each chosen character gains an X-Gene token. When an allied character is attacking or defending, if either the attacker or defender is holding or Contesting an objective token, that allied character may spend an X-Gene token during the Modify Dice step. If it does, it rerolls up to 2 of its dice. At the end of the Round, remove all X-Gene tokens from allied characters.',
      },
      {
        name: 'Cosmic Energy Absorbtion',
        type: 'Active',
        cost: 0,
        text: 'Action: This character gains 2 power.',
      },
      {
        name: 'Blast Off',
        type: 'Active',
        cost: 2,
        text: 'Place this character within Range 2 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Plasma Dispersion',
        type: 'Passive',
        text: 'When this character makes an attack, it may change 1 die result to a [Hit] for each [Wildcard] in the attack roll.',
      },
      {
        name: 'Immunity [Incinerate]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 6,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP08-image3_2000.jpg?v=1786114194&width=1000',
    imageFocus: {
      x: 74,
      y: 59.6,
      zoom: 2.12,
    },
    expansion: 'MCP08',
  },
  {
    index: 'jubilee',
    name: 'Jubilee',
    alias: 'Jubilation Lee',
    statistics: {
      health: 4,
      speed: 'M',
      height: 2,
      points: 2,
    },
    defence: {
      physical: 2,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Uncanny X-Men'],
    attacks: [
      {
        name: 'Lumikinetic Blast',
        range: 4,
        damage: 4,
        cost: 0,
        type: 'Energy',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] [Hit] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Princess of Pyrotechnics',
        range: 3,
        damage: 6,
        cost: 4,
        type: 'Energy',
        desc: [
          '[Wildcard] [Hit] Rapid Fire: After this attack is resolved, this character may make an additional Princess of Pyrotechnics attack without paying the power cost. This additional attack must target the original defender and does not have the Rapid Fire special rule.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Rapid Fire',
            text: 'Rapid Fire: After this attack is resolved, this character may make an additional Princess of Pyrotechnics attack without paying the power cost. This additional attack must target the original defender and does not have the Rapid Fire special rule.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Fireworks',
        type: 'Reactive',
        cost: 'X',
        text: 'When this character or another allied character within Range 2 is defending, during the Modify Dice step, this character may spend up to 3 power to use this superpower. For each power spent, the defender may reroll 1 of its defense dice. A character can reroll dice with this superpower only once per Turn.',
      },
      {
        name: 'Wolverine!',
        type: 'Reactive',
        cost: 0,
        text: 'When this character is the target of an attack, if an allied James Logan Howlett is within Range 2, this character may use this superpower. The allied James Logan Howlett becomes the target of the attack regardless of Range and LOS.',
      },
      {
        name: 'I Totally Meant to Do That!',
        type: 'Passive',
        text: 'When this character rolls dice, after the effect is resolved, if it rolled at least 1 [Crit], it gains 1 power and drops all objective tokens it is holding.',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP08-image3_2000.jpg?v=1786114194&width=1000',
    imageFocus: {
      x: 24.8,
      y: 72.2,
      zoom: 2.08,
    },
    expansion: 'MCP08',
  },
  {
    index: 'multiple-man',
    name: 'Multiple Man',
    alias: 'Jamie Madrox',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 3,
    },

    affiliation: ['Uncanny X-Men', 'X-Factor'],
    attacks: [
      {
        name: 'Strike',
        range: 2,
        damage: 5,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          'If an allied Multiple Man Duplicates is within Range 2 of the defender during the Modify Dice step, this character may reroll up to 2 of its attack dice.',
        ],
      },
      {
        name: 'Madrox Monkey Pile!',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'If an allied Multiple Man Duplicates is within Range 2 of the defender during the Create Attack Dice Pool step, add 2 dice to this attack roll.',
          '[Wildcard] [Hit] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'X-Factor Investigations (Affiliation: X-Factor)',
        type: 'Leadership',
        text: 'During the Power Phase, each allied character Contesting a Secure objective token gains 1 power. Additionally, when an allied character rolls dice when Interacting with an objective token, it may reroll 1 die.',
      },
      {
        name: 'Duplicate Reabsorption',
        type: 'Active',
        cost: 2,
        text: "Choose an allied Multiple Man Duplicates within Range 3 of this character. Move up to 1 Extract objective token being held by the chosen character to this character. This character cannot hold more tokens than the Crisis specifies. Then the chosen character is KO'd and this character removes up to 3 damage from itself. This superpower can be used only once per Turn.",
      },
      {
        name: 'Follow the Leads',
        type: 'Active',
        cost: 2,
        text: 'Throw this character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Kinetic Duplication',
        type: 'Passive',
        text: 'When this character suffers damage, after the effect is resolved, if there is not an allied Multiple Man Duplicates in play and this character is not Dazed, Place an allied Multiple Man Duplicates into play within Range 2 of this character. It is part of your Squad.',
      },
      {
        name: 'Shared Experiences',
        type: 'Passive',
        text: 'When an allied Multiple Man Duplicates within Range 3 deals damage or suffers damage from an enemy effect, this character gains 1 power.',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP08-image4_2000.jpg?v=1786114194&width=1000',
    imageFocus: {
      x: 27.8,
      y: 62.5,
      zoom: 2.03,
    },
    expansion: 'MCP08',
  },
  {
    index: 'the-leader',
    name: 'The Leader',
    alias: 'Samuel Sterns',
    statistics: {
      health: 6,
      speed: 'M',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 4,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Criminal Syndicate', 'Intelligencia'],
    attacks: [
      {
        name: 'Mental Bolts',
        range: 4,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll and this character gains that amount of power.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Sap Power',
            text: 'Sap Power: Before damage is dealt, the defender loses 1 power for each [Wildcard] in the attack roll and this character gains that amount of power.',
          },
        ],
      },
      {
        name: 'Engines of Destruction',
        range: 3,
        damage: 7,
        cost: 3,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character may Advance Medium.',
          '[Wildcard] Scientific Malpractice: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Shock, Slow, or Stun.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Scientific Malpractice',
            text: 'Scientific Malpractice: After this attack is resolved, for each [Wildcard] in the attack roll, the defender gains 1 of the following special conditions: Bleed, Shock, Slow, or Stun.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'I Have Calculated All Possible Outcomes to Your Defeat (Affiliation: Intelligencia)',
        type: 'Leadership',
        text: 'When an allied character rolls dice, after the effect is resolved, it gains 1 power if it rolled at least 1 [Crit]. A character can gain only 1 power as a result of this Leadership ability per Turn.',
      },
      {
        name: 'You Are Here to Obey',
        type: 'Active',
        cost: 3,
        text: 'Choose another allied character within Range 4. The chosen character Advances Short. A character can be Advanced by this superpower only once per Turn.',
      },
      {
        name: 'Psychokinesis',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character of Size 3 or less within Range 3 and Throw it Short.',
      },
      {
        name: 'Mental Monolith',
        type: 'Passive',
        text: 'This character cannot be Pushed or Advanced by the special rules of Mystic attacks or enemy superpowers. Additionally, when this character would suffer damage from a collision, reduce the amount suffered by 1.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP17-image4_2000.jpg?v=1788275863&width=1000',
    imageFocus: {
      x: 28.7,
      y: 41.4,
      zoom: 1.74,
    },
    expansion: 'MCP17',
  },
  {
    index: 'red-hulk',
    name: 'Red Hulk',
    alias: 'Thaddeus Ross',
    statistics: {
      health: 8,
      speed: 'S',
      height: 4,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Thunderbolts'],
    attacks: [
      {
        name: 'Blistering Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Incinerate',
            text: 'Incinerate: After this attack is resolved, the defender gains the Incinerate special condition.',
          },
        ],
      },
      {
        name: 'Scorched Earth',
        range: 'A2',
        damage: 7,
        cost: 4,
        type: 'Energy',
        desc: [
          'During the Create Attack Dice Pool step, this character may remove the Incinerate special condition from the defender. If it does, add 3 dice to the attack roll.',
          'After each attack is resolved, Push the defender Away Short.',
        ],
      },
    ],
    superpowers: [
      {
        name: 'Necessary Measures (Affiliation: Thunderbolts)',
        type: 'Leadership',
        text: 'Once per Turn, when an allied character deals damage to an enemy character with an attack, after the attack is resolved, choose another allied character. The chosen character gains 1 power.',
      },
      {
        name: 'Burning Drop',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. Then all other characters within Range 2 gain the Incinerate special condition and this character suffers 1 damage. This superpower can be used only once per Turn.',
      },
      {
        name: 'Everything Including the Kitchen Sink',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature or an enemy character, both of Size 4 or less and within Range 2, and Throw it Medium. This superpower can be used only once per Turn.',
      },
      {
        name: 'Energy Absorption',
        type: 'Passive',
        text: "When this character is defending against an Energy attack, for each [Wildcard] in the defense roll, it may change 1 of the attacker's [Crit], [Wildcard], or [Hit] results to a Blank. This character gains 1 power for each die changed in this way.",
      },
      {
        name: 'Gamma Powered',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Immunity [Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP17-image3_2000.jpg?v=1788275863&width=1000',
    imageFocus: {
      x: 48.3,
      y: 48.3,
      zoom: 1.27,
    },
    expansion: 'MCP17',
  },
  {
    index: 'sensational-she-hulk',
    name: 'Sensational She-Hulk',
    alias: 'Jennifer Walters',
    statistics: {
      health: 7,
      speed: 'M',
      height: 3,
      points: 4,
    },
    defence: {
      physical: 4,
      energy: 4,
      mystic: 3,
    },

    affiliation: ['Avengers', 'Defenders'],
    attacks: [
      {
        name: 'Wall-Shattering Strike',
        range: 2,
        damage: 6,
        cost: 0,
        type: 'Physical',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          '[Wildcard] Stun: After this attack is resolved, the defender gains the Stun special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stun',
            text: 'Stun: After this attack is resolved, the defender gains the Stun special condition.',
          },
        ],
      },
      {
        name: 'Emerald Objection!',
        range: 3,
        damage: 8,
        cost: 4,
        type: 'Physical',
        desc: [
          'Before damage is dealt, if the defender is Size 4 or less, this character may Throw it Medium.',
          '[Wildcard] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Approach the Bench!',
        type: 'Active',
        cost: 3,
        text: 'Choose an interactive terrain feature of Size 3 or less within Range 2 and Throw it Long. This superpower can be used only once per Turn.',
      },
      {
        name: 'Cross Examine',
        type: 'Reactive',
        cost: 2,
        text: 'After an attack targeting this character is resolved, this character may use this superpower. If the attacker is within Range 3, roll 4 dice. Deal 1 damage to the attacker for each [Crit] and each [Wildcard] rolled. If the attacker has already targeted this character with an attack this Turn, roll 6 dice instead of 4.',
      },
      {
        name: 'Case Prep',
        type: 'Passive',
        text: 'When attacking, if this character rolled no [Hit] results, it may reroll all of its attack dice. When defending, if this character rolled no [Block] results, it may reroll all of its defense dice.',
      },
      {
        name: 'Gamma Powered',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Immunity [Poison]',
        type: 'Passive',
      },
    ],
    baseType: '50mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP17-image4_2000.jpg?v=1788275863&width=1000',
    imageFocus: {
      x: 67.5,
      y: 64.5,
      zoom: 1.81,
    },
    expansion: 'MCP17',
  },
  {
    index: 'blackheart',
    name: 'Blackheart, Son of Mephisto',
    alias: 'Blackheart',
    statistics: {
      health: 8,
      speed: 'M',
      height: 3,
      points: 5,
    },
    defence: {
      physical: 4,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Legion of the Lost'],
    attacks: [
      {
        name: 'Dark Thunder',
        range: 3,
        damage: 6,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Failure] Shock: After this attack is resolved, the defender gains the Shock special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '1',
            critcost: '',
            keyword: 'Shock',
            text: 'Shock: After this attack is resolved, the defender gains the Shock special condition.',
          },
        ],
      },
      {
        name: 'Hellfire Inferno',
        range: 'B3',
        damage: 5,
        cost: 1,
        type: 'Energy',
        desc: [
          'After each attack is resolved, the defender gains the Incinerate special condition.',
        ],
      },
      {
        name: 'Armageddon',
        range: 2,
        damage: 8,
        cost: 4,
        type: 'Mystic',
        desc: [
          '[Hit] Root: After this attack is resolved, the defender gains the Root special condition.',
          '[Wildcard] Judgment: After this attack is resolved, the defender gains the Judgment special condition.',
          '[Failure] Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '',
            skullcost: '',
            critcost: '',
            keyword: 'Root',
            text: 'Root: After this attack is resolved, the defender gains the Root special condition.',
          },
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Judgment',
            text: 'Judgment: After this attack is resolved, the defender gains the Judgment special condition.',
          },
          {
            wildcardcost: '',
            skullcost: '1',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After this attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Formed of Darkness',
        type: 'Active',
        cost: 3,
        text: 'Place this character within Range 2 of its current position. Then this character may remove 1 special condition or up to 2 damage from itself. This superpower can be used only once per Turn.',
      },
      {
        name: 'Feed on Despair',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is attacking or defending, at the end of the Modify Dice step, this character may use this superpower. This character adds [Failure] results in its roll to its total successes.',
      },
      {
        name: 'Sinister Shadow',
        type: 'Passive',
        text: 'While this character is within Range 2 of a terrain feature of Size 2 or more, this character gains the Stealth superpower.',
      },
      {
        name: 'Infernal Aura',
        type: 'Passive',
        text: 'During the Power Phase, this character gains 1 additional power.',
      },
      {
        name: 'Immunity [Bleed, Incinerate, Poison]',
        type: 'Passive',
      },
    ],
    injured: {
      statistics: {
        health: 7,
      },
    },
    baseType: '50mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP24-image3_2000.jpg?v=1790777175&width=1000',
    imageFocus: {
      x: 28.4,
      y: 42.9,
      zoom: 1.76,
    },
    expansion: 'MCP24',
  },
  {
    index: 'jack-olantern',
    name: "Jack O'Lantern",
    alias: 'Jack',
    statistics: {
      health: 6,
      speed: 'M',
      height: 2,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Criminal Syndicate'],
    attacks: [
      {
        name: 'Blotter Butterscotch Bombs',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains 1 power.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
      {
        name: 'Scythe and Sickle and Flame',
        range: 'A2',
        damage: 7,
        cost: 4,
        type: 'Mystic',
        desc: [
          'After all attacks generated by this attack have been resolved, Place this character within Range 2 of its current position.',
          "[Wildcard] Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Pierce',
            text: "Pierce: Change 1 of the defender's [Crit], [Wildcard], or [Block] results to a Blank.",
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Behold, My Broomstick!',
        type: 'Active',
        cost: 3,
        text: 'All other characters within Range 1 gain the Incinerate special condition. Then Place this character within Range 3 of its current position. This superpower can be used only once per Turn.',
      },
      {
        name: 'Devil Dolls',
        type: 'Active',
        cost: 3,
        text: 'Choose an enemy character within Range 3. Advance the chosen character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Trick or Treat',
        type: 'Reactive',
        cost: 3,
        text: 'When an enemy character ends an Advance or is Placed within Range 4 of this character, this character may use this superpower. Choose an interactive terrain feature of Size 3 or less within Range 2 of that enemy character. Destroy the chosen terrain feature. That enemy character suffers a collision as if the chosen terrain feature had collided with it.',
      },
      {
        name: 'Flight, Immunity [Incinerate]',
        type: 'Passive',
      },
    ],
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP24-image3_2000.jpg?v=1790777175&width=1000',
    imageFocus: {
      x: 65.8,
      y: 25.9,
      zoom: 2.17,
    },
    expansion: 'MCP24',
  },
  {
    index: 'the-orb',
    name: 'The Orb',
    alias: 'Orb',
    statistics: {
      health: 6,
      speed: 'M',
      height: 3,
      points: 3,
    },
    defence: {
      physical: 3,
      energy: 3,
      mystic: 4,
    },

    affiliation: ['Cabal', 'Criminal Syndicate'],
    attacks: [
      {
        name: 'Evil Eye',
        range: 3,
        damage: 5,
        cost: 0,
        type: 'Mystic',
        desc: [
          'After this attack is resolved, this character gains power equal to the damage dealt.',
          '[Wildcard] Hex: After this attack is resolved, the defender gains the Hex special condition.',
        ],
        special: [
          {
            wildcardcost: '1',
            skullcost: '',
            critcost: '',
            keyword: 'Hex',
            text: 'Hex: After this attack is resolved, the defender gains the Hex special condition.',
          },
        ],
      },
      {
        name: 'Eye Way or the Highway',
        range: 'B4',
        damage: 7,
        cost: 5,
        type: 'Mystic',
        desc: [
          'After all attacks generated by this attack have been resolved, this character may Advance Medium.',
          '[Wildcard] [Wildcard] Stagger: After each attack is resolved, the defender gains the Stagger special condition.',
        ],
        special: [
          {
            wildcardcost: '2',
            skullcost: '',
            critcost: '',
            keyword: 'Stagger',
            text: 'Stagger: After each attack is resolved, the defender gains the Stagger special condition.',
          },
        ],
      },
    ],
    superpowers: [
      {
        name: 'Eye Speed Chase',
        type: 'Active',
        cost: 3,
        text: 'Throw this character Short. This superpower can be used only once per Turn.',
      },
      {
        name: 'Eye See You!',
        type: 'Reactive',
        cost: 2,
        text: 'When this character is attacking, defending, or dodging, during the Modify Dice step, this character may use this superpower. This character rerolls all of its dice. Alternatively, when this character rolls dice for a Crisis Card or Team Tactic Card, this character may use this superpower. This character rerolls all of its dice.',
      },
      {
        name: 'Archnemesis (Ghost Rider)',
        type: 'Passive',
        text: "When attacking Ghost Rider, this character can modify or reroll [Failure] results and may reroll any number of attack dice. Additionally, at the start of this character's Activation, if there is a non-Dazed enemy Ghost Rider within Range 3 of this character, this character's first action must be an attack action targeting that Ghost Rider, if possible.",
      },
      {
        name: 'Wall Crawler',
        type: 'Passive',
      },
    ],
    baseType: '65mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP24-image3_2000.jpg?v=1790777175&width=1000',
    imageFocus: {
      x: 65.7,
      y: 70.6,
      zoom: 1.96,
    },
    expansion: 'MCP24',
  },
  {
    index: 'hulkling',
    name: 'Hulkling',
    alias: '',
    statistics: {
      health: null,
      speed: null,
      height: null,
      points: null,
    },
    defence: {
      physical: null,
      energy: null,
      mystic: null,
    },

    affiliation: ['Young Avengers'],
    attacks: [],
    superpowers: [],
    baseType: '50mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP25-image3_2000.jpg?v=1793210032&width=1000',
    imageFocus: {
      x: 35.8,
      y: 47.3,
      zoom: 1.42,
    },
    expansion: 'MCP25',
    dataStatus: 'stub',
  },
  {
    index: 'speed',
    name: 'Speed',
    alias: '',
    statistics: {
      health: null,
      speed: null,
      height: null,
      points: null,
    },
    defence: {
      physical: null,
      energy: null,
      mystic: null,
    },

    affiliation: ['Young Avengers'],
    attacks: [],
    superpowers: [],
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP25-image3_2000.jpg?v=1793210032&width=1000',
    imageFocus: {
      x: 77.6,
      y: 21.4,
      zoom: 2.63,
    },
    expansion: 'MCP25',
    dataStatus: 'stub',
  },
  {
    index: 'wiccan',
    name: 'Wiccan',
    alias: '',
    statistics: {
      health: null,
      speed: null,
      height: null,
      points: null,
    },
    defence: {
      physical: null,
      energy: null,
      mystic: null,
    },

    affiliation: ['Young Avengers'],
    attacks: [],
    superpowers: [],
    baseType: '35mm',
    image: 'https://cdn.shopify.com/s/files/1/0694/1402/7563/files/MCP25-image3_2000.jpg?v=1793210032&width=1000',
    imageFocus: {
      x: 68.4,
      y: 70.3,
      zoom: 1.88,
    },
    expansion: 'MCP25',
    dataStatus: 'stub',
  },
]

const mine = new Map(collection.map((c) => [c.index, c]))

/** The characters with my collection joined on. One missing from the collection counts as not owned. */
const characters: Character[] = cards.map((c) => ({
  ...c,
  painted: mine.get(c.index)?.painted ?? 'no',
  owned: mine.get(c.index)?.owned ?? 'no',
}))

export default characters
