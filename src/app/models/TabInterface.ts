
export interface IPlanet {
  planetName: string;
  distanceFromSunKm: number;
  diameterKm: number;
  hasRings: boolean;
  numberOfMoons: number;
}

export interface IMountains {
  mountainName: string;
  heightMeters: number;
  locationContinent: string;
  firstAscentYear: number | null;
  isVolcano: boolean;
}

export interface IUniversities {
  uniName: string;
  foundedYear: number;
  countryLocated: string;
  studentCount: number;
  worldRanking: number;
}

export interface IAnimals {
  species: string;
  averageWeightKg: number;
  habitatType: string;
  lifespanYears: number;
  endangeredStatus: string;
}

export interface IAnimals {
  species: string;
  averageWeightKg: number;
  habitatType: string;
  lifespanYears: number;
  endangeredStatus: string;
}

export interface IApps {
  appName: string;
  categoryType: string;
  downloadsMillion: number;
  developerCompany: string;
  subscriptionRequired: boolean;
}

export interface IContinents {
    continentLabel: string;
    surfaceAreaMillionSqKm: number;
    countriesCount: number;
    populationBillion: number;
    largestCountry: string;
}

export interface IDesserts {
    dessertName: string;
    sugarContentGrams: number;
    servingTemp: string;
    mainIngredient: string;
    calorieCount: number;
}

export interface IOceans {
    oceanTitle: string;
    avgDepthMeters: number;
    surfaceAreaMillionSqKm: number;
    borderingContinents: number;
    salinityPpt: number;
}

export interface IGadgets {
    gadgetLabel: string;
    featuresCount: number;
    batteryLifeHours: number;
    connectivityType: string;
    weightGrams: number;
}

export interface ILandmarks {
    landmarkLabel: string;
    heightMeters: number;
    visitorCountYearMillion: number;
    countryLocation: string;
    constructionYear: number;
}

export interface IVehiclesmodels {
  vehicleType: string;
  maxSpeedKph: number;
  fuelCapacityLiters: number;
  wheelCount: number;
  manufacturerLocation: string;
}

export interface IProfessions {
    professionName: string;
    avgSalaryUSD: number;
    yearsOfStudy: number;
    riskLevel: string;
    workEnvironment: string;
}

export interface IBeveragesMenu {
    beverageTitle: string;
    caffeineMg: number;
    servingSizeMl: number;
    servedHot: boolean;
    sugarContentG: number;
}

export interface IFlowers {
    flowerName: string;
    petalCount: number;
    fragranceLevel: string;
    bloomingSeason: string;
    stemLengthCm: number;
}

export interface IHotels {
  hotelLabel: string;
  stars: number;
  totalRooms: number;
  poolAvailable: boolean;
  cityLoc: string;
}

export interface IIslands {
    islandLabel: string;
    areaSqKm: number;
    countryAdmin: string;
    inhabited: boolean;
    climateType: string;
}

export interface IInsects {
    insectName: string;
    wingspanCm: number;
    legsCount: number;
    lifespanDays: number;
    canFly: boolean;
}

export interface IFestivals {
    festivalName: string;
    monthObserved: string;
    durationDays: number;
    originCountry: string;
    outdoorEvent: boolean;
}

export interface IRivers {
  riverLabel: string;
  lengthKm: number;
  flowsThroughCountries: number;
  avgDepthM: number;
  deltaExists: boolean;
}

export interface ISpices {
  spiceName: string;
  colorHue: string;
  originRegion: string;
  pungencyLevel: string;
  isPowdered: boolean;
}

export interface ITools {
    toolName: string;
    weightKg: number;
    handleMaterial: string;
    manualTool: boolean;
    usageCategory: string;
}

export interface IMinerals {
    mineralLabel: string;
    hardnessMoh: number;
    crystalSystem: string;
    isMetallic: boolean;
    marketPriceUSDkg: number;
}

export interface IPlanetsMoons {
  moonLabel: string;
  orbitingPlanet: string;
  diameterKm: number;
  discoveredYear: number;
  surfaceMaterial: string;
}

export interface IMusicalBands {
    bandLabel: string;
    originCity: string;
    formedYear: number;
    genreStyle: string;
    albumsCount: number;
}

export interface ICitiesMetro {
    metroLabel: string;
    trackLengthKm: number;
    totalStations: number;
    dailyRidershipMillion: number;
    operatingSince: number;
}

export interface ISciDiscoveries {
    discoveryLabel: string;
    discoveredBy: string;
    yearMade: number;
    fieldArea: string;
    impactLevel: string;
}

export interface INationalParks {
  parkLabel: string;
  countryLocated: string;
  establishedYear: number;
  areaSqKm: number;
  annualVisitorsMillion: number;
}

export interface IArtPaintings {
  paintingTitle: string;
  artistName: string;
  yearCreated: number;
  styleType: string;
  currentLocation: string;
}

export interface IHistoricalBattles {
    battleName: string;
    battleYear: number;
    mainCombatants: string;
    outcome: string;
    casualtiesApprox: number;
}

export interface IAwards {
    awardTitle: string;
    categoryGiven: string;
    established: number;
    awardCountry: string;
    frequencyYears: number;
}

export interface IBridges {
    bridgeLabel: string;
    lengthMeters: number;
    countryLocated: string;
    builtYear: number;
    materialMain: string;
}

export interface ISpaceTelescopes {
    telescopeName: string;
    launchYear: number;
    primaryMirrorM: number;
    operatorAgency: string;
    missionStatus: string;
}

export interface IFashionBrands {
  brandLabel: string;
  foundedYear: number;
  originCountry: string;
  productType: string;
  annualRevenueBillionUSD: number;
}

export interface IMusicalInstrumentsPro {
  instrumentName: string;
  categoryFamily: string;
  rangeOctaves: number;
  madeOf: string;
  originCentury: number | string;
}

export interface IWebBrowsers {
    browserName: string;
    developerOrg: string;
    firstReleaseYear: number;
    engineUsed: string;
    platformSupport: string;
}

export interface IAirlines {
    airlineName: string;
    foundedYear: number;
    hubAirport: string;
    fleetSize: number;
    allianceMember: boolean;
}

export interface IVolcanoes {
    volcanoLabel: string;
    heightMeters: number;
    lastEruptionYear: number;
    locationIsland: string;
    volcanoType: string;
}