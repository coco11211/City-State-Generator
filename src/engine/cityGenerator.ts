import type {
  City, District, Building, Governance, Economy, LawSystem, CrimeSystem,
  Climate, Geography, Leader, Faction, Policy, Industry, Business, Budget,
  WealthDistribution, LegalCode, LawEnforcement, JudicialSystem, Law, LegalCase,
  CrimeStats, CriminalOrganization, Investigation, CrimeTrend
} from '../types';
import {
  generateCityName, generatePersonName, generateDistrictName,
  generateBusinessName, generateOrganizationName
} from './nameGenerator';

export class CityGenerator {
  private seed: number;
  private rand: () => number;

  constructor(seed?: number) {
    this.seed = seed || Date.now();
    this.rand = this.seededRandom(this.seed);
  }

  private seededRandom(seed: number) {
    let state = seed;
    return () => {
      state = (state * 9301 + 49297) % 233280;
      return state / 233280;
    };
  }

  private randomInt(min: number, max: number): number {
    return Math.floor(this.rand() * (max - min + 1)) + min;
  }

  private randomFloat(min: number, max: number): number {
    return this.rand() * (max - min) + min;
  }

  private pickRandom<T>(array: T[]): T {
    return array[Math.floor(this.rand() * array.length)];
  }

  generateCity(): City {
    const name = generateCityName(this.seed);
    const population = this.randomInt(100000, 10000000);
    const area = this.randomInt(50, 2000);
    const founded = this.randomInt(1500, 2000);

    const geography = this.generateGeography();
    const climate = this.generateClimate(geography);
    const districts = this.generateDistricts(population, area);
    const governance = this.generateGovernance();
    const economy = this.generateEconomy(population, districts, governance);
    const laws = this.generateLawSystem(governance);
    const crime = this.generateCrimeSystem(population, districts, laws, economy);

    return {
      id: `city_${this.seed}`,
      name,
      population,
      area,
      founded,
      districts,
      governance,
      economy,
      laws,
      crime,
      climate,
      geography,
    };
  }

  private generateGeography(): Geography {
    const terrainTypes = ['coastal', 'mountainous', 'plains', 'valley', 'island'] as const;
    const terrain = this.pickRandom([...terrainTypes]);

    const waterBodies: string[] = [];
    if (terrain === 'coastal' || terrain === 'island') {
      waterBodies.push('Ocean');
    }
    if (this.rand() > 0.5) {
      waterBodies.push('River');
    }
    if (this.rand() > 0.7) {
      waterBodies.push('Lake');
    }

    const resourcePool = [
      'Iron', 'Coal', 'Oil', 'Natural Gas', 'Timber', 'Fertile Soil',
      'Copper', 'Gold', 'Silver', 'Rare Earth Metals', 'Limestone', 'Granite'
    ];
    const numResources = this.randomInt(2, 5);
    const naturalResources = Array(numResources)
      .fill(0)
      .map(() => this.pickRandom(resourcePool))
      .filter((v, i, a) => a.indexOf(v) === i);

    return {
      terrain,
      elevation: this.randomInt(0, 1500),
      waterBodies,
      naturalResources,
    };
  }

  private generateClimate(geography: Geography): Climate {
    const types = ['tropical', 'arid', 'temperate', 'continental', 'polar'] as const;
    const type = this.pickRandom([...types]);

    const tempRanges: { [key: string]: [number, number] } = {
      tropical: [20, 30],
      arid: [15, 35],
      temperate: [5, 20],
      continental: [-5, 25],
      polar: [-20, 5],
    };

    const [minTemp, maxTemp] = tempRanges[type];
    const averageTemp = this.randomFloat(minTemp, maxTemp);

    const rainfallRanges: { [key: string]: [number, number] } = {
      tropical: [1500, 3000],
      arid: [100, 500],
      temperate: [500, 1500],
      continental: [300, 800],
      polar: [100, 400],
    };

    const [minRain, maxRain] = rainfallRanges[type];
    const rainfall = this.randomFloat(minRain, maxRain);

    const seasonSets: { [key: string]: string[] } = {
      tropical: ['Wet Season', 'Dry Season'],
      arid: ['Hot Season', 'Cool Season'],
      temperate: ['Spring', 'Summer', 'Fall', 'Winter'],
      continental: ['Spring', 'Summer', 'Fall', 'Winter'],
      polar: ['Summer', 'Winter'],
    };

    return {
      type,
      averageTemp: Math.round(averageTemp * 10) / 10,
      rainfall: Math.round(rainfall),
      seasons: seasonSets[type],
    };
  }

