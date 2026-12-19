import { education, overviewParagraphs, site } from "@/lib/data";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import ScrubParagraphs from "./ScrubParagraphs";
import SectionHead from "./SectionHead";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="00"
          label="Overview"
          lines={[
            "A generalist in the making,",
            <span key="accent" className="italic text-accent">
              with a bias for shipping.
            </span>,
          ]}
          note="Read time — 40 seconds"
        />

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <ScrubParagraphs
              paragraphs={overviewParagraphs}
              className="max-w-2xl space-y-5 text-[17px] leading-[1.75] sm:text-lg"
            />

            <blockquote className="mt-8 border-l-2 border-accent pl-5">
              <p className="font-serif text-xl italic leading-snug sm:text-2xl">
                “I&apos;m early in my career. The honest pitch is simple: I learn fast, I finish
                things, and I care whether the result is useful.”
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="border border-line">
              <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[8px] uppercase tracking-[0.18em] text-mute">
                <span>Training data</span>
                <span>02 records</span>
              </div>
              <ul>
                {education.map((item) => (
                  <li key={item.degree} className="border-b border-line px-4 py-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute">
                          {item.period}
                        </div>
                        <h3 className="mt-2 text-sm font-medium leading-snug">{item.degree}</h3>
                        <p className="mt-0.5 text-sm text-mute">{item.school}</p>
                      </div>
                      {item.status ? (
                        <span className="shrink-0 border border-live/30 bg-live/5 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-live">
                          {item.status}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-3 font-mono text-[10px] text-mute">{item.metric}</div>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-4">
                <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-mute">Also</div>
                <p className="mt-2 text-sm">English · Hindi · Gujarati · Malayalam</p>
                <p className="mt-0.5 text-sm text-mute">Vadodara, Gujarat, India</p>
              </div>
            </div>

            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-between border border-line px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-mute transition-colors hover:border-ink hover:text-ink"
            >
              Full résumé
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
