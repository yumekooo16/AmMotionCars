export const FILTERS = [
  { id: "tout", label: "Tout" },
  { id: "chauffeur", label: "Chauffeur" },
  { id: "suv", label: "SUV" },
  { id: "sport", label: "Sport" },
];

/** Contenu retranscrit depuis le portfolio photo AM Motion Cars (18 shootings). */
export const PORTFOLIO_VEHICLES = [
  {
    id: "vclass",
    category: "chauffeur",
    name: "Mercedes Classe V VIP",
    description: "Finition Maybach · ciel étoilé",
    photoCount: 9,
  },
  {
    id: "s580",
    category: "chauffeur",
    name: "Mercedes Classe S 580e",
    description: "Noir · berline exécutive",
    photoCount: 5,
  },
  {
    id: "ghost",
    category: "chauffeur",
    name: "Rolls-Royce Ghost",
    description: "Bleu nuit & argent · intérieur crème",
    photoCount: 4,
  },
  {
    id: "cullinan",
    category: "chauffeur",
    name: "Rolls-Royce Cullinan",
    description: "Gris · kit carrosserie & jantes noires",
    photoCount: 8,
  },
  {
    id: "gls",
    category: "chauffeur",
    name: "Mercedes-AMG GLS 63",
    description: "Noir · intérieur cuir beige",
    photoCount: 8,
  },
  {
    id: "g63",
    category: "suv",
    name: "Mercedes-AMG G63",
    description: "Gris mat · La Défense",
    photoCount: 10,
  },
  {
    id: "brabus",
    category: "suv",
    name: "Brabus 800",
    description: "Gris · intérieur cuir orange",
    photoCount: 20,
  },
  {
    id: "cayenne",
    category: "suv",
    name: "Porsche Cayenne S Coupé",
    description: "Noir · La Défense",
    photoCount: 11,
  },
  {
    id: "m5",
    category: "sport",
    name: "BMW M5",
    description: "Gris foncé · La Défense",
    photoCount: 14,
  },
  {
    id: "m3",
    category: "sport",
    name: "BMW M3 Competition",
    description: "Noir · intérieur cuir orange",
    photoCount: 15,
  },
  {
    id: "m2",
    category: "sport",
    name: "BMW M2 Competition",
    description: "Noir · allée arborée",
    photoCount: 5,
  },
  {
    id: "sl63",
    category: "sport",
    name: "Mercedes-AMG SL63",
    description: "Roadster gris · étriers jaunes",
    photoCount: 12,
  },
  {
    id: "amggt",
    category: "sport",
    name: "Mercedes-AMG GT",
    description: "Bleu mat · forêt d'automne & La Défense",
    photoCount: 13,
  },
  {
    id: "rs6",
    category: "sport",
    name: "Audi RS6 Avant",
    description: "Noir · roulage & statique",
    photoCount: 9,
  },
  {
    id: "rs3",
    category: "sport",
    name: "Audi RS3 Sportback",
    description: "Noir · étriers rouges",
    photoCount: 10,
  },
  {
    id: "golfduo",
    category: "sport",
    name: "Golf GTI & Golf R",
    description: "Le duo · piliers en V",
    photoCount: 5,
  },
  {
    id: "golfr",
    category: "sport",
    name: "VW Golf R",
    description: "Noire · jantes bleues",
    photoCount: 14,
  },
  {
    id: "golfrblue",
    category: "sport",
    name: "VW Golf R bleue",
    description: "Lapiz Blue",
    photoCount: 6,
  },
];

export const PORTFOLIO_SHOOTING_COUNT = PORTFOLIO_VEHICLES.length;

export const PORTFOLIO_PHOTO_COUNT = PORTFOLIO_VEHICLES.reduce(
  (sum, vehicle) => sum + vehicle.photoCount,
  0
);
