import Link from "next/link";
import { projects, type Project } from "@/lib/data";
import { ArrowRight, ArrowUpRight } from "./Icons";
import RunSummary from "./RunSummary";
import StatusBadge from "./StatusBadge";

type EvalCardProps = {
  project: Project;
  headingLevel?: "h2" | "h3";
};

export default function EvalCard({ project, headingLevel = "h3" }: EvalCardProps) {
  const Heading = headingLevel;

  return (
    <article className="border-b border-line py-8 sm:py-10">
      <div className="grid gap-7 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-2">
          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-mute">
            Eval—{project.index}
          </div>
          <StatusBadge status={project.status} className="mt-2" />
        </div>

        <div className="lg:col-span-6">
          <Heading className="font-serif text-3xl leading-none sm:text-4xl">
            <Link
              href={`/work/${project.id}`}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </Link>
          </Heading>
          <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-mute">
            {project.kind} · {project.timeline}
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed">{project.summary}</p>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-mute">{project.detail}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={`/work/${project.id}`}
              className="group inline-flex items-center gap-1.5 bg-ink px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
            >
              Read case study
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </Link>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {link.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>

          {project.links.length === 0 ? (
            <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.14em] text-mute">
              No public link yet — happy to walk through it
            </p>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tool) => (
              <span
                key={tool}
                className="border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-mute"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <RunSummary project={project} total={projects.length} />
        </div>
      </div>
    </article>
  );
}
