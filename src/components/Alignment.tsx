import { principles } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Alignment() {
  return (
    <section id="alignment" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="04"
          label="Alignment"
          lines={[
            "How I work",
            <span key="accent" className="italic text-accent">
              when nobody&apos;s prompting.
            </span>,
          ]}
          note="Operating principles"
        />

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-8">
            <div className="border-t border-ink">
              {principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className="grid grid-cols-[32px_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[56px_1fr] sm:gap-6 sm:py-8"
                >
                  <span className="pt-1 font-mono text-[9px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight sm:text-3xl">
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute">
                      {principle.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-4">
            <div className="border border-line bg-paper-2 p-5 sm:p-6">
              <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-mute">
                Human in the loop
              </div>
              <p className="mt-4 font-serif text-2xl leading-snug">
                Senior Event Management Lead
              </p>
              <p className="mt-1 text-sm text-mute">HexSociety · college club</p>
              <p className="mt-4 text-sm leading-relaxed">
                Planning and running events taught me the unglamorous half of engineering:
                coordinating people, protecting deadlines and staying calm when the plan changes.
              </p>
              <div className="mt-6 border-t border-line pt-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
                  Off the clock
                </p>
                <p className="mt-2 text-sm leading-relaxed">
                  Gym, strength training, and a standing date with whatever I&apos;m learning next.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
