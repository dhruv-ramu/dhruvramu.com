import type { Metadata } from "next";
import { PageTransition } from "@/components/PageTransition";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Bookshelf } from "@/components/Bookshelf";
import { RecordPlayer } from "@/components/RecordPlayer";
import { HobbyDesk } from "@/components/HobbyDesk";
import { MyRoomPassport } from "@/components/MyRoomPassport";

export const metadata: Metadata = {
  title: "My Room",
  alternates: { canonical: "/my-room" },
  description:
    "Books, vinyl, film, coffee — the things I keep coming back to.",
};

export default function MyRoomPage() {
  return (
    <PageTransition>
      <Container wide className="py-12 md:py-20">
        <ScrollReveal>
          <p className="section-label">My Room</p>
          <h1 className="mt-2 font-display text-5xl md:text-7xl font-medium tracking-tight text-ink">
            A room of <em className="italic text-accent-ink">favorite things</em>.
          </h1>
          <p className="mt-5 font-body text-lg md:text-xl text-ink-soft max-w-2xl leading-relaxed">
            Books on the shelf, records on the turntable, and the small rituals
            that shape how I think. Less résumé, more personality.
          </p>
        </ScrollReveal>

        <div className="mt-14 md:mt-20">
          <ScrollReveal delay={0.05}>
            <Bookshelf />
          </ScrollReveal>
        </div>

        <div className="mt-16 md:mt-24">
          <ScrollReveal delay={0.1}>
            <RecordPlayer />
          </ScrollReveal>
        </div>

        <div className="mt-16 md:mt-24">
          <ScrollReveal delay={0.12}>
            <HobbyDesk />
          </ScrollReveal>
        </div>

        <div className="mt-16 md:mt-24">
          <MyRoomPassport />
        </div>
      </Container>
    </PageTransition>
  );
}