  private generateDistricts(population: number, area: number): District[] {
    const numDistricts = this.randomInt(5, 15);
    const districts: District[] = [];

    const types: Array<'residential' | 'commercial' | 'industrial' | 'government' | 'recreational'> = [
      'residential', 'commercial', 'industrial', 'government', 'recreational'
    ];

    // Ensure at least one of each type
    const mandatoryTypes = [...types];
    const remainingSlots = numDistricts - mandatoryTypes.length;

    // Add additional random districts
    for (let i = 0; i < remainingSlots; i++) {
      mandatoryTypes.push(this.pickRandom(types));
    }

    let remainingPopulation = population;
    let remainingArea = area;

    for (let i = 0; i < numDistricts; i++) {
      const type = mandatoryTypes[i];
      const isLast = i === numDistricts - 1;

      const popShare = isLast ? 1 : this.randomFloat(0.05, 0.2);
      const districtPop = Math.floor(remainingPopulation * popShare);
      remainingPopulation -= districtPop;

      const areaShare = isLast ? 1 : this.randomFloat(0.05, 0.2);
      const districtArea = remainingArea * areaShare;
      remainingArea -= districtArea;

      const buildings = this.generateBuildings(type, districtPop, districtArea);

      const avgIncomeMultiplier = type === 'commercial' ? 1.5 :
        type === 'government' ? 1.3 :
        type === 'industrial' ? 0.9 :
        type === 'recreational' ? 1.1 : 1.0;

      districts.push({
        id: `district_${i}`,
        name: generateDistrictName(type, this.seed + i),
        type,
        population: districtPop,
        area: Math.round(districtArea * 10) / 10,
        buildings,
        averageIncome: Math.round(this.randomInt(30000, 100000) * avgIncomeMultiplier),
        crimeRate: this.randomFloat(5, 50),
        infrastructureQuality: this.randomFloat(0.5, 1.0),
        x: this.randomFloat(0, 100),
        y: this.randomFloat(0, 100),
      });
    }

    return districts;
  }

  private generateBuildings(districtType: string, population: number, area: number): Building[] {
    const density = population / area;
    const numBuildings = Math.max(5, Math.min(100, Math.floor(density * this.randomFloat(0.01, 0.03))));

    const buildingTypes: { [key: string]: string[] } = {
      residential: ['Apartment Complex', 'Condominium', 'Single Family Home', 'Townhouse', 'High-Rise'],
      commercial: ['Office Building', 'Shopping Mall', 'Retail Store', 'Restaurant', 'Hotel', 'Bank'],
      industrial: ['Factory', 'Warehouse', 'Processing Plant', 'Manufacturing Facility', 'Distribution Center'],
      government: ['City Hall', 'Police Station', 'Courthouse', 'Library', 'Post Office', 'DMV'],
      recreational: ['Park', 'Museum', 'Theater', 'Sports Complex', 'Community Center', 'Zoo']
    };

    const types = buildingTypes[districtType] || buildingTypes.residential;
    const buildings: Building[] = [];

    for (let i = 0; i < numBuildings; i++) {
      const type = this.pickRandom(types);
      const floors = this.randomInt(1, districtType === 'commercial' ? 40 : 10);
      const capacity = floors * this.randomInt(50, 500);

      buildings.push({
        id: `building_${i}`,
        name: `${type} ${i + 1}`,
        type,
        floors,
        capacity,
        value: this.randomInt(500000, 50000000),
        yearBuilt: this.randomInt(1950, 2024),
      });
    }

    return buildings;
  }

