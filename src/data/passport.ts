import type {
  IllustrationVariant,
  PassportCountry,
  PassportSpread,
  PassportStats,
} from "./passport-types";

/**
 * Phase 1 passport data — polished placeholders only.
 * Replace dateLabel / sortDate / places / fieldNote / whatStayed / images in Phase 2.
 *
 * Switzerland: requested as a photo-placeholder country but was NOT in the
 * supplied 36-country list. Kept as an inactive draft (`includeInPassport: false`)
 * so it can be activated in Phase 2 without rewriting layout code.
 */

const ILLUSTRATION_CYCLE: IllustrationVariant[] = [
  "landscape",
  "architecture",
  "route",
  "object",
  "urban",
  "coastline",
  "contour",
];

const PHOTO_IDS = new Set(["united-states", "morocco", "norway", "vietnam"]);

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function monthsAgo(n: number): { sortDate: string; dateLabel: string } {
  const d = new Date(Date.UTC(2025, 5, 15)); // Jun 2025 baseline (placeholder)
  d.setUTCMonth(d.getUTCMonth() - n);
  const sortDate = d.toISOString().slice(0, 10);
  const dateLabel = d.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return { sortDate, dateLabel: `[${dateLabel}]` };
}

interface CountrySeed {
  name: string;
  isoCode: string;
  shortName?: string;
  tripGroup?: string;
  coordinates?: string;
  places?: string[];
  fieldNote?: string;
  whatStayed?: string;
}

const SEEDS: CountrySeed[] = [
  {
    name: "United States",
    isoCode: "US",
    tripGroup: "Home & return",
    coordinates: "38.9° N · 77.0° W",
    places: ["City One", "City Two", "Region", "Coast", "Interior"],
    fieldNote:
      "A longer personal note about this trip will appear here — enough text to stress-test wrapping across the field-note column without breaking the page grid.",
    whatStayed: "One detail, object, scene, or sensation that remained afterward.",
  },
  { name: "Singapore", isoCode: "SG", coordinates: "1.3° N · 103.8° E" },
  {
    name: "United Arab Emirates",
    isoCode: "AE",
    shortName: "U.A.E.",
    coordinates: "24.5° N · 54.4° E",
    places: ["City One", "City Two", "Oasis Region"],
  },
  { name: "Malaysia", isoCode: "MY", coordinates: "3.1° N · 101.7° E" },
  { name: "Peru", isoCode: "PE", coordinates: "12.0° S · 77.0° W" },
  { name: "Brazil", isoCode: "BR", coordinates: "15.8° S · 47.9° W" },
  { name: "Thailand", isoCode: "TH", coordinates: "13.8° N · 100.5° E" },
  { name: "Sri Lanka", isoCode: "LK", coordinates: "6.9° N · 79.9° E" },
  { name: "Chile", isoCode: "CL", coordinates: "33.4° S · 70.7° W" },
  { name: "Australia", isoCode: "AU", coordinates: "33.9° S · 151.2° E" },
  { name: "Mexico", isoCode: "MX", coordinates: "19.4° N · 99.1° W" },
  {
    name: "Norway",
    isoCode: "NO",
    coordinates: "59.9° N · 10.8° E",
    fieldNote: "A short personal note about this trip will appear here.",
  },
  {
    name: "New Zealand",
    isoCode: "NZ",
    coordinates: "41.3° S · 174.8° E",
    places: ["City One", "City Two", "South Island Region"],
  },
  { name: "Finland", isoCode: "FI", coordinates: "60.2° N · 24.9° E" },
  { name: "Indonesia", isoCode: "ID", coordinates: "6.2° S · 106.8° E" },
  { name: "South Africa", isoCode: "ZA", coordinates: "33.9° S · 18.4° E" },
  { name: "Japan", isoCode: "JP", coordinates: "35.7° N · 139.7° E" },
  { name: "Turkey", isoCode: "TR", coordinates: "41.0° N · 29.0° E" },
  { name: "Nepal", isoCode: "NP", coordinates: "27.7° N · 85.3° E" },
  { name: "Egypt", isoCode: "EG", coordinates: "30.0° N · 31.2° E" },
  { name: "China", isoCode: "CN", coordinates: "39.9° N · 116.4° E" },
  { name: "Estonia", isoCode: "EE", coordinates: "59.4° N · 24.8° E" },
  { name: "Bolivia", isoCode: "BO", coordinates: "16.5° S · 68.1° W" },
  { name: "Jordan", isoCode: "JO", coordinates: "31.9° N · 35.9° E" },
  { name: "Slovakia", isoCode: "SK", coordinates: "48.1° N · 17.1° E" },
  { name: "Slovenia", isoCode: "SI", coordinates: "46.1° N · 14.5° E" },
  { name: "Czech Republic", isoCode: "CZ", shortName: "Czechia", coordinates: "50.1° N · 14.4° E" },
  { name: "Maldives", isoCode: "MV", coordinates: "4.2° N · 73.5° E" },
  { name: "Croatia", isoCode: "HR", coordinates: "45.8° N · 16.0° E" },
  {
    name: "Bosnia and Herzegovina",
    isoCode: "BA",
    shortName: "Bosnia & Herz.",
    coordinates: "43.9° N · 18.4° E",
    places: ["City One", "City Two", "Valley Region", "Border town"],
    fieldNote:
      "A short personal note about this trip will appear here — written for a long country name.",
  },
  { name: "Hungary", isoCode: "HU", coordinates: "47.5° N · 19.0° E" },
  { name: "Tanzania", isoCode: "TZ", coordinates: "6.8° S · 39.3° E" },
  { name: "Cambodia", isoCode: "KH", coordinates: "11.6° N · 104.9° E" },
  {
    name: "Vietnam",
    isoCode: "VN",
    coordinates: "21.0° N · 105.9° E",
    whatStayed: "One detail that remained.",
  },
  {
    name: "Morocco",
    isoCode: "MA",
    coordinates: "31.6° N · 8.0° W",
    places: ["City One", "City Two", "Atlas foothills"],
  },
  { name: "Tunisia", isoCode: "TN", coordinates: "36.8° N · 10.2° E" },
];

