"use client";

import { useRef } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PASSPORT_COUNTRY_COUNT } from "@/data/passport";
import { PassportObject } from "./PassportObject";
import { PassportReader } from "./PassportReader";
import { usePassportNavigation } from "./usePassportNavigation";
import "./MyRoomPassport.css";

export function MyRoomPassport() {
  const nav = usePassportNavigation();
  const objectRef = useRef<HTMLButtonElement>(null);

  return (
    <section className="passport-section" aria-label="Travel passport">
      <ScrollReveal>
        <div className="passport-section-header">
          <p className="section-label">Travel</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-medium tracking-tight text-ink">
            A passport of <em className="italic text-accent-ink">places kept</em>.
          </h2>
          <p className="mt-3 font-body text-[17px] text-ink-soft max-w-xl">
            {PASSPORT_COUNTRY_COUNT} countries, held like an object on the desk —
            open it to turn the pages.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <PassportObject
          ref={objectRef}
          onOpen={() => nav.open(objectRef.current)}
        />
      </ScrollReveal>

      <PassportReader nav={nav} />
    </section>
  );
}
