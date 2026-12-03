// Profiles and signed axis mapping from the supplied historical archetype guide.
const archetypes = [
  {
    "id": 1,
    "name": "Cicero",
    "title": "The Aristocratic Republican",
    "image": "images/archetypes/1.png",
    "description": "You regard inherited institutions, constitutional order and legitimate authority as possessing significance beyond the individuals who exercise political power. You believe that republican liberty is compatible with social hierarchy and that equality of political standing is not an indispensable principle of republicanism. You attach intrinsic value to historical continuity, civic tradition and the supremacy of law over personal authority.",
    "mapping": [
      1,
      2,
      2,
      null,
      2,
      null,
      1,
      null,
      null,
      2
    ],
    "required": [
      2,
      10
    ]
  },
  {
    "id": 2,
    "name": "Julius Caesar",
    "primaryMinimums": { "1": 0.1, "9": 0 },
    "rankingMultipliers": { "1": 1.4 },
    "title": "The Caesarist",
    "image": "images/archetypes/2.png",
    "description": "You regard exceptional individuals and their political will as among the principal forces shaping history. You believe that established laws, institutions and inherited political arrangements possess no unconditional authority over the demands of historical circumstances. You place particular significance on unified political authority, decisive leadership and the capacity of individuals to transform the political order.",
    "mapping": [
      -2,
      -2,
      -1,
      null,
      null,
      null,
      null,
      null,
      1,
      -2
    ],
    "required": []
  },
  {
    "id": 3,
    "name": "Cecil Rhodes",
    "title": "The Civilizational Imperialist",
    "image": "images/archetypes/3.png",
    "description": "You interpret history through distinctions in the development, standing and historical significance of different civilizations. You do not regard the political sovereignty of every people or society as an unconditional principle and attach historical significance to imperial expansion and consolidation. You view hierarchy as a fundamental feature of relations both within societies and between civilizations.",
    "mapping": [
      -1,
      null,
      null,
      2,
      2,
      null,
      null,
      -1,
      2,
      null
    ],
    "required": []
  },
  {
    "id": 4,
    "name": "Ibn Khaldun",
    "title": "The Civilizational Structuralist",
    "image": "images/archetypes/4.png",
    "description": "You regard the rise, transformation and decline of civilizations as manifestations of deeper historical forces rather than isolated events or individual achievements. You understand political authority and social organization primarily through collective solidarity, material circumstances and recurring struggles for power. You believe that historical societies must be interpreted within their own circumstances and through the underlying processes that govern their development.",
    "mapping": [
      null,
      1,
      null,
      null,
      null,
      -2,
      -2,
      2,
      null,
      null
    ],
    "required": []
  },
  {
    "id": 5,
    "name": "Rosa Luxemburg",
    "title": "The Revolutionary Internationalist",
    "image": "images/archetypes/5.png",
    "description": "You regard human equality and emancipation from entrenched social hierarchies as fundamental historical ideals that transcend national and civilizational boundaries. You believe that inherited political and economic arrangements possess no intrinsic claim to preservation when they perpetuate domination and inequality. You understand fundamental social transformation as an expression of collective human agency rather than the achievement of exceptional rulers or centralized political authority.",
    "mapping": [
      null,
      null,
      -2,
      -2,
      -2,
      -1,
      1,
      1,
      -1,
      null
    ],
    "required": [
      -3,
      -4,
      -5,
      -9
    ]
  },
  {
    "id": 6,
    "name": "Lee Kuan Yew",
    "title": "The Technocratic Statist",
    "image": "images/archetypes/6.png",
    "description": "You regard coherent statehood, enduring institutions and distinctions in authority founded upon merit as fundamental elements of political organization. You believe that collective needs and concrete historical realities take precedence over unconditional adherence to abstract doctrines or established procedures. You reject the assumption that every society must conform to identical political, moral and cultural arrangements.",
    "mapping": [
      -2,
      2,
      null,
      null,
      2,
      null,
      -1,
      1,
      -1,
      -2
    ],
    "required": [
      2,
      -10
    ]
  },
  {
    "id": 7,
    "name": "Michel de Montaigne",
    "title": "The Skeptical Humanist",
    "image": "images/archetypes/7.png",
    "description": "You resist the idea that history can be understood through a single overriding principle, moral doctrine or conception of human society. You recognize competing historical perspectives without necessarily granting any one of them unconditional supremacy. You regard intellectual independence, openness to contradiction and the willingness to reconsider established convictions as fundamental virtues in understanding history.",
    "mapping": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "required": []
  },
  {
    "id": 8,
    "name": "Robert Schuman",
    "title": "The Christian Humanist",
    "image": "images/archetypes/8.png",
    "description": "You regard human equality, historical continuity and institutional legitimacy as complementary rather than competing fundamental values. You believe that universal moral principles and human solidarity can coexist with distinctive national identities and inherited cultural traditions. You reject the assumption that political emancipation and historical development necessarily require a repudiation of the past.",
    "mapping": [
      null,
      2,
      2,
      null,
      -2,
      null,
      2,
      -1,
      null,
      1
    ],
    "required": []
  },
  {
    "id": 9,
    "name": "Joseph Stalin",
    "title": "The Revolutionary Autocrat",
    "image": "images/archetypes/9.png",
    "description": "You regard socioeconomic equality and fundamental social transformation as historical ideals without necessarily extending these principles to the distribution of political authority. You do not consider centralized leadership, imperial consolidation and egalitarian social objectives inherently incompatible. You believe that collective ideological objectives and historical necessities may take precedence over established legal arrangements and the political autonomy of individual societies.",
    "mapping": [
      -2,
      -2,
      -1,
      null,
      -2,
      -1,
      null,
      1,
      2,
      -1
    ],
    "required": [
      -1,
      -2,
      -5,
      9
    ]
  },
  {
    "id": 10,
    "name": "Thomas Jefferson",
    "title": "The Enlightenment Republican",
    "image": "images/archetypes/10.png",
    "description": "You regard political autonomy, decentralized authority and individual liberty as fundamental values in themselves. You believe that political institutions derive their legitimacy from the consent of the living rather than the authority of preceding generations. You regard the transformation of inherited political arrangements in accordance with universal principles of human freedom as an inherent right of societies.",
    "mapping": [
      2,
      1,
      -2,
      null,
      -1,
      null,
      2,
      -1,
      null,
      1
    ],
    "required": [
      1
    ]
  }
];