  private generateGovernance(): Governance {
    const types = ['democracy', 'oligarchy', 'technocracy', 'corporatocracy', 'autocracy'] as const;
    const type = this.pickRandom([...types]);

    const leader = this.generateLeader('Mayor', null);
    const numCouncil = this.randomInt(5, 15);
    const councilMembers = Array(numCouncil).fill(0).map((_, i) =>
      this.generateLeader('Council Member', null)
    );

    const factions = this.generateFactions();
    const policies = this.generatePolicies();

    return {
      type,
      leader,
      councilMembers,
      factions,
      policies,
      approvalRating: this.randomFloat(0.3, 0.8),
      corruption: this.randomFloat(0.1, 0.7),
      stability: this.randomFloat(0.5, 0.95),
    };
  }

  private generateLeader(role: string, factionId: string | null): Leader {
    const traits = [
      'Charismatic', 'Corrupt', 'Reformist', 'Conservative', 'Progressive',
      'Authoritarian', 'Populist', 'Technocrat', 'Idealist', 'Pragmatist',
      'Hawkish', 'Dovish', 'Economically Liberal', 'Socially Conservative'
    ];

    const backgrounds = [
      'Former Business Executive', 'Career Politician', 'Military Veteran',
      'Academic', 'Activist', 'Lawyer', 'Engineer', 'Economist'
    ];

    return {
      id: `leader_${this.randomInt(1000, 9999)}`,
      name: generatePersonName(this.seed + this.randomInt(0, 10000)),
      role,
      age: this.randomInt(35, 75),
      faction: factionId,
      approvalRating: this.randomFloat(0.2, 0.9),
      yearsInOffice: this.randomInt(0, 20),
      traits: Array(this.randomInt(2, 4)).fill(0).map(() => this.pickRandom(traits)),
      background: this.pickRandom(backgrounds),
    };
  }

  private generateFactions(): Faction[] {
    const ideologies = [
      'Progressive', 'Conservative', 'Socialist', 'Libertarian', 'Centrist',
      'Environmentalist', 'Nationalist', 'Globalist', 'Technocratic', 'Populist'
    ];

    const colors = [
      '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e',
      '#14b8a6', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef'
    ];

    const numFactions = this.randomInt(3, 7);
    const factions: Faction[] = [];

    for (let i = 0; i < numFactions; i++) {
      const ideology = this.pickRandom(ideologies);
      const influence = this.randomFloat(0.05, 0.35);
      const members = Math.floor(influence * 10000);

      const goals = [
        'Increase public services',
        'Reduce taxes',
        'Improve infrastructure',
        'Fight corruption',
        'Enhance security',
        'Promote economic growth',
        'Protect environment',
        'Expand civil liberties',
        'Strengthen law enforcement'
      ];

      const numGoals = this.randomInt(2, 4);
      const factionGoals = Array(numGoals).fill(0).map(() => this.pickRandom(goals));

      factions.push({
        id: `faction_${i}`,
        name: `${ideology} Party`,
        ideology,
        influence,
        members,
        goals: factionGoals,
        color: colors[i % colors.length],
      });
    }

    return factions;
  }

  private generatePolicies(): Policy[] {
    const policyTemplates = [
      {
        category: 'economic' as const,
        names: ['Tax Reform Act', 'Free Trade Agreement', 'Economic Stimulus Package', 'Labor Rights Protection'],
        effects: { gdpGrowth: 0.02, unemployment: -0.01, approval: 0.05 }
      },
      {
        category: 'social' as const,
        names: ['Universal Healthcare', 'Education Reform', 'Housing Initiative', 'Social Welfare Expansion'],
        effects: { approval: 0.1, budget: -0.05, crime: -0.02 }
      },
      {
        category: 'security' as const,
        names: ['Police Expansion Act', 'Surveillance Program', 'Border Security Initiative', 'Anti-Terrorism Measures'],
        effects: { crime: -0.05, approval: -0.03, freedoms: -0.1 }
      },
      {
        category: 'environmental' as const,
        names: ['Clean Energy Act', 'Carbon Tax', 'Green Infrastructure Plan', 'Conservation Initiative'],
        effects: { approval: 0.05, gdpGrowth: -0.01, sustainability: 0.1 }
      },
      {
        category: 'infrastructure' as const,
        names: ['Transit Expansion', 'Road Modernization', 'Smart City Initiative', 'Public Works Program'],
        effects: { infrastructure: 0.1, gdpGrowth: 0.01, approval: 0.08 }
      }
    ];

    const numPolicies = this.randomInt(5, 12);
    const policies: Policy[] = [];

    for (let i = 0; i < numPolicies; i++) {
      const template = this.pickRandom(policyTemplates);
      const name = this.pickRandom(template.names);

      policies.push({
        id: `policy_${i}`,
        name,
        category: template.category,
        description: `A ${template.category} policy aimed at improving the city.`,
        effects: template.effects,
        supportLevel: this.randomFloat(0.3, 0.8),
        enactedYear: this.randomInt(2010, 2024),
      });
    }

    return policies;
  }

