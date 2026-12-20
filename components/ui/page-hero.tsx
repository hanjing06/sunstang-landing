import type { ReactNode } from "react";
import Reveal from "@/components/ui/reveal";

/** Top band for inner pages: a huge condensed h1, an intro, optional actions. */
export default function PageHero({
  title,
  intro,
  children,
  above,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** Buttons or links under the intro. */
  children?: ReactNode;
  /** Small line above the title, e.g. a breadcrumb nav. */
  above?: ReactNode;
}) {
  return (
    <section className="bg-ink px-4 pb-16 pt-12 text-paper sm:px-6 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-[90rem]">
        {above}
        <Reveal>
          <h1 className="display text-[17vw] leading-[0.82] md:text-[11rem]">{title}</h1>
        </Reveal>
        {(intro || children) && (
          <Reveal delay={0.12} className="mt-10 grid gap-8 border-t border-line-dark pt-8 md:grid-cols-[1fr_1fr]">
            {intro && <p className="max-w-xl text-lg leading-relaxed text-muted-dark">{intro}</p>}
            {children && <div className="flex flex-wrap items-start gap-3 md:justify-end">{children}</div>}
          </Reveal>
        )}
      </div>
    </section>
  );
}
