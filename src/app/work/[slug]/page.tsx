import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import NextPage from "@/components/NextPage";
import Reveal from "@/components/Reveal";
import RunSummary from "@/components/RunSummary";
import StatusBadge from "@/components/StatusBadge";
import { projects } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);
  if (!project) return { title: "Evaluation not found" };

  return {
    title: project.title,
    description: project.detail,
  };
}

const metaCellClass = [
  "py-4 sm:py-5",
  "border-l border-line py-4 pl-4 sm:py-5 sm:pl-5",
  "border-t border-line py-4 sm:border-l sm:border-t-0 sm:pl-5",
  "border-l border-t border-line py-4 pl-4 sm:border-t-0 sm:pl-5",
];

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.id === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const others = projects.filter((item) => item.id !== project.id);

  const meta = [
    { label: "Run", value: `${project.index} / ${String(projects.length).padStart(2, "0")}` },
    { label: "Kind", value: project.kind },
    { label: "Timeline", value: project.timeline },
    { label: "Status", value: project.status },
  ];

  return (
    <>
      <article id="top" className="pt-16">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="pt-10 sm:pt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-t border-ink pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className="text-mute">
                <Link href="/work" className="text-accent transition-opacity hover:opacity-70">
                  02
                </Link>{" "}
                / Evaluations / {project.index}
              </span>
              <span className="text-mute">{project.timeline}</span>
            </div>

            <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <StatusBadge status={project.status} />
                <h1 className="mt-5 font-serif text-[clamp(2.6rem,8vw,6.6rem)] leading-[0.93] tracking-[-0.02em]">
                  <span className="line-mask">
                    <span className="hero-line block" style={{ animationDelay: "80ms" }}>
                      {project.title}
                    </span>
                  </span>
                  <span className="line-mask">
                    <span
                      className="hero-line block italic text-accent"
                      style={{ animationDelay: "190ms" }}
                    >
                      {project.tagline}
                    </span>
                  </span>
                </h1>
              </div>

              <div className="hero-fade lg:col-span-4 lg:pt-11" style={{ animationDelay: "340ms" }}>
                <p className="text-[15px] leading-relaxed text-mute sm:text-base">
                  {project.detail}
                </p>
              </div>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 border-y border-line sm:mt-14 sm:grid-cols-4">
            {meta.map((item, cellIndex) => (
              <div key={item.label} className={metaCellClass[cellIndex]}>
                <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium leading-snug">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 xl:col-span-8">
              <Reveal>
                <div className="flex items-baseline gap-3 font-mono text-[9px] uppercase tracking-[0.18em]">
                  <span className="text-accent">01</span>
                  <span className="text-mute">The task</span>
                </div>
                <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] sm:text-base">
                  {project.overview}
                </p>
              </Reveal>

              <Reveal delay={60}>
                <div className="mt-12 flex items-baseline gap-3 font-mono text-[9px] uppercase tracking-[0.18em]">
                  <span className="text-accent">02</span>
                  <span className="text-mute">What I built</span>
                </div>
                <ul className="mt-5 border-t border-ink">
                  {project.built.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="grid grid-cols-[32px_1fr] gap-3 border-b border-line py-4 sm:grid-cols-[44px_1fr] sm:gap-4"
                    >
                      <span className="pt-0.5 font-mono text-[9px] text-accent">
                        {String(itemIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed sm:text-[15px]">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={80}>
                <div className="mt-10 border-l-2 border-accent pl-5">
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                    Note
                  </p>
                  <p className="mt-2 max-w-xl font-serif text-xl italic leading-snug sm:text-2xl">
                    {project.note}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="mt-10 grid gap-6 sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
                      Stack
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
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
                  <div>
                    <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
                      Verify
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {project.links.length > 0 ? (
                        project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 bg-ink px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))
                      ) : (
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1.5 border border-ink px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-paper"
                        >
                          Request a walkthrough
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="space-y-4 lg:sticky lg:top-24">
                <Reveal delay={40}>
                  <RunSummary project={project} total={projects.length} />
                </Reveal>

                <Reveal delay={90}>
                  <div className="border border-line">
                    <div className="border-b border-line px-4 py-3 font-mono text-[8px] uppercase tracking-[0.18em] text-mute">
                      More evaluations
                    </div>
                    <ul>
                      {others.map((item) => (
                        <li key={item.id} className="border-b border-line last:border-b-0">
                          <Link
                            href={`/work/${item.id}`}
                            className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-paper-2"
                          >
                            <span>
                              <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-mute">
                                {item.index} · {item.status}
                              </span>
                              <span className="mt-1.5 block font-serif text-xl leading-none transition-colors group-hover:text-accent">
                                {item.title}
                              </span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={130}>
                  <div className="border border-ink bg-paper-2 p-5">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                      Next step
                    </p>
                    <p className="mt-2 font-serif text-2xl leading-tight">
                      Want the full walkthrough?
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-mute">
                      Happy to demo the build, explain the decisions and answer questions
                      directly.
                    </p>
                    <Link
                      href="/contact"
                      className="group mt-4 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      Start a conversation
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <NextPage
        eyebrow="Next evaluation"
        meta={`${next.index} — ${next.status}`}
        title={next.title}
        href={`/work/${next.id}`}
        back={{ href: "/work", label: "All evaluations" }}
      />
    </>
  );
}
