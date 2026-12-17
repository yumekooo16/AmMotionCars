export const FILTERS = [
  { id: "tout", label: "Tout" },
  { id: "chauffeur", label: "Chauffeur" },
  { id: "suv", label: "SUV" },
  { id: "sport", label: "Sport" },
];

function photoPaths(folder, count) {
  return Array.from({ length: count }, (_, index) => {
    const n = String(index + 1).padStart(2, "0");
    return `/portfolio/${folder}/${n}.jpg`;
  });
}

/** Contenu retranscrit depuis le portfolio photo AM Motion Cars (18 shootings). */
export const PORTFOLIO_VEHICLES = [
  {
    id: "vclass",
    category: "chauffeur",
    name: "Mercedes Classe V VIP",
    description: "Finition Maybach · ciel étoilé",
    photos: photoPaths("vclass", 6),
  },
  {
    id: "s580",
    category: "chauffeur",
    name: "Mercedes Classe S 580e",
    description: "Noir · berline exécutive",
    photos: photoPaths("s580", 3),
  },
  {
    id: "ghost",
    category: "chauffeur",
    name: "Rolls-Royce Ghost",
    description: "Bleu nuit & argent · intérieur crème",
    photos: photoPaths("ghost", 6),
  },
  {
    id: "cullinan",
    category: "chauffeur",
    name: "Rolls-Royce Cullinan",
    description: "Gris · kit carrosserie & jantes noires",
    photos: photoPaths("cullinan", 10),
  },
  {
    id: "gls",
    category: "chauffeur",
    name: "Mercedes-AMG GLS 63",
    description: "Noir · intérieur cuir beige",
    photos: photoPaths("gls", 12),
  },
  {
    id: "g63",
    category: "suv",
    name: "Mercedes-AMG G63",
    description: "Gris mat · La Défense",
    photos: photoPaths("g63", 10),
  },
  {
    id: "brabus",
    category: "suv",
    name: "Brabus 800",
    description: "Gris · intérieur cuir orange",
    photos: photoPaths("brabus", 16),
  },
  {
    id: "cayenne",
    category: "suv",
    name: "Porsche Cayenne S Coupé",
    description: "Noir · La Défense",
    photos: photoPaths("cayenne", 12),
  },
  {
    id: "m5",
    category: "sport",
    name: "BMW M5",
    description: "Gris foncé · La Défense",
    photos: photoPaths("m5", 14),
  },
  {
    id: "m3",
    category: "sport",
    name: "BMW M3 Competition",
    description: "Noir · intérieur cuir orange",
    photos: photoPaths("m3", 9),
  },
  {
    id: "m2",
    category: "sport",
    name: "BMW M2 Competition",
    description: "Noir · allée arborée",
    photos: photoPaths("m2", 5),
  },
  {
    id: "sl63",
    category: "sport",
    name: "Mercedes-AMG SL63",
    description: "Roadster gris · étriers jaunes",
    photos: photoPaths("sl63", 12),
  },
  {
    id: "amggt",
    category: "sport",
    name: "Mercedes-AMG GT",
    description: "Bleu mat · forêt d'automne & La Défense",
    photos: photoPaths("amggt", 10),
  },
  {
    id: "rs6",
    category: "sport",
    name: "Audi RS6 Avant",
    description: "Noir · roulage & statique",
    photos: photoPaths("rs6", 13),
  },
  {
    id: "rs3",
    category: "sport",
    name: "Audi RS3 Sportback",
    description: "Noir · étriers rouges",
    photos: photoPaths("rs3", 8),
  },
  {
    id: "golfduo",
    category: "sport",
    name: "Golf GTI & Golf R",
    description: "Le duo · piliers en V",
    photos: photoPaths("golfduo", 6),
  },
  {
    id: "golfr",
    category: "sport",
    name: "VW Golf R",
    description: "Noire · jantes bleues",
    photos: photoPaths("golfr", 6),
  },
  {
    id: "golfrblue",
    category: "sport",
    name: "VW Golf R bleue",
    description: "Lapiz Blue",
    photos: photoPaths("golfrblue", 7),
  },
];

export const PORTFOLIO_SHOOTING_COUNT = PORTFOLIO_VEHICLES.length;

export const PORTFOLIO_PHOTO_COUNT = PORTFOLIO_VEHICLES.reduce(
  (sum, vehicle) => sum + vehicle.photos.length,
  0
);
