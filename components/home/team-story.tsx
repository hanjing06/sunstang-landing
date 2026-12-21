"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Chapter 2 of the home scroll story: "from sunlight to the people".

    1. The stage pins. The team photo is a small window between the two halves of
       "Built by / students."; scrolling opens it to full bleed while the camera pulls
       back (scale 1.2 → 1) and the words part and fade.
    2. The caption lands once the photo fills the screen.
  The manifesto title sequence (manifesto-film.tsx) follows, then the subteam ring.

  Server HTML is the final state, so no-JS and reduced motion get the plain layout;
  GSAP only sets the start states on the client, inside matchMedia.
*/

export default function TeamStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          narrow: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { wide } = ctx.conditions as { wide: boolean };

          const open = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: ".ts-stage",
              start: "top top",
              end: "+=130%",
              pin: true,
              scrub: 0.6,
              // Home triggers are measured top to bottom by priority, not creation order: matchMedia
              // rebuilds this one when the width crosses 768px, and without this the ring below would
              // be measured before this pin's spacing exists and pin ~130vh too early.
              refreshPriority: 3,
            },
          });
          open
            .fromTo(
              ".ts-window",
              { clipPath: wide ? "inset(27% 24% 27% 24% round 2px)" : "inset(30% 8% 30% 8% round 2px)" },
              { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 },
            )
            .fromTo(".ts-photo", { scale: 1.2 }, { scale: 1, duration: 1 }, 0)
            .fromTo(".ts-top", { yPercent: 0 }, { yPercent: -60, autoAlpha: 0, duration: 0.7 }, 0.15)
            .fromTo(".ts-bottom", { yPercent: 0 }, { yPercent: 60, autoAlpha: 0, duration: 0.7 }, 0.15)
            .fromTo(".ts-caption", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.9)
            // A short hold on the full photo before the pin releases.
            .to({}, { duration: 0.25 });

        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="who-title">
      <div className="ts-stage relative h-svh min-h-[520px] overflow-hidden bg-ink text-paper">
        <div className="ts-window absolute inset-0">
          <Image
            src="/home/hero.webp"
            alt="The Sunstang team in purple shirts gathered around the car's chassis at competition"
            fill
            sizes="100vw"
            className="ts-photo object-cover"
          />
        </div>

        <h2 id="who-title" className="display pointer-events-none relative mx-auto flex h-full max-w-[90rem] flex-col justify-between px-4 pb-[6svh] pt-[calc(4.5rem+4svh)] text-[15vw] leading-[0.82] sm:px-6 md:text-[11vw] 2xl:text-[11rem]">
          <span className="ts-top block">Built by</span>{" "}
          <span className="ts-bottom block text-end text-sun">students.</span>
        </h2>

        <p className="ts-caption absolute bottom-0 left-0 bg-ink px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-paper sm:px-6">
          The team at competition
        </p>
      </div>

    </section>
  );
}
