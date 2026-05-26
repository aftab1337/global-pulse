export const economicMetrics = {
  globalGrowth: {
    preCrisisProjection2025: 2.9,
    revisedProjection2026: 2.5,
    change: -0.4,
    source: "UN DESA / UNCTAD",
  },
  eastAsia: {
    growth2025: 5.0,
    growth2026: 4.4,
    change: -0.6,
  },
  inflationSpikes: [
    {
      country: "Lao PDR",
      februaryRate: 6.2,
      aprilRate: 10.0,
      increase: 3.8,
      cause: "Higher energy costs from regional crisis",
    },
    {
      country: "Pakistan",
      marchRate: 7.3,
      aprilRate: 10.9,
      increase: 3.6,
      cause: "Instability around Strait of Hormuz",
    },
  ],
  currencyDepreciation: {
    country: "Nepal",
    additionalCost: "Nearly 10 rupees higher per USD compared to early February",
  },
  jobLossProjections: {
    scenario: "If oil prices remain 50% above early 2026 average",
    workingHoursDecline2026: 0.5,
    equivalentJobsLost2026: 14_000_000,
    workingHoursDecline2027: 1.1,
    equivalentJobsLost2027: 38_000_000,
    realLaborIncomeDeclineBy2027: 3_000_000_000_000,
    mostExposedRegions: ["Asia-Pacific", "Arab States"],
  },
  remittanceFlows: {
    status: "Weakening",
    cause: "Decline in labor deployments to Gulf countries",
  },
};

export const straitOfHormuz = {
  shipTraffic: {
    current: "2-16 vessels per day",
    preCrisis: "100+ ships daily",
    percentChange: -84,
  },
  oilThroughput: {
    dailyBarrels: 20_000_000,
    shareOfGlobalSupplies: "one-fifth (20%)",
  },
  lngThroughput: {
    description: "Substantial quantities of liquefied natural gas",
  },
};

export const humanitarianFunding = {
  usAnnouncement: {
    additionalFunding: 1_800_000_000,
    totalSupportSinceDecember2025: 3_800_000_000,
    date: "Week of May 2026",
  },
  initialTrancheImpact: {
    amountAnnouncedDecember2025: 2_000_000_000,
    peopleReachedFirst4Months: 14_400_000,
    statusAsOfThisWeek: 1_710_000_000,
    targetPeople: 22_000_000,
  },
  assistanceDelivered: {
    foodAidBeneficiaries: 6_000_000,
    safeWaterBeneficiaries: 10_400_000,
  },
  un2026ResponsePlan: {
    fundingGoal: 23_000_000_000,
    peopleTargeted: 87_000_000,
  },
  gazaFlashAppeal: {
    amount: 4_000_000_000,
    peopleTargeted: 3_000_000,
    fundingReceived: 529_000_000,
    percentFunded: 13,
    mealsServedDaily: {
      february: 1_800_000,
      current: 1_000_000,
    },
  },
  congoEbolaResponse: {
    unAllocation: 3_400_000,
  },
  southSudanEmergency: {
    centralEmergencyFundAllocation: 12_000_000,
  },
};

export const lgbtqRights = {
  progressing: [
    {
      country: "St. Lucia",
      action: "Decriminalized consensual same-sex relations",
    },
    {
      country: "Botswana",
      action: "Decriminalized same-sex conduct",
    },
    {
      country: "Nepal",
      action: "Elected first transgender woman as Member of Parliament",
    },
  ],
  regressing: [
    {
      country: "Burkina Faso",
      action: "Criminalized consensual same-sex relations",
    },
    {
      country: "Senegal",
      action: "Increased prison terms from 5 to 10 years for consensual same-sex relations",
    },
  ],
  reportedArrests: ["Cameroon", "Hungary", "Indonesia", "Morocco", "Tunisia", "Türkiye"],
  globalConcern: {
    unHumanRightsChief: "Volker Türk",
    statement: "Violence and discrimination against LGBTIQ+ people are widespread globally",
  },
};

export const multilateralInitiatives = {
  climateResolution: {
    title: "Advisory opinion of the International Court of Justice on the obligations of States in respect of climate change",
    leadCountry: "Vanuatu",
    voteResults: {
      inFavor: 141,
      against: 8,
      abstentions: 28,
    },
    againstCountries: ["Belarus", "Iran", "Israel", "Liberia", "Russia", "Saudi Arabia", "US", "Yemen"],
    description: "Elevated climate change from political choice to legal obligation under international law",
    icjOpinionDate: "July 2025",
    secretaryGeneralQuote: "Tackling the climate crisis is a legal duty under international law, and not just a political choice",
  },
  earlyWarningsForAll: {
    leadOrganizations: ["UN", "WMO"],
    goal: "Ensure everyone on Earth is protected from hazardous weather, water, or climate events",
    timeline: "Within five years",
    description: "Invest in meteorological infrastructure and communication systems globally",
  },
  worldUrbanForum: {
    edition: "WUF13",
    location: "Baku, Azerbaijan",
    focus: "Global housing crisis",
    statistics: {
      peopleAffectedByHousingCrisis: 2_800_000_000,
      peopleInSlumsOrInformalSettlements: 1_100_000_000,
      movedIntoSlumsLastDecade: 120_000_000,
    },
    caseStudy: {
      location: "Homs, Syria",
      returnedResidents: 400_000,
      need: "Financing to restore basic services",
    },
    eventNote: "First day marked by prolonged heavy rain and flooded roads (rare in recent years)",
  },
  internationalMuseumDay: {
    year: 2026,
    theme: "Museums Uniting a Divided World",
    partners: ["Government ministries", "Arts councils", "Conservation groups"],
    fijiCelebration: {
      host: "UNESCO and Fiji Museum",
      artifactCollectionAge: "Over 3,700 years",
      features: ["Traditional iTaukei welcome ceremony", "Meke performance", "Kesakesa art launch"],
    },
  },
  internationalJazzDay: {
    year: 2026,
    location: "Lima, Peru",
    concerts: 4,
    attendance: "Full houses",
    performers: ["Carlos Polo", "3ra Identidad"],
  },
  smileMission: {
    fullName: "Solar wind Magnetosphere Ionosphere Link Explorer",
    partners: ["ESA", "Chinese Academy of Sciences"],
    launchYear: 2025,
    purpose: "Study Sun-Earth connection using soft X-ray imaging",
  },
};

