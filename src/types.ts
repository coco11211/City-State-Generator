export interface City {
  id: string;
  name: string;
  population: number;
  area: number; // in km²
  founded: number; // year
  districts: District[];
  governance: Governance;
  economy: Economy;
  laws: LawSystem;
  crime: CrimeSystem;
  climate: Climate;
  geography: Geography;
}

export interface District {
  id: string;
  name: string;
  type: 'residential' | 'commercial' | 'industrial' | 'government' | 'recreational';
  population: number;
  area: number;
  buildings: Building[];
  averageIncome: number;
  crimeRate: number;
  infrastructureQuality: number;
  x: number;
  y: number;
}

export interface Building {
  id: string;
  name: string;
  type: string;
  floors: number;
  capacity: number;
  value: number;
  yearBuilt: number;
}

export interface Governance {
  type: 'democracy' | 'oligarchy' | 'technocracy' | 'corporatocracy' | 'autocracy';
  leader: Leader;
  councilMembers: Leader[];
  factions: Faction[];
  policies: Policy[];
  approvalRating: number;
  corruption: number;
  stability: number;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  age: number;
  faction: string | null;
  approvalRating: number;
  yearsInOffice: number;
  traits: string[];
  background: string;
}

export interface Faction {
  id: string;
  name: string;
  ideology: string;
  influence: number;
  members: number;
  goals: string[];
  color: string;
}

export interface Policy {
  id: string;
  name: string;
  category: 'economic' | 'social' | 'security' | 'environmental' | 'infrastructure';
  description: string;
  effects: { [key: string]: number };
  supportLevel: number;
  enactedYear: number;
}

export interface Economy {
  gdp: number;
  gdpPerCapita: number;
  gdpGrowth: number;
  unemployment: number;
  inflation: number;
  mainIndustries: Industry[];
  businesses: Business[];
  taxRate: number;
  publicBudget: Budget;
  tradeBalance: number;
  wealthDistribution: WealthDistribution;
}

export interface Industry {
  name: string;
  sector: 'primary' | 'secondary' | 'tertiary';
  contribution: number; // % of GDP
  employees: number;
  growth: number;
}

export interface Business {
  id: string;
  name: string;
  type: string;
  employees: number;
  revenue: number;
  districtId: string;
}

export interface Budget {
  total: number;
  education: number;
  healthcare: number;
  infrastructure: number;
  security: number;
  welfare: number;
  administration: number;
}

export interface WealthDistribution {
  giniCoefficient: number;
  top1Percent: number;
  top10Percent: number;
  middle40Percent: number;
  bottom50Percent: number;
}

export interface LawSystem {
  constitution: string;
  legalCode: LegalCode;
  lawEnforcement: LawEnforcement;
  judicialSystem: JudicialSystem;
  activeLaws: Law[];
  recentCases: LegalCase[];
}

export interface LegalCode {
  type: 'common' | 'civil' | 'religious' | 'customary' | 'mixed';
  principles: string[];
  freedoms: string[];
  restrictions: string[];
}

export interface LawEnforcement {
  policeForce: number;
  prisons: number;
  prisonPopulation: number;
  effectiveness: number;
  brutality: number;
  funding: number;
}

export interface JudicialSystem {
  courts: number;
  judges: number;
  caseBacklog: number;
  convictionRate: number;
  fairness: number;
}

export interface Law {
  id: string;
  name: string;
  category: 'criminal' | 'civil' | 'commercial' | 'constitutional' | 'administrative';
  description: string;
  penalty: string;
  enforcement: number;
  popularity: number;
  enactedYear: number;
}

export interface LegalCase {
  id: string;
  type: string;
  status: 'ongoing' | 'resolved' | 'appealed';
  verdict: string | null;
  year: number;
}

export interface CrimeSystem {
  overallCrimeRate: number; // per 1000 people
  crimesByType: CrimeStats;
  criminalOrganizations: CriminalOrganization[];
  investigations: Investigation[];
  trends: CrimeTrend[];
  hotspots: string[]; // district IDs
}

export interface CrimeStats {
  theft: number;
  assault: number;
  murder: number;
  fraud: number;
  cyberCrime: number;
  organizedCrime: number;
  drugTrafficking: number;
  corruption: number;
}

export interface CriminalOrganization {
  id: string;
  name: string;
  type: 'gang' | 'cartel' | 'mafia' | 'syndicate' | 'terrorist';
  members: number;
  influence: number;
  activities: string[];
  territory: string[]; // district IDs
  leader: string;
  threat: number;
}

export interface Investigation {
  id: string;
  type: string;
  status: 'active' | 'cold' | 'solved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  suspects: number;
  progress: number;
}

export interface CrimeTrend {
  type: string;
  change: number; // percentage change
  period: string;
}

export interface Climate {
  type: 'tropical' | 'arid' | 'temperate' | 'continental' | 'polar';
  averageTemp: number;
  rainfall: number;
  seasons: string[];
}

export interface Geography {
  terrain: 'coastal' | 'mountainous' | 'plains' | 'valley' | 'island';
  elevation: number;
  waterBodies: string[];
  naturalResources: string[];
}
