"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type SectionHeadProps = {
  index: string;
  label: string;
  lines: ReactNode[];
  note?: string;
};

export default function SectionHead({ index, label, lines, note }: SectionHeadProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`section-head ${shown ? "is-visible" : ""}`}>
      <div className="rule-draw" aria-hidden="true" />
      <div className="flex items-baseline justify-between gap-4 pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
        <span>
          <span className="text-accent">{index}</span>
          <span className="text-mute"> / {label}</span>
        </span>
        {note ? <span className="hidden text-mute sm:block">{note}</span> : null}
      </div>
      <h2 className="mt-8 max-w-5xl font-serif text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[1.02] tracking-[-0.01em] sm:mt-10">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className="line-mask">
            <span
              className="line-inner"
              style={{ transitionDelay: `${140 + lineIndex * 110}ms` }}
            >
              {line}
            </span>
          </span>
        ))}
      </h2>
    </div>
  );
}
