import type { Metadata } from "next";
import EvalCard from "@/components/EvalCard";
import NextPage from "@/components/NextPage";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ScrollTicker from "@/components/ScrollTicker";
import { projects, type EvalStatus } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Evaluation runs and case studies — a live client website, a Flutter task app, and an NLP experiment in progress. Evidence attached, no invented metrics.",
};

const statusOrder: EvalStatus[] = ["Live", "Built", "In progress"];

export default function WorkPage() {
  return (
    <>
      <PageHeader
        kicker="02 / Evaluations"
        note="Index · 03 runs"
        lines={[
          "Three runs.",
          <span key="accent" className="italic text-accent">
            One still training.
          </span>,
        ]}
        description="Every project here is presented as an evaluation run: the task, what shipped, and where to verify it. Open a case study for the longer write-up."
      />

      <section className="pt-8 sm:pt-10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-3 border-y border-line">
            {statusOrder.map((status, index) => (
              <div
                key={status}
                className={`px-4 py-4 first:pl-0 sm:px-6 ${index > 0 ? "border-l border-line" : ""}`}
              >
                <div className="font-serif text-2xl leading-none sm:text-3xl">
                  {String(projects.filter((project) => project.status === status).length).padStart(
                    2,
                    "0",
                  )}
                </div>
                <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
                  {status}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-14">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="lg:sticky"
                style={{ top: `${80 + index * 86}px`, zIndex: index + 1 }}
              >
                <div className="border-t border-ink bg-paper">
                  <EvalCard project={project} headingLevel="h2" />
                </div>
              </div>
            ))}
            <div aria-hidden="true" className="hidden lg:block lg:h-[36vh]" />
          </div>

          <Reveal delay={80}>
            <div className="mt-8 border-l-2 border-accent pl-5">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                How to read this
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute">
                No invented metrics. &ldquo;Live&rdquo; means there is a public URL to open;
                &ldquo;Built&rdquo; means it runs but isn&apos;t hosted publicly; &ldquo;In
                progress&rdquo; means exactly that.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="h-14 sm:h-20" />

      <ScrollTicker
        items={[
          "Apex Utility — live",
          "Minimal Todo — built",
          "Text-to-LinkedIn — in progress",
          "Evidence attached",
          "No fake metrics",
        ]}
        speed={0.55}
        reverse
        tone="paper"
      />

      <div className="h-14 sm:h-20" />

      <NextPage
        eyebrow="Next page"
        meta="03 — Training"
        title="Where the weights come from."
        href="/training"
        back={{ href: "/", label: "00 — Model Card" }}
      />
    </>
  );
}
