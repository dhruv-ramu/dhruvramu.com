export type VisualType = "photo" | "illustration";

export type IllustrationVariant =
  | "landscape"
  | "architecture"
  | "route"
  | "object"
  | "urban"
  | "coastline"
  | "contour";

export type PassportEntryStatus = "published" | "draft";

export interface PassportCountry {
  id: string;
  name: string;
  shortName?: string;
  isoCode: string;
  flagAlt: string;
  /** Display date — Phase 1 placeholders only */
  dateLabel: string;
  /** ISO date used for reverse-chronological sorting */
  sortDate: string;
  isPlaceholderDate: boolean;
  pageNumber?: number;
  visualType: VisualType;
  illustrationVariant?: IllustrationVariant;
  imageSrc?: string | null;
  imageAlt?: string;
  imageCaption?: string;
  places: string[];
  fieldNote: string;
  whatStayed: string;
  tripGroup?: string;
  coordinates?: string;
  stampCode?: string;
  includeInPassport: boolean;
  status?: PassportEntryStatus;
}

export type PassportSpreadKind = "intro" | "countries" | "final";

export interface PassportSpread {
  id: string;
  kind: PassportSpreadKind;
  /** Indices into the visible (sorted) country list when kind === "countries" */
  countryIndices?: [number, number];
}

export interface PassportStats {
  countries: number;
  continents: number;
  citiesLabel: string;
  yearsLabel: string;
  firstTripLabel: string;
  mostRecentLabel: string;
}
