import Link from "next/link";
import { projects } from "@/lib/data";
import EvalCard from "./EvalCard";
import { ArrowRight } from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Evals() {
  return (
    <section id="evaluations" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="02"
          label="Evaluations"
          lines={[
            "Three runs.",
            <span key="accent" className="italic text-accent">
              One still training.
            </span>,
          ]}
          note="01 live · 01 built · 01 in progress"
        />

        <Reveal delay={60}>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-mute">
              Projects presented as evaluation runs: what the task was, what shipped, and where to
              verify it. Each one opens as a full case study.
            </p>
            <Link
              href="/work"
              className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              All evaluations
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-ink">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 60, 120)}>
              <EvalCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
