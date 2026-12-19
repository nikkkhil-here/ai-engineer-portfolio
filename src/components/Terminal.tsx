"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/data";
import { ArrowUpRight } from "./Icons";

const step = 95;
const delayFor = (index: number) => ({ transitionDelay: `${120 + index * step}ms` });

export default function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`terminal bg-ink p-5 text-paper sm:p-7 ${live ? "is-live" : ""}`}
    >
      <div className="flex items-center justify-between border-b border-paper/10 pb-3 font-mono text-[8px] uppercase tracking-[0.16em] text-paper/40">
        <span>deploy.sh</span>
        <span>bash · ist</span>
      </div>

      <div className="space-y-3 pt-4 font-mono text-[11px] leading-relaxed sm:text-xs">
        <div className="term-line" style={delayFor(0)}>
          <span className="text-accent-soft">$</span> whoami
        </div>
        <div className="term-line text-paper/50" style={delayFor(1)}>
          nikhil_nandakumar · computer science student
        </div>
        <div className="term-line" style={delayFor(2)}>
          <span className="text-accent-soft">$</span> contact --email
        </div>
        <div className="term-line" style={delayFor(3)}>
          <a
            href={`mailto:${site.email}`}
            className="block break-all text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
          >
            {site.email}
          </a>
        </div>
        <div className="term-line" style={delayFor(4)}>
          <span className="text-accent-soft">$</span> open --links
        </div>
        <div className="term-line space-y-1 text-paper/60" style={delayFor(5)}>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-paper"
          >
            {site.githubHandle}
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-paper"
          >
            {site.linkedinHandle}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
        <div className="term-line" style={delayFor(6)}>
          <span className="text-accent-soft">$</span> download --resume
        </div>
        <div className="term-line" style={delayFor(7)}>
          <a
            href={site.resume}
            target="_blank"
            rel="noreferrer"
            className="block text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
          >
            Nikhil_Nandakumar_CV.pdf
          </a>
        </div>
        <div className="term-line pt-1" style={delayFor(8)}>
          <span className="text-accent-soft">$</span>{" "}
          <span className="inline-block h-3.5 w-2 animate-caret bg-accent-soft align-middle" />
        </div>
      </div>

      <div
        className="term-line mt-6 flex items-center justify-between border-t border-paper/10 pt-3 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/30"
        style={delayFor(9)}
      >
        <span>ready for deployment</span>
        <span>exit code 0</span>
      </div>
    </div>
  );
}
