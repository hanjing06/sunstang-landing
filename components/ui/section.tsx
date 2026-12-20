import type { ReactNode } from "react";
import CarSketch, { type SketchAt } from "@/components/ui/car-sketch";
import Reveal from "@/components/ui/reveal";

export type Tone = "light" | "dark" | "sun";

const tones: Record<Tone, string> = {
  light: "bg-paper text-ink",
  dark: "bg-ink text-paper",
  sun: "bg-sun text-ink",
};

/** Full-width band with consistent spacing. Bands are separated by tone or a hairline — never by cards. */
export function Section({
  id,
  labelledBy,
  tone = "light",
  className = "",
  sketch,
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: Tone;
  className?: string;
  /** Dark bands only: the oversized side view of the car behind the band. (On light bands, put the
   *  plan view behind the heading with `SectionHeader sketch` instead.) */
  sketch?: SketchAt;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`px-4 py-20 sm:px-6 md:py-32 ${sketch && tone === "dark" ? "relative overflow-hidden" : ""} ${tones[tone]} ${className}`}
    >
      {sketch && tone === "dark" && <CarSketch view="side" at={sketch} />}
      <div className="relative mx-auto max-w-[90rem]">{children}</div>
    </section>
  );
}

/** Condensed uppercase headline with an optional intro beside it. `id` is for aria-labelledby. */
export function SectionHeader({
  id,
  title,
  intro,
  tone = "light",
  as: Tag = "h2",
  sketch,
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  as?: "h1" | "h2";
  /** Light bands: the faint plan view of the car, fitted inside the heading's box (from the top of
   *  the band to just above the content), against the start or end edge. */
  sketch?: SketchAt;
}) {
  return (
    <div className="relative mb-14 grid gap-6 md:mb-20 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
      {sketch && tone === "light" && (
        // Spans the band's top padding and the gap below the heading (matches Section's py and mb above).
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-10 -top-14 md:-bottom-14 md:-top-24">
          <CarSketch view="plan" at={sketch} />
        </div>
      )}
      <Reveal className="relative">
        <Tag id={id} className="display text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
          {title}
        </Tag>
      </Reveal>
      {intro && (
        <Reveal delay={0.12} className="relative">
          <p className={`max-w-md text-lg leading-relaxed ${tone === "dark" ? "text-muted-dark" : "text-ink/75"}`}>
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