  private generateEconomy(population: number, districts: District[], governance: Governance): Economy {
    const gdpPerCapita = this.randomInt(20000, 100000);
    const gdp = Math.round((population * gdpPerCapita) / 1000000); // in millions

    const industries = this.generateIndustries();
    const businesses = this.generateBusinesses(districts, industries);

    const taxRate = this.randomFloat(0.15, 0.35);
    const publicBudget = this.generateBudget(gdp, taxRate);

    const wealthDistribution = this.generateWealthDistribution(governance.type);

    return {
      gdp,
      gdpPerCapita,
      gdpGrowth: this.randomFloat(-0.05, 0.08),
      unemployment: this.randomFloat(0.03, 0.15),
      inflation: this.randomFloat(0.01, 0.08),
      mainIndustries: industries,
      businesses,
      taxRate,
      publicBudget,
      tradeBalance: this.randomInt(-5000, 10000),
      wealthDistribution,
    };
  }

  private generateIndustries(): Industry[] {
    const industryTemplates = [
      { name: 'Technology', sector: 'tertiary' as const, baseContribution: 0.25 },
      { name: 'Finance', sector: 'tertiary' as const, baseContribution: 0.20 },
      { name: 'Manufacturing', sector: 'secondary' as const, baseContribution: 0.15 },
      { name: 'Healthcare', sector: 'tertiary' as const, baseContribution: 0.12 },
      { name: 'Retail', sector: 'tertiary' as const, baseContribution: 0.10 },
      { name: 'Construction', sector: 'secondary' as const, baseContribution: 0.08 },
      { name: 'Agriculture', sector: 'primary' as const, baseContribution: 0.05 },
      { name: 'Tourism', sector: 'tertiary' as const, baseContribution: 0.05 },
    ];

    const numIndustries = this.randomInt(4, 6);
    const selectedIndustries = [];
    const templates = [...industryTemplates].sort(() => this.rand() - 0.5).slice(0, numIndustries);

    let totalContribution = 0;
    for (const template of templates) {
      const contribution = template.baseContribution * this.randomFloat(0.8, 1.2);
      totalContribution += contribution;
      selectedIndustries.push({
        ...template,
        contribution,
        employees: this.randomInt(5000, 500000),
        growth: this.randomFloat(-0.03, 0.10),
      });
    }

    // Normalize to 100%
    return selectedIndustries.map(ind => ({
      ...ind,
      contribution: Math.round((ind.contribution / totalContribution) * 100) / 100,
    }));
  }

  private generateBusinesses(districts: District[], industries: Industry[]): Business[] {
    const numBusinesses = this.randomInt(20, 50);
    const businesses: Business[] = [];

    const commercialDistricts = districts.filter(d =>
      d.type === 'commercial' || d.type === 'industrial'
    );

    for (let i = 0; i < numBusinesses; i++) {
      const industry = this.pickRandom(industries);
      const district = this.pickRandom(commercialDistricts);

      businesses.push({
        id: `business_${i}`,
        name: generateBusinessName(industry.name, this.seed + i),
        type: industry.name,
        employees: this.randomInt(10, 5000),
        revenue: this.randomInt(1000000, 500000000),
        districtId: district.id,
      });
    }

    return businesses;
  }