function buildCountry(seed: CountrySeed, index: number): PassportCountry {
  const id = slugify(seed.name);
  const { sortDate, dateLabel } = monthsAgo(index);
  const isPhoto = PHOTO_IDS.has(id);
  const illustrationVariant = isPhoto
    ? undefined
    : ILLUSTRATION_CYCLE[index % ILLUSTRATION_CYCLE.length];

  return {
    id,
    name: seed.name,
    shortName: seed.shortName,
    isoCode: seed.isoCode,
    flagAlt: `Flag of ${seed.name}`,
    dateLabel,
    sortDate,
    isPlaceholderDate: true,
    visualType: isPhoto ? "photo" : "illustration",
    illustrationVariant,
    imageSrc: null,
    imageAlt: isPhoto
      ? `Personal photograph placeholder for ${seed.name}`
      : undefined,
    imageCaption: isPhoto
      ? "Personal photograph and caption will be added in Phase 2."
      : "Illustration and caption will be added in Phase 2.",
    places: seed.places ?? ["City One", "City Two", "Region"],
    fieldNote:
      seed.fieldNote ??
      "A short personal note about this trip will appear here.",
    whatStayed:
      seed.whatStayed ??
      "One detail, object, scene, or sensation that remained afterward.",
    tripGroup: seed.tripGroup,
    coordinates: seed.coordinates,
    stampCode: seed.isoCode,
    includeInPassport: true,
    status: "published",
  };
}

/** All catalog entries including inactive drafts */
export const passportCatalog: PassportCountry[] = [
  ...SEEDS.map(buildCountry),
  // Switzerland — photo placeholder requested; not in the visible 36.
  {
    id: "switzerland",
    name: "Switzerland",
    isoCode: "CH",
    flagAlt: "Flag of Switzerland",
    dateLabel: "[Month YYYY]",
    sortDate: "2099-01-01",
    isPlaceholderDate: true,
    visualType: "photo",
    imageSrc: null,
    imageAlt: "Personal photograph placeholder for Switzerland",
    imageCaption: "Personal photograph and caption will be added in Phase 2.",
    places: ["City One", "City Two", "Region"],
    fieldNote: "A short personal note about this trip will appear here.",
    whatStayed:
      "One detail, object, scene, or sensation that remained afterward.",
    coordinates: "46.9° N · 7.4° E",
    stampCode: "CH",
    includeInPassport: false,
    status: "draft",
  },
];

/** Visible passport countries, reverse-chronological by sortDate */
export const passportCountries: PassportCountry[] = passportCatalog
  .filter((c) => c.includeInPassport && c.status !== "draft")
  .sort((a, b) => b.sortDate.localeCompare(a.sortDate))
  .map((c, i) => ({ ...c, pageNumber: i + 1 }));

export const PASSPORT_COUNTRY_COUNT = passportCountries.length; // 36

export const passportStats: PassportStats = {
  countries: PASSPORT_COUNTRY_COUNT,
  continents: 6,
  citiesLabel: "[XX]",
  yearsLabel: "[XX]",
  firstTripLabel: "[YYYY]",
  mostRecentLabel: "[Month YYYY]",
};

export function getPassportCountry(id: string): PassportCountry | undefined {
  return passportCountries.find((c) => c.id === id);
}

export function getPassportCountryIndex(id: string): number {
  return passportCountries.findIndex((c) => c.id === id);
}

/** Build desktop spreads: intro | country pairs | final */
export function buildPassportSpreads(
  countries: PassportCountry[] = passportCountries
): PassportSpread[] {
  const spreads: PassportSpread[] = [{ id: "intro", kind: "intro" }];

  for (let i = 0; i < countries.length; i += 2) {
    const right = Math.min(i + 1, countries.length - 1);
    spreads.push({
      id: `countries-${i}-${right}`,
      kind: "countries",
      countryIndices: [i, right],
    });
  }

  spreads.push({ id: "final", kind: "final" });
  return spreads;
}

export const passportSpreads = buildPassportSpreads();

if (process.env.NODE_ENV === "development") {
  // Dates and trip copy are Phase 1 placeholders — replace in Phase 2.
  if (PASSPORT_COUNTRY_COUNT !== 36) {
    console.warn(
      `[passport] Expected 36 visible countries, got ${PASSPORT_COUNTRY_COUNT}`
    );
  }
}
