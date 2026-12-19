import Link from "next/link";
import { education, runtime, site } from "@/lib/data";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";

export default function Training() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-7">
        <div className="border-t border-ink">
          {education.map((item) => (
            <div
              key={item.degree}
              className="grid grid-cols-1 gap-3 border-b border-line py-6 sm:grid-cols-[120px_1fr_auto] sm:gap-6"
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-mute sm:pt-1.5">
                {item.period}
              </div>
              <div>
                <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{item.degree}</h2>
                <p className="mt-1 text-sm text-mute">{item.school}</p>
              </div>
              <div className="sm:text-right">
                <div className="font-mono text-[10px] text-mute">{item.metric}</div>
                {item.status ? (
                  <span className="mt-1.5 inline-block border border-live/30 bg-live/5 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-live">
                    {item.status}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-mute">
          Coursework gives me the vocabulary; projects give me the reps. The work on the{" "}
          <Link
            href="/work"
            className="underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            evaluations page
          </Link>{" "}
          is the transcript I trust most.
        </p>

        <a
          href={site.resume}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          Read the full résumé
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </Reveal>

      <Reveal delay={100} className="lg:col-span-5">
        <div className="border border-line">
          <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[8px] uppercase tracking-[0.18em] text-mute">
            <span>Runtime environment</span>
            <span>IST</span>
          </div>
          <dl>
            {runtime.map((item) => (
              <div key={item.label} className="border-b border-line px-4 py-3.5">
                <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm leading-snug">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center justify-between px-4 py-3 font-mono text-[8px] uppercase tracking-[0.14em] text-mute">
            <span>Preferred contact</span>
            <span>Email</span>
          </div>
        </div>

        <div className="mt-5 border-l-2 border-accent pl-5">
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
            Current focus
          </p>
          <p className="mt-2 font-serif text-xl italic leading-snug">
            Applied AI, full-stack delivery, and getting comfortable with being a beginner.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