// Map positive-pole percentages to a signed scale with zero at the midpoint.
export function matchArchetype(profile, substantiveAnswers) {
  const positions = profile.map(axis => (axis.positive - 50) / 50);
  const midpoint = archetypes.find(archetype => archetype.mapping.every(weight => weight === 0));
  if (substantiveAnswers >= 35 && profile.every(axis => axis.positive >= 35 && axis.positive <= 65)) {
    return midpoint;
  }

  let best = null;
  let bestAgreement = 0;
  for (const archetype of archetypes) {
    if (archetype === midpoint) continue;
    if (!archetype.required.every(pole => Math.sign(pole) * positions[Math.abs(pole) - 1] > 0)) continue;
    // Secondary agreement cannot offset disagreement on a defining pole.
    const defining = archetype.mapping.flatMap((weight, i) =>
      Math.abs(weight) === 2 ? [{ index: i, agreement: Math.sign(weight) * positions[i] }] : []);
    const eligible = defining.every(({ index, agreement }) => {
      const minimum = archetype.primaryMinimums?.[index];
      return minimum === undefined ? agreement > 0 : agreement >= minimum;
    });
    if (!eligible || !defining.some(({ agreement }) => agreement > 0.1)) continue;
    let agreement = 0;
    let totalWeight = 0;
    archetype.mapping.forEach((weight, i) => {
      if (weight === null) return;
      const rankedWeight = weight * (archetype.rankingMultipliers?.[i] ?? 1);
      agreement += rankedWeight * positions[i];
      totalWeight += Math.abs(rankedWeight);
    });
    const weightedAgreement = agreement / totalWeight;
    if (weightedAgreement > bestAgreement) {
      bestAgreement = weightedAgreement;
      best = archetype;
    }
  }
  return best;
}
