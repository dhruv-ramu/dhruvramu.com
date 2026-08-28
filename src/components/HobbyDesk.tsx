"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { hobbies, type Hobby } from "@/data/hobbies";
import "./HobbyDesk.css";

const ROOM_IMAGE = "/my-room/hobby-room-bg.png";

function HobbyCard({ hobby }: { hobby: Hobby }) {
  return (
    <motion.div
      key={hobby.id}
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="hobby-card"
    >
      <p className="hobby-card-tag">{hobby.tagline}</p>
      <h3 className="hobby-card-title">{hobby.name}</h3>
      <p className="hobby-card-body">{hobby.description}</p>
      <div className="hobby-card-corner hobby-card-corner--tl" aria-hidden />
      <div className="hobby-card-corner hobby-card-corner--br" aria-hidden />
    </motion.div>
  );
}

function HobbyHotspot({
  hobby,
  isActive,
  onActivate,
  onDeactivate,
}: {
  hobby: Hobby;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const { hotspot } = hobby;

  return (
    <button
      type="button"
      className={cn("hobby-hotspot", isActive && "hobby-hotspot--active")}
      style={{
        top: hotspot.top,
        left: hotspot.left,
        width: hotspot.width,
        height: hotspot.height,
      }}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      onClick={onActivate}
      aria-label={`${hobby.name}: ${hobby.tagline}`}
    >
      <span className="hobby-hotspot-ring" aria-hidden />
      <span className="hobby-hotspot-dot" aria-hidden />
      <span className="hobby-hotspot-label">{hobby.name}</span>
    </button>
  );
}

export function HobbyDesk() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeHobby = hobbies.find((h) => h.id === activeId) ?? null;

  return (
    <section className="hobby-room-section" aria-label="Hobbies">
      <div className="hobby-room-header">
        <p className="section-label">Hobbies</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl font-medium tracking-tight text-ink">
          My room, <em className="italic text-accent-ink">golden hour</em>.
        </h2>
        <p className="mt-3 font-body text-[17px] text-ink-soft max-w-xl">
          Hover the objects in my workspace — each one a different kind of
          focus.
        </p>
      </div>

      <div className="hobby-room-frame">
        <div className="hobby-room-scene">
          <Image
            src={ROOM_IMAGE}
            alt="Cozy lo-fi study room with desk, bookshelf, and surfboard at golden hour"
            fill
            className="hobby-room-image"
            sizes="(max-width: 900px) 100vw, 65vw"
            quality={92}
            priority
          />
          <div className="hobby-room-shimmer" aria-hidden />

          {hobbies.map((hobby) => (
            <HobbyHotspot
              key={hobby.id}
              hobby={hobby}
              isActive={activeId === hobby.id}
              onActivate={() => setActiveId(hobby.id)}
              onDeactivate={() => setActiveId(null)}
            />
          ))}
        </div>

        <div className="hobby-room-card-panel">
          <AnimatePresence mode="wait">
            {activeHobby ? (
              <HobbyCard hobby={activeHobby} />
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="hobby-card hobby-card--hint"
              >
                <p className="hobby-card-tag">Explore</p>
                <p className="hobby-card-hint">
                  Hover an object in the room to learn about a hobby
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
