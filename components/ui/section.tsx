import type { ReactNode } from "react";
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
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`px-4 py-20 sm:px-6 md:py-32 ${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-[90rem]">{children}</div>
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
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
      <Reveal>
        <Tag id={id} className="display text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
          {title}
        </Tag>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className={`max-w-md text-lg leading-relaxed ${tone === "dark" ? "text-muted-dark" : "text-ink/75"}`}>
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
