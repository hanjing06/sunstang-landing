import type { Metadata } from "next";
import SunsetRun from "@/components/sunset/sunset-run";
import ButtonLink from "@/components/ui/button-link";
import { notFound } from "@/content/screens";

export const metadata: Metadata = { title: notFound.metaTitle };

/** 404: the setting sun is the zero, and the mustang runs across it. Copy lives in content/screens.ts. */
export default function NotFound() {
  // Same size basis as the sun, so 4, sun and 4 stay in proportion at every width.
  const four = "display -mb-[0.105em] shrink-0 text-[34vw] lg:text-[min(29vw,28.5rem,46svh)]";
  return (
    <main id="main-content" className="overflow-hidden bg-espresso pt-14 text-paper md:pt-20">
      <SunsetRun
        before={<span className={four}>4</span>}
        after={<span className={four}>4</span>}
        sunClassName="w-[44vw] lg:w-[min(38vw,37rem,60svh)]"
      />
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 pb-20 pt-6 sm:px-6 md:grid-cols-2 md:gap-16 md:pb-28">
        <h1 className="display text-[15vw] leading-[0.85] md:text-[8vw] 2xl:text-[8rem]">{notFound.title}</h1>
        <div>
          <p className="max-w-md text-lg leading-relaxed text-latte">{notFound.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {notFound.actions.map((a, i) => (
              <ButtonLink key={a.href} href={a.href} variant={i === 0 ? "sun" : "outline-dark"}>
                {a.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
