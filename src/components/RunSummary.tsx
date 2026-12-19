import type { Project } from "@/lib/data";

export default function RunSummary({ project, total }: { project: Project; total: number }) {
  return (
    <div className="bg-ink p-4 text-paper sm:p-5">
      <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-paper/40">
        <span>Run summary</span>
        <span>
          {project.index}/{String(total).padStart(2, "0")}
        </span>
      </div>
      <dl className="mt-4 space-y-2 font-mono text-[10px]">
        {project.run.map((item) => (
          <div
            key={item.label}
            className="flex items-baseline justify-between gap-4 border-b border-paper/10 pb-2"
          >
            <dt className="text-paper/40">{item.label}</dt>
            <dd className="text-right text-paper/90">{item.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 font-mono text-[9px] text-paper/50">
        <span className="text-accent-soft">$</span> status --verify
        <span className="ml-2 inline-block h-3 w-1.5 animate-caret bg-accent-soft align-middle" />
      </div>
    </div>
  );
}
