"use client";

import type { PassportCountry } from "@/data/passport-types";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { IllustrationPlaceholder } from "./IllustrationPlaceholder";
import { PassportStamp } from "./PassportStamp";
import { cn } from "@/lib/utils";

interface CountryVisualProps {
  country: PassportCountry;
  className?: string;
  showStamp?: boolean;
}

export function CountryVisual({
  country,
  className,
  showStamp = true,
}: CountryVisualProps) {
  return (
    <div className={cn("passport-visual", className)}>
      {country.visualType === "photo" ? (
        <PhotoPlaceholder
          countryName={country.name}
          caption={country.imageCaption}
          alt={country.imageAlt}
        />
      ) : (
        <IllustrationPlaceholder
          countryName={country.name}
          motif={country.illustrationVariant}
          caption={country.imageCaption}
        />
      )}
      {showStamp && (
        <PassportStamp
          code={country.stampCode ?? country.isoCode}
          label="VISA"
          className="passport-visual-stamp"
        />
      )}
    </div>
  );
}