  private generateBudget(gdp: number, taxRate: number): Budget {
    const total = Math.round(gdp * taxRate);

    // Random allocation percentages
    const education = this.randomFloat(0.15, 0.25);
    const healthcare = this.randomFloat(0.15, 0.25);
    const infrastructure = this.randomFloat(0.10, 0.20);
    const security = this.randomFloat(0.10, 0.20);
    const welfare = this.randomFloat(0.10, 0.20);
    const administration = 1 - (education + healthcare + infrastructure + security + welfare);

    return {
      total,
      education: Math.round(total * education),
      healthcare: Math.round(total * healthcare),
      infrastructure: Math.round(total * infrastructure),
      security: Math.round(total * security),
      welfare: Math.round(total * welfare),
      administration: Math.round(total * administration),
    };
  }

  private generateWealthDistribution(governanceType: string): WealthDistribution {
    // More equal in democracies, less in oligarchies
    const baseGini = governanceType === 'democracy' ? 0.35 :
                     governanceType === 'oligarchy' ? 0.55 :
                     governanceType === 'corporatocracy' ? 0.50 :
                     0.45;

    const giniCoefficient = baseGini + this.randomFloat(-0.05, 0.05);

    // Wealth distribution based on Gini
    const top1Percent = giniCoefficient * 0.4 + this.randomFloat(0, 0.1);
    const top10Percent = giniCoefficient * 0.7 + this.randomFloat(0, 0.1);
    const middle40Percent = 0.5 - (giniCoefficient * 0.3);
    const bottom50Percent = 1 - top10Percent - middle40Percent;

    return {
      giniCoefficient: Math.round(giniCoefficient * 100) / 100,
      top1Percent: Math.round(top1Percent * 100) / 100,
      top10Percent: Math.round(top10Percent * 100) / 100,
      middle40Percent: Math.round(middle40Percent * 100) / 100,
      bottom50Percent: Math.round(bottom50Percent * 100) / 100,
    };
  }

  private generateLawSystem(governance: Governance): LawSystem {
    const constitutionTemplates = [
      'We the People, in order to form a more perfect union...',
      'All citizens shall have equal rights and protections under the law...',
      'This constitution establishes the fundamental principles of governance...',
    ];

    const legalCode = this.generateLegalCode(governance.type);
    const lawEnforcement = this.generateLawEnforcement(governance.corruption);
    const judicialSystem = this.generateJudicialSystem(governance.corruption);
    const activeLaws = this.generateLaws();
    const recentCases = this.generateLegalCases();

    return {
      constitution: this.pickRandom(constitutionTemplates),
      legalCode,
      lawEnforcement,
      judicialSystem,
      activeLaws,
      recentCases,
    };
  }

  private generateLegalCode(governanceType: string): LegalCode {
    const types = ['common', 'civil', 'religious', 'customary', 'mixed'] as const;
    const type = this.pickRandom([...types]);

    const principles = [
      'Rule of Law', 'Separation of Powers', 'Due Process', 'Equal Protection',
      'Presumption of Innocence', 'Right to Fair Trial', 'Property Rights'
    ];

    const freedoms = [
      'Freedom of Speech', 'Freedom of Assembly', 'Freedom of Press',
      'Freedom of Religion', 'Right to Privacy', 'Right to Education'
    ];

    const restrictions = [
      'No incitement to violence', 'No hate speech', 'No defamation',
      'No obstruction of justice', 'No public disorder'
    ];

    const restrictiveness = governanceType === 'autocracy' ? 0.7 :
                           governanceType === 'democracy' ? 0.3 : 0.5;

    const numFreedoms = Math.floor(freedoms.length * (1 - restrictiveness));
    const selectedFreedoms = freedoms.slice(0, numFreedoms);

    return {
      type,
      principles: principles.slice(0, this.randomInt(4, 7)),
      freedoms: selectedFreedoms,
      restrictions: restrictions.slice(0, this.randomInt(3, 5)),
    };
  }

