import Link from "next/link";
import { site } from "@/lib/data";
import { ArrowUpRight } from "./Icons";
import Parallax from "./Parallax";
import Stats from "./Stats";

const specRows = [
  { label: "Designation", value: "Nikhil Nandakumar" },
  { label: "Class", value: "B.Tech CSE" },
  { label: "Institution", value: "ITM (SLS) University" },
  { label: "Parameters", value: "CGPA 7.66 / 10" },
  { label: "Context", value: "Vadodara, Gujarat, IN" },
  { label: "Modality", value: "text · code · interface" },
];

const barcode = [6, 12, 4, 16, 8, 14, 5, 10, 17, 6, 12, 4, 15, 8, 11, 5, 16, 7];

const rowDelay = (index: number) => ({ animationDelay: `${420 + index * 55}ms` });

function SpecSheet() {
  return (
    <div className="relative border border-ink/25 bg-paper/85">
      <span aria-hidden="true" className="absolute -left-px -top-px h-3 w-3 border-l border-t border-ink" />
      <span aria-hidden="true" className="absolute -right-px -top-px h-3 w-3 border-r border-t border-ink" />
      <span aria-hidden="true" className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-ink" />
      <span aria-hidden="true" className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-ink" />

      <div
        className="spec-row flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[8px] uppercase tracking-[0.18em] text-mute"
        style={rowDelay(0)}
      >
        <span>Spec sheet</span>
        <span>NN—2026—01</span>
      </div>

      <dl className="divide-y divide-line">
        {specRows.map((row, index) => (
          <div
            key={row.label}
            className="spec-row grid grid-cols-[88px_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[104px_1fr]"
            style={rowDelay(index + 1)}
          >
            <dt className="pt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-mute">
              {row.label}
            </dt>
            <dd className="text-[13px] font-medium leading-snug">{row.value}</dd>
          </div>
        ))}
        <div
          className="spec-row grid grid-cols-[88px_1fr] gap-3 px-4 py-3 sm:grid-cols-[104px_1fr]"
          style={rowDelay(specRows.length + 1)}
        >
          <dt className="pt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-mute">
            Status
          </dt>
          <dd className="flex items-center gap-2 text-[13px] font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-live" />
            Open to internships
          </dd>
        </div>
      </dl>

      <div
        className="spec-row flex items-end justify-between gap-4 px-4 pb-4 pt-5"
        style={rowDelay(specRows.length + 2)}
      >
        <div aria-hidden="true" className="flex h-6 items-end gap-[2px]">
          {barcode.map((height, index) => (
            <span key={index} className="w-[2px] bg-ink/70" style={{ height: `${height}px` }} />
          ))}
        </div>
        <div className="text-right">
          <div className="font-mono text-[7px] uppercase tracking-[0.18em] text-mute">Signed</div>
          <div className="mt-1 border-t border-ink/30 pt-1 font-serif text-2xl italic leading-none">
            Nikhil
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-12">
          <div className="py-12 sm:py-16 lg:col-span-7 lg:py-24 lg:pr-14 xl:py-28">
            <div
              className="hero-fade flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-mute sm:text-[10px]"
              style={{ animationDelay: "40ms" }}
            >
              <span className="inline-block h-2 w-2 bg-accent" />
              Human model card · Rev 2026.1
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.8rem,11vw,5rem)] leading-[0.92] tracking-[-0.02em] sm:mt-8 lg:text-[clamp(2.9rem,6.2vw,6.2rem)]">
              <span className="line-mask">
                <span className="hero-line block" style={{ animationDelay: "90ms" }}>
                  Still in training.
                </span>
              </span>
              <span className="line-mask">
                <span
                  className="hero-line block italic text-accent"
                  style={{ animationDelay: "220ms" }}
                >
                  Already shipping.
                </span>
              </span>
            </h1>

            <p
              className="hero-fade mt-6 max-w-xl text-[15px] leading-relaxed text-mute sm:mt-7 sm:text-base"
              style={{ animationDelay: "360ms" }}
            >
              I&apos;m Nikhil — a Computer Science student in Vadodara building toward applied AI.
              I learn by shipping: a live client website, a Flutter app, and an NLP experiment still
              in the loop.
            </p>

            <div
              className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "480ms" }}
            >
              <Link
                href="/work"
                className="group inline-flex items-center justify-center gap-2 border border-ink bg-ink px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-accent hover:bg-accent"
              >
                See the work
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 border border-line px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink"
              >
                Download résumé
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div
              className="hero-fade mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-mute sm:text-[10px]"
              style={{ animationDelay: "580ms" }}
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-live" />
                Open to internships
              </span>
              <span>Vadodara, IN</span>
              <span>UTC +5:30</span>
            </div>
          </div>

          <div className="relative border-t border-line py-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:py-16 lg:pl-10 xl:py-20 xl:pl-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid-paper grid-paper-fade opacity-70"
            />
            <div
              className="hero-fade relative mx-auto max-w-xl lg:max-w-none"
              style={{ animationDelay: "260ms" }}
            >
              <Parallax speed={0.055}>
                <SpecSheet />
              </Parallax>
              <p
                className="hero-fade mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-mute"
                style={{ animationDelay: "760ms" }}
              >
                Fig. 01 — Specimen card, human-readable format.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-line">
        <Stats />
      </div>
    </section>
  );
}
