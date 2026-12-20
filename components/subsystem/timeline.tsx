import type { Milestone, MilestoneStatus } from "@/content/types";
import Reveal from "@/components/ui/reveal";

const status: Record<MilestoneStatus, { label: string; mark: string }> = {
  done: { label: "Done", mark: "bg-ink" },
  "in-progress": { label: "In progress", mark: "bg-sun" },
  planned: { label: "Planned", mark: "border border-ink bg-transparent" },
};

/** Season timeline as ruled rows. Status is written out, never colour alone. */
export default function Timeline({ items }: { items: Milestone[] }) {
  return (
    <ol>
      {items.map((m, i) => {
        const s = status[m.status];
        return (
          <Reveal as="li" key={i} delay={Math.min(i, 3) * 0.06} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-line py-5 last:border-b sm:grid-cols-[9rem_1fr_8rem]">
            <p className="condensed font-bold uppercase">{m.when}</p>
            <div>
              <p className="text-lg font-semibold">{m.title}</p>
              {m.detail && <p className="mt-1 text-sm text-muted">{m.detail}</p>}
            </div>
            <p className="col-start-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] sm:col-start-auto sm:justify-end">
              <span aria-hidden="true" className={`h-2.5 w-2.5 ${s.mark}`} />
              {s.label}
            </p>
          </Reveal>
        );
      })}
    </ol>
  );
}