  private generateLawEnforcement(corruption: number): LawEnforcement {
    const policeForce = this.randomInt(1000, 50000);
    const prisons = this.randomInt(5, 30);
    const prisonPopulation = this.randomInt(500, 20000);

    return {
      policeForce,
      prisons,
      prisonPopulation,
      effectiveness: this.randomFloat(0.4, 0.9) * (1 - corruption * 0.5),
      brutality: corruption * this.randomFloat(0.3, 0.8),
      funding: this.randomInt(50000000, 500000000),
    };
  }

  private generateJudicialSystem(corruption: number): JudicialSystem {
    return {
      courts: this.randomInt(10, 100),
      judges: this.randomInt(50, 500),
      caseBacklog: this.randomInt(1000, 50000),
      convictionRate: this.randomFloat(0.5, 0.9),
      fairness: this.randomFloat(0.5, 0.95) * (1 - corruption * 0.4),
    };
  }

  private generateLaws(): Law[] {
    const lawTemplates = [
      { category: 'criminal' as const, name: 'Theft Prevention Act', penalty: '1-5 years imprisonment' },
      { category: 'criminal' as const, name: 'Violent Crime Act', penalty: '5-25 years imprisonment' },
      { category: 'criminal' as const, name: 'Drug Control Act', penalty: 'Fine or imprisonment' },
      { category: 'civil' as const, name: 'Contract Enforcement Law', penalty: 'Monetary damages' },
      { category: 'civil' as const, name: 'Property Rights Act', penalty: 'Restitution' },
      { category: 'commercial' as const, name: 'Consumer Protection Act', penalty: 'Fine and restitution' },
      { category: 'commercial' as const, name: 'Anti-Trust Law', penalty: 'Heavy fines' },
      { category: 'constitutional' as const, name: 'Rights Protection Act', penalty: 'Varies' },
      { category: 'administrative' as const, name: 'Zoning Regulations', penalty: 'Fine' },
    ];

    const numLaws = this.randomInt(15, 30);
    const laws: Law[] = [];

    for (let i = 0; i < numLaws; i++) {
      const template = this.pickRandom(lawTemplates);

      laws.push({
        id: `law_${i}`,
        name: template.name,
        category: template.category,
        description: `Legislation regarding ${template.category} matters.`,
        penalty: template.penalty,
        enforcement: this.randomFloat(0.4, 0.95),
        popularity: this.randomFloat(0.3, 0.9),
        enactedYear: this.randomInt(1980, 2024),
      });
    }

    return laws;
  }

  private generateLegalCases(): LegalCase[] {
    const caseTypes = [
      'Murder Trial', 'Theft Case', 'Fraud Investigation', 'Civil Suit',
      'Contract Dispute', 'Property Dispute', 'Assault Case', 'Drug Trafficking'
    ];

    const numCases = this.randomInt(10, 30);
    const cases: LegalCase[] = [];

    for (let i = 0; i < numCases; i++) {
      const status = this.pickRandom(['ongoing', 'resolved', 'appealed'] as const);
      const verdict = status === 'resolved' ?
        this.pickRandom(['Guilty', 'Not Guilty', 'Settled', 'Dismissed']) : null;

      cases.push({
        id: `case_${i}`,
        type: this.pickRandom(caseTypes),
        status,
        verdict,
        year: this.randomInt(2020, 2024),
      });
    }

    return cases;
  }

  private generateCrimeSystem(
    population: number,
    districts: District[],
    laws: LawSystem,
    economy: Economy
  ): CrimeSystem {
    const baseCrimeRate = (economy.unemployment * 50) +
                          (1 - laws.lawEnforcement.effectiveness) * 30 +
                          economy.wealthDistribution.giniCoefficient * 20;

    const overallCrimeRate = Math.max(5, Math.min(100, baseCrimeRate + this.randomFloat(-10, 10)));

    const crimesByType = this.generateCrimeStats(overallCrimeRate);
    const criminalOrganizations = this.generateCriminalOrganizations(districts);
    const investigations = this.generateInvestigations();
    const trends = this.generateCrimeTrends();

    const hotspots = districts
      .sort((a, b) => b.crimeRate - a.crimeRate)
      .slice(0, Math.min(3, districts.length))
      .map(d => d.id);

    return {
      overallCrimeRate,
      crimesByType,
      criminalOrganizations,
      investigations,
      trends,
      hotspots,
    };
  }

