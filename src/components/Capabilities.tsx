import { capabilities, type CapabilityMode } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const modeStyles: Record<CapabilityMode, string> = {
  Shipped: "border-ink bg-ink text-paper",
  Working: "border-ink/25 text-mute",
  Learning: "border-accent/40 bg-accent/5 text-accent",
};

export default function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="01"
          label="Capabilities"
          lines={[
            "Tools I've used.",
            <span key="accent" className="italic text-accent">
              Evidence attached.
            </span>,
          ]}
          note="No percentages · no star ratings"
        />

        <Reveal delay={60}>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-mute">
            A qualitative snapshot, not a benchmark. The evidence column is where each claim can be
            checked.
          </p>
        </Reveal>

        <div className="mt-10 border-t border-ink">
          <div className="hidden grid-cols-12 gap-6 border-b border-line py-3 font-mono text-[8px] uppercase tracking-[0.16em] text-mute sm:grid">
            <span className="col-span-3">Area</span>
            <span className="col-span-4">Tools</span>
            <span className="col-span-4">Evidence</span>
            <span className="col-span-1 text-right">Mode</span>
          </div>

          {capabilities.map((row, index) => (
            <Reveal key={row.area} delay={Math.min(index * 40, 160)}>
              <div className="grid grid-cols-1 gap-2 border-b border-line py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-4">
                <div className="flex items-baseline gap-2.5 sm:col-span-3">
                  <span className="font-mono text-[8px] text-accent">{row.no}</span>
                  <span className="text-sm font-medium">{row.area}</span>
                </div>
                <div className="pl-6 text-sm text-mute sm:col-span-4 sm:pl-0">
                  {row.tools}
                </div>
                <div className="pl-6 text-sm sm:col-span-4 sm:pl-0">{row.evidence}</div>
                <div className="pl-6 sm:col-span-1 sm:pl-0 sm:text-right">
                  <span
                    className={`inline-block border px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] ${modeStyles[row.mode]}`}
                  >
                    {row.mode}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-6 flex flex-col gap-3 border border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <p className="text-sm">
              Also in the kit:{" "}
              <span className="text-mute">
                Git &amp; GitHub, VS Code, Vercel, domain &amp; hosting setup.
              </span>
            </p>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
              Currently learning → React / Next.js / Tailwind
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
