"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { HistoryCar, HistoryStop } from "@/content/types";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger, useGSAP);

/*
  Chapter 3 of the home scroll story: "Built to compete.", the history of Sunstang as a road trip.

  One screen, not scroll-driven: the route along the top is the timeline, and clicking a year (or
  prev/next, arrow keys on the route, or a swipe) drives there, taking longer for stops further
  away. The page itself scrolls past normally.

  Two things move together on one paused timeline (`drive`), so they always agree:
    - the panels slide sideways: each stop's yellow road sign (year, event, place, dates) and the
      story of how it went;
    - an SVG course along the bottom: a winding road with a marker per stop, and the car driving it
      (GSAP MotionPath). As the car passes a stop its icon pops over to the car raced that year.
  The road draws itself on the first time the chapter scrolls into view.

  Car icons come from content/history.ts (`car.icon`, a side view facing right). Until one is set,
  a placeholder silhouette with the year on it stands in.

  One set of markup serves both modes. Without JS or with reduced motion it is a plain vertical
  stack of the panels, with no route or course; the film adds .hr-film to the stage.
*/

type Competition = { name: string; short: string; blurb: string };

/** The course, in a 1000 × 200 box. Stops sit at even distances along it. */
const ROAD = "M 30 150 C 130 150 150 70 260 75 S 410 165 510 125 S 660 45 760 70 S 910 150 970 125";
/** Car icon box in course units, origin at the middle of its wheels' contact line. */
const CAR = { w: 84, h: 26 };

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-[1.1em] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

/** One car icon on the course: the team's own side view, or the placeholder with the year on it. */
function CarIcon({ car, year }: { car: HistoryCar; year: string }) {
  if (car.icon) {
    return <image href={car.icon} x={-CAR.w / 2} y={-CAR.h} width={CAR.w} height={CAR.h} preserveAspectRatio="xMidYMax meet" />;
  }
  return (
    <g>
      {/* Placeholder: a low solar-car body, canopy and two wheels. Replace via content/history.ts. */}
      <path d="M -42 -7 C -40 -15 -22 -20 0 -20 C 20 -20 36 -15 42 -7 L 42 -5 L -42 -5 Z" fill="var(--sun)" />
      <ellipse cx="8" cy="-19" rx="8" ry="4.5" fill="var(--ink)" stroke="var(--sun)" strokeWidth="1.5" />
      <circle cx="-27" cy="-4" r="4" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.5" />
      <circle cx="27" cy="-4" r="4" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.5" />
      <text x="-16" y="-9" fontSize="8" fontWeight="700" fill="var(--ink)" letterSpacing="0.5">
        {year}
      </text>
    </g>
  );
}

/** A guide sign. On the course its posts reach down toward the road. */
function Sign({ children }: { children: ReactNode }) {
  return (
    <div className="hr-sign flex origin-bottom flex-col">
      <div className="w-[min(88vw,30rem)] rounded-[0.7rem] bg-sun p-1.5 text-ink">
        <div className="rounded-[0.45rem] border-[3px] border-ink px-5 py-4 md:px-6 md:py-5">{children}</div>
      </div>
      <div aria-hidden="true" className="hidden h-[4svh] justify-around px-16 md:h-[8svh] [.hr-film_&]:flex">
        <span className="w-2 bg-muted-dark" />
        <span className="w-2 bg-muted-dark" />
      </div>
    </div>
  );
}

function Panel({ sign, story }: { sign: ReactNode; story: ReactNode }) {
  return (
    <article className="hr-panel relative w-full shrink-0 border-t border-line-dark [.hr-film_&]:h-full [.hr-film_&]:w-screen [.hr-film_&]:border-0">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-end md:justify-between md:gap-12 [.hr-film_&]:absolute [.hr-film_&]:inset-x-0 [.hr-film_&]:bottom-[min(20vw,32svh)] [.hr-film_&]:top-0 [.hr-film_&]:justify-end [.hr-film_&]:py-0 [.hr-film_&]:pt-[24svh]">
        <div className="hr-story max-w-md md:order-last md:[.hr-film_&]:mb-[8svh]">{story}</div>
        {sign}
      </div>
    </article>
  );
}

