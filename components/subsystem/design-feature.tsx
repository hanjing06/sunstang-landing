import Image from "next/image";
import type { Design } from "@/content/types";
import Reveal from "@/components/ui/reveal";

/** A design shown as an editorial spread: photo one side, text + spec list the other. For dark bands. */
export default function DesignFeature({ design, flip = false }: { design: Design; flip?: boolean }) {
  return (
    <Reveal as="article" className="grid gap-10 border-t border-line-dark pt-10 lg:grid-cols-2 lg:gap-16">
      {design.image && (
        <div className={`relative aspect-[4/3] ${flip ? "lg:order-2" : ""}`}>
          <Image src={design.image} alt={design.imageAlt ?? ""} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      )}
      <div className={design.image ? "" : "lg:col-span-2 lg:max-w-3xl"}>
        <h3 className="display text-5xl md:text-6xl">{design.title}</h3>
        <p className="mt-6 text-lg leading-relaxed text-muted-dark">{design.summary}</p>
        {design.specs && (
          <dl className="mt-10">
            {design.specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-6 border-t border-line-dark py-3 last:border-b">
                <dt className="text-sm uppercase tracking-[0.06em] text-muted-dark">{spec.label}</dt>
                <dd className="text-right font-semibold text-sun">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Reveal>
  );
}
