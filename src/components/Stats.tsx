"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/data";

function formatStat(target: string, progress: number) {
  if (target.includes(".")) {
    const decimals = target.split(".")[1].length;
    return (parseFloat(target) * progress).toFixed(decimals);
  }
  return String(Math.round(parseInt(target, 10) * progress)).padStart(target.length, "0");
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let raf = 0;

    const start = () => {
      if (started.current) return;
      started.current = true;

      const t0 = performance.now();
      const duration = 1300;

      const tick = (now: number) => {
        const t = Math.min((now - t0) / duration, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="mx-auto grid max-w-[1400px] grid-cols-2 sm:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`px-5 py-5 sm:px-8 sm:py-6 ${index % 2 === 1 ? "border-l border-line" : ""} ${
            index >= 2 ? "border-t border-line sm:border-t-0" : ""
          } ${index > 0 ? "sm:border-l sm:border-line" : ""}`}
        >
          <div
            aria-hidden="true"
            className="font-serif text-3xl leading-none tabular-nums sm:text-4xl"
          >
            {formatStat(stat.value, progress)}
          </div>
          <span className="sr-only">{stat.value}</span>
          <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
