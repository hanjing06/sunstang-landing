import Image from "next/image";
import Link from "next/link";
import type { Subsystem } from "@/content/types";
import { divisions } from "@/content/subsystems";
import Reveal from "@/components/ui/reveal";

/**
 * Editorial index row: number · name · tagline · photo, separated by a
 * hairline. Render inside an <ol>. Used on the home and /subsystems pages.
 */
export default function SubsystemRow({ subsystem, index }: { subsystem: Subsystem; index: number }) {
  return (
    <Reveal as="li" className="border-t border-current/20 last:border-b">
      <Link
        href={`/subsystems/${subsystem.slug}`}
        className="group grid grid-cols-[3rem_1fr] items-center gap-x-4 gap-y-3 py-6 md:grid-cols-[4rem_1.3fr_1fr_8rem] md:gap-x-8 md:py-8"
      >
        <span aria-hidden="true" className="text-lg font-bold tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span>
          <span className="display block text-[10vw] transition-colors duration-150 group-hover:text-purple md:text-[4vw] xl:text-6xl 2xl:text-7xl">
            {subsystem.name}
          </span>
          <span className="mt-2 block text-xs font-bold uppercase tracking-[0.08em] opacity-70">
            {divisions[subsystem.division].name}
          </span>
        </span>
        <span className="col-start-2 max-w-md leading-relaxed opacity-80 md:col-start-auto">{subsystem.tagline}</span>
        <span className="relative col-start-2 hidden aspect-[4/3] w-32 overflow-hidden md:col-start-auto md:block">
          <Image
            src={subsystem.image}
            alt=""
            fill
            sizes="128px"
            className="photo object-cover grayscale transition-[filter] duration-150 group-hover:grayscale-0"
          />
        </span>
      </Link>
    </Reveal>
  );
}
