"use client";

import { useEffect, useRef } from "react";

type ScrollTickerProps = {
  items: string[];
  speed?: number;
  reverse?: boolean;
  tone?: "ink" | "paper";
  className?: string;
};

export default function ScrollTicker({
  items,
  speed = 0.5,
  reverse = false,
  tone = "ink",
  className = "",
}: ScrollTickerProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const group = groupRef.current;
    const track = trackRef.current;
    if (!section || !group || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const groupWidth = group.getBoundingClientRect().width;
      if (!groupWidth) return;
      const offset = (((window.scrollY * speed) % groupWidth) + groupWidth) % groupWidth;
      const x = reverse ? offset - groupWidth : -offset;
      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed, reverse]);

  const isInk = tone === "ink";
  const repeated = [...items, ...items];

  return (
    <div
      ref={sectionRef}
      className={`overflow-hidden border-y border-ink ${
        isInk ? "bg-ink text-paper" : "bg-paper-2 text-ink"
      } ${className}`}
    >
      <p className="sr-only">{items.join(". ")}</p>
      <div className="ticker-mask overflow-hidden" aria-hidden="true">
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              ref={copy === 0 ? groupRef : undefined}
              className="flex shrink-0 items-center"
            >
              {repeated.map((item, index) => (
                <span key={`${copy}-${index}`} className="flex shrink-0 items-center">
                  <span
                    className={`whitespace-nowrap px-5 py-4 font-serif text-[clamp(2rem,4.6vw,3.9rem)] leading-none tracking-[-0.01em] sm:px-7 sm:py-5 ${
                      index % 2 === 1 ? "italic" : ""
                    }`}
                  >
                    {item}
                  </span>
                  <span
                    className={`font-sans text-[clamp(1.2rem,2.6vw,2.2rem)] leading-none ${
                      isInk ? "text-accent-soft" : "text-accent"
                    }`}
                  >
                    ✳
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