  private generateCrimeStats(overallRate: number): CrimeStats {
    const distribution = {
      theft: 0.35,
      assault: 0.20,
      murder: 0.03,
      fraud: 0.15,
      cyberCrime: 0.10,
      organizedCrime: 0.08,
      drugTrafficking: 0.06,
      corruption: 0.03,
    };

    return {
      theft: Math.round(overallRate * distribution.theft * 10) / 10,
      assault: Math.round(overallRate * distribution.assault * 10) / 10,
      murder: Math.round(overallRate * distribution.murder * 10) / 10,
      fraud: Math.round(overallRate * distribution.fraud * 10) / 10,
      cyberCrime: Math.round(overallRate * distribution.cyberCrime * 10) / 10,
      organizedCrime: Math.round(overallRate * distribution.organizedCrime * 10) / 10,
      drugTrafficking: Math.round(overallRate * distribution.drugTrafficking * 10) / 10,
      corruption: Math.round(overallRate * distribution.corruption * 10) / 10,
    };
  }

  private generateCriminalOrganizations(districts: District[]): CriminalOrganization[] {
    const numOrgs = this.randomInt(3, 8);
    const organizations: CriminalOrganization[] = [];

    const orgTypes = ['gang', 'cartel', 'mafia', 'syndicate', 'terrorist'] as const;
    const activities = [
      'Drug Trafficking', 'Weapons Smuggling', 'Human Trafficking', 'Extortion',
      'Money Laundering', 'Cybercrime', 'Robbery', 'Fraud', 'Racketeering'
    ];

    for (let i = 0; i < numOrgs; i++) {
      const type = this.pickRandom([...orgTypes]);
      const numTerritories = this.randomInt(1, 4);
      const territory = Array(numTerritories)
        .fill(0)
        .map(() => this.pickRandom(districts).id);

      const numActivities = this.randomInt(2, 5);
      const orgActivities = Array(numActivities)
        .fill(0)
        .map(() => this.pickRandom(activities))
        .filter((v, i, a) => a.indexOf(v) === i);

      organizations.push({
        id: `org_${i}`,
        name: generateOrganizationName(type, this.seed + i),
        type,
        members: this.randomInt(50, 5000),
        influence: this.randomFloat(0.1, 0.7),
        activities: orgActivities,
        territory,
        leader: generatePersonName(this.seed + i + 1000),
        threat: this.randomFloat(0.3, 0.9),
      });
    }

    return organizations;
  }

  private generateInvestigations(): Investigation[] {
    const numInvestigations = this.randomInt(10, 30);
    const investigations: Investigation[] = [];

    const types = [
      'Homicide', 'Robbery', 'Fraud', 'Drug Trafficking', 'Organized Crime',
      'Cybercrime', 'Corruption', 'Money Laundering', 'Missing Person'
    ];

    const statuses = ['active', 'cold', 'solved', 'closed'] as const;
    const priorities = ['low', 'medium', 'high', 'critical'] as const;

    for (let i = 0; i < numInvestigations; i++) {
      const status = this.pickRandom([...statuses]);

      investigations.push({
        id: `investigation_${i}`,
        type: this.pickRandom(types),
        status,
        priority: this.pickRandom([...priorities]),
        suspects: status === 'active' ? this.randomInt(0, 5) : 0,
        progress: status === 'solved' ? 1 : this.randomFloat(0, 0.8),
      });
    }

    return investigations;
  }

  private generateCrimeTrends(): CrimeTrend[] {
    const types = ['Theft', 'Assault', 'Fraud', 'Cybercrime', 'Drug-related', 'Organized Crime'];
    const trends: CrimeTrend[] = [];

    for (const type of types) {
      trends.push({
        type,
        change: this.randomFloat(-0.3, 0.3),
        period: 'Last 12 months',
      });
    }

    return trends;
  }
}
