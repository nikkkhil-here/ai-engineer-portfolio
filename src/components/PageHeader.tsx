import type { ReactNode } from "react";

type PageHeaderProps = {
  kicker: string;
  note?: string;
  lines: ReactNode[];
  description?: ReactNode;
};

export default function PageHeader({ kicker, note, lines, description }: PageHeaderProps) {
  return (
    <section id="top" className="pt-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="pt-10 sm:pt-14 lg:pt-16">
          <div className="flex items-baseline justify-between gap-4 border-t border-ink pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="flex items-center gap-3 text-mute">
              <span className="inline-block h-2 w-2 shrink-0 bg-accent" />
              {kicker}
            </span>
            {note ? <span className="hidden text-mute sm:block">{note}</span> : null}
          </div>

          <h1 className="mt-8 font-serif text-[clamp(2.8rem,8vw,6.2rem)] leading-[0.93] tracking-[-0.02em] sm:mt-10">
            {lines.map((line, index) => (
              <span key={index} className="line-mask">
                <span
                  className="hero-line block"
                  style={{ animationDelay: `${80 + index * 110}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          {description ? (
            <p
              className="hero-fade mt-6 max-w-2xl text-[15px] leading-relaxed text-mute sm:text-base"
              style={{ animationDelay: "330ms" }}
            >
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
