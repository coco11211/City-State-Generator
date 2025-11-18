// Procedural name generation
const prefixes = [
  'New', 'Port', 'Saint', 'Mount', 'Fort', 'Lake', 'River', 'West', 'East', 'North', 'South',
  'Royal', 'Grand', 'High', 'Neo', 'Nova', 'Old', 'Upper', 'Lower'
];

const roots = [
  'Haven', 'Bridge', 'Field', 'Wood', 'Stone', 'Ford', 'Dale', 'Hill', 'Vale', 'Bay',
  'Chester', 'Minster', 'Borough', 'Ville', 'Ton', 'Burg', 'Polis', 'City', 'Port', 'Falls',
  'Springs', 'Lakes', 'Ridge', 'View', 'Side', 'Land', 'Meadow', 'Grove', 'Crest', 'Peak'
];

const suffixes = [
  'ville', 'ton', 'burg', 'city', 'polis', 'port', 'ford', 'ham', 'shire', 'dale',
  'field', 'wood', 'stone', 'mont', 'view', 'side', 'land', 'worth', 'by', 'thorpe'
];

const singleNames = [
  'Alexandria', 'Arcadia', 'Atlantis', 'Aurora', 'Avalon', 'Babylon', 'Camelot', 'Cascadia',
  'Elysium', 'Euphoria', 'Genesis', 'Harmony', 'Meridian', 'Nexus', 'Olympus', 'Paradiso',
  'Phoenix', 'Quantum', 'Renaissance', 'Sanctuary', 'Solaris', 'Utopia', 'Valhalla', 'Zenith'
];

const personNames = [
  'Victoria', 'Alexander', 'Elizabeth', 'Constantine', 'Adelaide', 'Frederick', 'Charlotte',
  'Wellington', 'Madison', 'Jefferson', 'Lincoln', 'Washington', 'Franklin', 'Harrison'
];

export function generateCityName(seed: number): string {
  const rand = seededRandom(seed);
  const style = Math.floor(rand() * 5);

  switch (style) {
    case 0:
      // Prefix + Root
      return pickRandom(prefixes, rand) + ' ' + pickRandom(roots, rand);
    case 1:
      // Root + Suffix
      return pickRandom(roots, rand) + pickRandom(suffixes, rand);
    case 2:
      // Single Name
      return pickRandom(singleNames, rand);
    case 3:
      // Person Name + Suffix
      return pickRandom(personNames, rand) + pickRandom(suffixes, rand);
    default:
      // Prefix + Root + Suffix
      return pickRandom(prefixes, rand) + pickRandom(roots, rand).toLowerCase() + pickRandom(suffixes, rand);
  }
}

export function generatePersonName(seed: number): string {
  const firstNames = [
    'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
    'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
    'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
    'Matthew', 'Margaret', 'Anthony', 'Betty', 'Donald', 'Sandra', 'Marcus', 'Ashley',
    'Steven', 'Dorothy', 'Paul', 'Kimberly', 'Andrew', 'Emily', 'Joshua', 'Donna',
    'Alexander', 'Michelle', 'Raymond', 'Carol', 'Gregory', 'Amanda', 'Frank', 'Melissa',
    'Samuel', 'Deborah', 'Benjamin', 'Stephanie', 'Victor', 'Rebecca', 'Harold', 'Laura'
  ];

  const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
    'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
    'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris',
    'Clark', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright',
    'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson',
    'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts', 'Turner'
  ];

  const rand = seededRandom(seed);
  return pickRandom(firstNames, rand) + ' ' + pickRandom(lastNames, rand);
}

export function generateDistrictName(type: string, seed: number): string {
  const rand = seededRandom(seed);

  const districtPrefixes: { [key: string]: string[] } = {
    residential: ['Pleasant', 'Garden', 'Park', 'Maple', 'Oak', 'Elm', 'Cedar', 'Hillside', 'Riverside', 'Lakeside'],
    commercial: ['Downtown', 'Market', 'Trade', 'Commerce', 'Exchange', 'Plaza', 'Central', 'Business', 'Metro'],
    industrial: ['Factory', 'Mill', 'Works', 'Industrial', 'Manufacturing', 'Production', 'Ironworks', 'Forge'],
    government: ['Capital', 'Federal', 'Government', 'Municipal', 'Civic', 'Administrative', 'Parliament'],
    recreational: ['Park', 'Green', 'Garden', 'Leisure', 'Cultural', 'Arts', 'Entertainment', 'Heritage']
  };

  const prefix = pickRandom(districtPrefixes[type] || districtPrefixes.residential, rand);
  const suffix = pickRandom(['District', 'Quarter', 'Area', 'Zone', 'Sector', 'Heights', 'Grove', 'Park'], rand);

  return `${prefix} ${suffix}`;
}

export function generateBusinessName(type: string, seed: number): string {
  const rand = seededRandom(seed);

  const prefixes = [
    'Global', 'United', 'Premier', 'Elite', 'Prime', 'Royal', 'Crown', 'Imperial',
    'Metropolitan', 'Continental', 'Apex', 'Zenith', 'Omega', 'Alpha', 'Delta'
  ];

  const suffixes = [
    'Corp', 'Industries', 'Group', 'Holdings', 'Enterprises', 'Solutions', 'Systems',
    'Technologies', 'Services', 'Partners', 'Associates', 'Ventures', 'Company', 'Ltd'
  ];

  return `${pickRandom(prefixes, rand)} ${pickRandom(suffixes, rand)}`;
}

export function generateOrganizationName(type: string, seed: number): string {
  const rand = seededRandom(seed);

  if (type === 'gang') {
    const names = ['Street', 'Block', 'Hood', 'Corner', 'Alley'];
    const adjectives = ['Crimson', 'Shadow', 'Iron', 'Steel', 'Dark', 'Red', 'Black', 'Silver'];
    return `${pickRandom(adjectives, rand)} ${pickRandom(names, rand)} ${pickRandom(['Boys', 'Crew', 'Gang', 'Posse'], rand)}`;
  } else if (type === 'cartel') {
    const names = ['Syndicate', 'Cartel', 'Organization', 'Network', 'Ring'];
    return `The ${pickRandom(names, rand)}`;
  } else {
    const names = ['Family', 'Clan', 'Brotherhood', 'Society', 'Order', 'Circle'];
    return `The ${pickRandom(names, rand)}`;
  }
}

function pickRandom<T>(array: T[], rand: () => number): T {
  return array[Math.floor(rand() * array.length)];
}

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}