function CarLine({ car }: { car: HistoryCar }) {
  return <p className="mt-5 text-sm font-medium uppercase tracking-[0.08em] text-paper/60">Car: {car.name}</p>;
}

export default function HistoryRoad({
  stops,
  next,
  competitions,
}: {
  stops: HistoryStop[];
  next: { label: string; season: string; car: HistoryCar };
  competitions: readonly Competition[];
}) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const go = useRef<(i: number) => void>(() => {});
  const years = [...stops.map((s) => s.year), next.season];
  const labels = [...stops.map((s) => `${s.year}, ${s.city}`), `${next.label}, ${next.season}`];
  const cars = [...stops.map((s) => s.car), next.car];
  const n = years.length;

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const stage = el.querySelector<HTMLElement>(".hr-stage")!;
        const track = el.querySelector<HTMLElement>(".hr-track")!;
        const panels = gsap.utils.toArray<HTMLElement>(".hr-panel", el);
        const road = el.querySelector<SVGPathElement>(".hr-road")!;
        const car = el.querySelector<SVGGElement>(".hr-car")!;
        const icons = gsap.utils.toArray<SVGGElement>(".hr-icon", el);
        const marks = gsap.utils.toArray<SVGCircleElement>(".hr-mark", el);
        stage.classList.add("hr-film");
        const span = n - 1;

        // Stop markers at even distances along the road (where the car is at each stop).
        const len = road.getTotalLength();
        marks.forEach((m, i) => {
          const p = road.getPointAtLength((len * i) / span);
          m.setAttribute("cx", String(p.x));
          m.setAttribute("cy", String(p.y));
        });

        // Which car is showing, and which stops are passed, follow the car itself.
        let shown = 0;
        gsap.set(icons, { autoAlpha: 0, scale: 1, transformOrigin: "50% 100%" });
        gsap.set(icons[0], { autoAlpha: 1 });
        const follow = () => {
          const t = drive.time();
          marks.forEach((m, i) => m.classList.toggle("is-passed", i <= t + 0.001));
          const i = Math.round(t);
          if (i === shown) return;
          gsap.to(icons[shown], { autoAlpha: 0, scale: 0.6, duration: 0.15, ease: "power2.in", overwrite: true });
          gsap.fromTo(icons[i], { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2.6)", overwrite: true });
          shown = i;
        };

        // The whole drive, one second per stop. Clicking a stop tweens the progress there.
        const drive = gsap.timeline({ paused: true, defaults: { ease: "none" }, onUpdate: follow });
        drive
          .fromTo(track, { xPercent: 0 }, { xPercent: (-100 * span) / n, duration: span }, 0)
          .fromTo(el.querySelector(".hr-cursor"), { xPercent: 0 }, { xPercent: 100, duration: span }, 0)
          .to(car, { motionPath: { path: road, autoRotate: true }, duration: span }, 0);
        panels.forEach((panel, i) => {
          if (i === 0) return;
          // Each sign swings upright as you pull up to it; the story rises in after it.
          drive.fromTo(panel.querySelector(".hr-sign"), { rotation: -6, yPercent: 8 }, { rotation: 0, yPercent: 0, duration: 0.5, ease: "power2.out" }, i - 0.55);
          drive.fromTo(panel.querySelector(".hr-story"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, i - 0.35);
        });
        drive.progress(0);
        follow();

        // The road draws itself on, then the centre line, markers and car appear.
        const bed = el.querySelector(".hr-bed")!;
        gsap.set(bed, { strokeDasharray: 1, strokeDashoffset: 1 });
        // Elements, not selector strings: the onEnter callback runs outside the GSAP context's scope.
        const lane = road;
        gsap.set([lane, ...marks, car], { autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: stage,
          start: "top 70%",
          once: true,
          onEnter: () => {
            gsap
              .timeline()
              .to(bed, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" })
              .to(lane, { autoAlpha: 1, duration: 0.4 }, "-=0.3")
              .to(marks, { autoAlpha: 1, duration: 0.3, stagger: 0.06 }, "<")
              .fromTo(car, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, "<0.2");
          },
        });

        let at = 0;
        go.current = contextSafe!((target: number) => {
          const i = Math.max(0, Math.min(span, target));
          if (i === at) return;
          const far = Math.abs(i - at);
          at = i;
          setIndex(i);
          // Further stops take longer, like a longer drive, but never drag.
          gsap.to(drive, { progress: i / span, duration: Math.min(0.9 + 0.35 * far, 2.4), ease: "power3.inOut", overwrite: true });
        });

        // Swipe on touch screens.
        let x0: number | null = null;
        const down = (e: PointerEvent) => void (x0 = e.pointerType === "mouse" ? null : e.clientX);
        const up = (e: PointerEvent) => {
          if (x0 === null) return;
          const dx = e.clientX - x0;
          x0 = null;
          if (Math.abs(dx) > 50) go.current(at + (dx < 0 ? 1 : -1));
        };
        stage.addEventListener("pointerdown", down);
        stage.addEventListener("pointerup", up);

        return () => {
          stage.removeEventListener("pointerdown", down);
          stage.removeEventListener("pointerup", up);
          stage.classList.remove("hr-film");
          go.current = () => {};
          setIndex(0);
        };
      });
    },
    { scope: root },
  );

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = Math.max(0, Math.min(n - 1, index + (e.key === "ArrowRight" ? 1 : -1)));
    go.current(i);
    e.currentTarget.querySelectorAll<HTMLButtonElement>(".hr-stop")[i]?.focus();
  };

  const roundButton =
    "grid size-11 place-items-center rounded-full border border-paper/50 transition-[background-color,color,opacity,scale] duration-150 enabled:hover:bg-paper enabled:hover:text-ink disabled:opacity-30 motion-safe:active:scale-[0.96]";

  return (
    <section ref={root} aria-labelledby="race-title" className="bg-ink text-paper">
      {/* overflow-clip, not hidden: focusing a route button must never scroll the stage sideways. */}
      <div className="hr-stage relative touch-pan-y [&.hr-film]:h-svh [&.hr-film]:min-h-[640px] [&.hr-film]:overflow-clip">
        {/* Header: above the panels when static, over them in the film. */}
        <div className="relative z-20 mx-auto max-w-[90rem] px-4 py-16 sm:px-6 md:py-24 [.hr-film_&]:absolute [.hr-film_&]:inset-x-0 [.hr-film_&]:top-0 [.hr-film_&]:py-0 [.hr-film_&]:pt-[3svh]">
          <div className="flex items-end justify-between gap-6">
            <h2 id="race-title" className="display text-[10vw] leading-[0.85] lg:text-8xl 2xl:text-9xl">
              Built to compete.
            </h2>
            <div className="hidden shrink-0 gap-2 [.hr-film_&]:flex">
              <button type="button" onClick={() => go.current(index - 1)} disabled={index === 0} aria-label="Previous stop" className={roundButton}>
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" onClick={() => go.current(index + 1)} disabled={index === n - 1} aria-label="Next stop" className={roundButton}>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* The route: every stop is a button; the gold cursor drives to the one you pick. */}
          <nav aria-label="Sunstang history" onKeyDown={onKey} className="relative mt-6 hidden [.hr-film_&]:block">
            <div aria-hidden="true" className="absolute inset-x-0 top-[9px] border-t border-paper/40" />
            <div aria-hidden="true" className="hr-cursor pointer-events-none absolute inset-x-0 top-0 h-5">
              <span className="absolute left-0 top-[3px] size-3.5 -translate-x-1/2 rounded-full bg-sun" />
            </div>
            <ol className="relative flex justify-between">
              {years.map((y, i) => (
                <li key={i} className={`flex w-0 ${i === 0 ? "justify-start" : i === n - 1 ? "justify-end" : "justify-center"}`}>
                  <button
                    type="button"
                    onClick={() => go.current(i)}
                    aria-label={labels[i]}
                    aria-current={i === index ? "step" : undefined}
                    tabIndex={i === index ? 0 : -1}
                    className={`hr-stop group flex shrink-0 flex-col gap-2 py-0.5 ${i === 0 ? "-ms-[7px] items-start" : i === n - 1 ? "-me-[7px] items-end" : "items-center"}`}
                  >
                    <span aria-hidden="true" className={`size-3.5 rounded-full border-2 border-ink transition-[background-color,scale] duration-200 group-hover:scale-125 ${i <= index ? "bg-sun" : "bg-paper/60"}`} />
                    <span aria-hidden="true" className={`display whitespace-nowrap text-sm tabular-nums transition-colors duration-200 md:text-lg ${i === index ? "text-sun" : "text-paper/70 group-hover:text-paper max-md:invisible"}`}>
                      {y}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* The course: the road, a marker per stop, and the car. Decorative; the route carries the interaction. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 hidden h-[min(20vw,32svh)] [.hr-film_&]:block">
          <svg viewBox="0 0 1000 200" preserveAspectRatio="xMidYMax meet" className="size-full overflow-visible">
            <path className="hr-bed" d={ROAD} pathLength={1} fill="none" stroke="var(--paper)" strokeOpacity="0.14" strokeWidth="26" strokeLinecap="round" />
            <path className="hr-road hr-lane" d={ROAD} fill="none" stroke="var(--sun)" strokeWidth="2" strokeDasharray="10 9" />
            {years.map((_, i) => (
              <circle key={i} className="hr-mark fill-ink stroke-paper/70 [&.is-passed]:fill-sun [&.is-passed]:stroke-sun" r="6" strokeWidth="2.5" />
            ))}
            <g className="hr-car">
              {cars.map((c, i) => (
                <g key={i} className="hr-icon">
                  <CarIcon car={c} year={years[i]} />
                </g>
              ))}
            </g>
          </svg>
        </div>

        <div className="hr-track flex flex-col [.hr-film_&]:absolute [.hr-film_&]:inset-0 [.hr-film_&]:w-max [.hr-film_&]:flex-row">
          {stops.map((s, i) => (
            <Panel
              key={i}
              sign={
                <Sign>
                  <p className="flex items-center justify-between gap-4 text-sm font-semibold uppercase tracking-[0.08em]">
                    {s.event}
                    <Arrow className="text-2xl" />
                  </p>
                  <h3 className="display mt-3 text-5xl leading-[0.85] md:text-7xl">{s.city}</h3>
                  <p className="mt-2 text-lg font-medium">{s.country}</p>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-t-[3px] border-ink pt-3">
                    <span className="display text-3xl tabular-nums md:text-4xl">{s.year}</span>
                    <span className="text-sm font-medium">{s.dates}</span>
                  </div>
                </Sign>
              }
              story={
                <>
                  <p className="display text-3xl text-sun md:text-4xl">{s.result}</p>
                  <p className="mt-4 text-lg leading-relaxed text-paper/85">{s.story}</p>
                  <CarLine car={s.car} />
                </>
              }
            />
          ))}

          {/* The next stop: where the current car is headed. */}
          <Panel
            sign={
              <Sign>
                <p className="flex items-center justify-between gap-4 text-sm font-semibold uppercase tracking-[0.08em]">
                  {next.label}
                  <span className="display text-xl tabular-nums">{next.season}</span>
                </p>
                <ul className="mt-3 divide-y-[3px] divide-ink">
                  {competitions.map((c) => (
                    <li key={c.short} className="flex items-center justify-between gap-4 py-2">
                      <h3 className="display text-5xl leading-[0.9] md:text-7xl">
                        <span className="sr-only">{c.name} </span>
                        <span aria-hidden="true">{c.short}</span>
                      </h3>
                      <Arrow className="text-4xl" />
                    </li>
                  ))}
                </ul>
              </Sign>
            }
            story={
              <>
                <ul className="space-y-6">
                  {competitions.map((c) => (
                    <li key={c.short}>
                      <p className="display text-2xl text-sun md:text-3xl">{c.name}</p>
                      <p className="mt-2 text-lg leading-relaxed text-paper/85">{c.blurb}</p>
                    </li>
                  ))}
                </ul>
                <CarLine car={next.car} />
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