export const conflictZones = {
  gaza: {
    destruction: {
      buildingsDamagedOrDestroyed: 80,
      peopleLackingPermanentShelter: 1_000_000,
    },
    displacement: {
      totalResidents: 4_400_000,
      displaced: 2_100_000,
    },
    ceasefireStatus: "Ceasefire in effect but implementation delayed",
    resolution: "2803",
    unOfficials: {
      deputySpecialCoordinator: "Ramiz Alakbarov",
      boardHighRepresentative: "Nickolay Mladenov",
      quote: "No recovery yet in the enclave",
    },
    recentViolence: "Over 150 families displaced in eastern Khan Younis and eastern Gaza City",
    palestinianRedCrescent: {
      representative: "Rami Hijjo",
      testimony: "Ceasefire has yet to bring safety, continued bombardment and collapsing health services",
    },
  },
  southSudan: {
    conflict: {
      parties: ["Forces loyal to President Salva Kiir", "Former Vice-President Riek Machar"],
      location: "Jonglei state",
    },
    displacement: {
      peopleDisplacedSinceJanuary: 304_000,
    },
    humanitarianAccess: {
      status: "Resumed in Akobo town",
      teamsOnGround: 30,
    },
    returns: {
      returnedToOriginAreasSinceJanuary: 79_000,
    },
    unPeacekeepers: {
      mission: "UNMISS",
      decision: "Retained in Akobo due to ongoing insecurity",
    },
    history: {
      peaceDealYear: 2018,
      estimatedDeaths: 10_000,
    },
  },
  afghanistan: {
    refugeeReturns: {
      totalSinceSeptember2023: 5_900_000,
      firstFourMonths2026: 600_000,
      expectedAprilToDecember2026: 2_700_000,
    },
    responsePlan: {
      amount: 529_000_000,
      emergencyBorderAssistance: 100_700_000,
      services: ["Cash support", "Healthcare", "Nutrition", "Clean water", "Transportation"],
    },
  },
  myanmar: {
    fuelPriceIncrease: {
      multiplier: 3,
      since: "Late February",
    },
    foodInsecurity: {
      populationAffected: 25,
      description: "One in four people acutely food insecure",
      cause: "Skyrocketing cost of basic food basket",
    },
  },
};

export const ebolaOutbreak = {
  location: "Democratic Republic of the Congo (Ituri province)",
  virusStrain: "Bundibugyo",
  declarationDate: "May 17, 2026",
  whoStatus: "Declared international emergency",
  statistics: {
    labConfirmedCases: 8,
    suspectedCases: 246,
    suspectedDeaths: 80,
  },
  crossBorderSpread: {
    ugandaCases: {
      location: "Kampala (capital)",
      confirmed: 2,
    },
    unconfirmedReports: "Positive test in Goma, capital of North Kivu province",
  },
  contributingFactors: {
    decadesOfViolence: true,
    populationVulnerability: true,
    erodedTrustInHealthcareWorkers: true,
    attacksOnHealthcareWorkers: true,
  },
  detectionGap: {
    duration: "One month",
    concern: "Outbreak may be larger than officially reported",
  },
  response: {
    unAdditionalFunding: 3_400_000,
  },
  whoDirectorGeneral: {
    name: "Tedros",
    statement: "Situation is not a global pandemic emergency but poses high risk at national and regional levels",
  },
};

export type EconomicMetrics = typeof economicMetrics;
export type StraitOfHormuz = typeof straitOfHormuz;
export type HumanitarianFunding = typeof humanitarianFunding;
export type LgbtqRights = typeof lgbtqRights;
export type MultilateralInitiatives = typeof multilateralInitiatives;
export type ConflictZones = typeof conflictZones;
export type EbolaOutbreak = typeof ebolaOutbreak;

export interface TimelineEvent {
  date: string;
  title: string;
  category: "economic" | "humanitarian" | "diplomatic" | "social";
  description: string;
  relatedData?: string;
}

export const timeline: TimelineEvent[] = [
  {
    date: "December 2025",
    title: "US Announces Initial $2 Billion Humanitarian Funding",
    category: "humanitarian",
    description: "First tranche enabled aid agencies to deliver life-saving support to 14.4 million people",
  },
  {
    date: "February 2026",
    title: "Strait of Hormuz Crisis Begins",
    category: "economic",
    description: "Ship traffic plummets from 100+ to 2-16 vessels daily; fuel prices triple in Myanmar",
  },
  {
    date: "April 2026",
    title: "Economic Impact Spreads to Asia",
    category: "economic",
    description: "Lao PDR inflation jumps to 10%, Pakistan to 10.9%; Nepal currency weakens",
  },
  {
    date: "May 2026",
    title: "UN General Assembly Adopts Climate Resolution",
    category: "diplomatic",
    description: "Landmark vote 141-8-28 affirms climate change as legal obligation",
  },
  {
    date: "May 17, 2026",
    title: "WHO Declares DRC Ebola Outbreak International Emergency",
    category: "humanitarian",
    description: "Bundibugyo strain spreads to Uganda; 8 confirmed, 246 suspected cases",
  },
];