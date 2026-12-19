"use client";

import { useEffect, useRef } from "react";

export default function ScrubParagraphs({
  paragraphs,
  className = "",
}: {
  paragraphs: readonly string[];
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const words = wordRefs.current.filter((el): el is HTMLSpanElement => el !== null);
    if (words.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((word) => {
        word.style.opacity = "1";
      });
      return;
    }

    const total = words.length;
    const spread = 14;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const startTop = vh * 0.82;
      const endTop = vh * 0.38 - rect.height;
      const distance = Math.max(startTop - endTop, 1);
      const progress = Math.min(Math.max((startTop - rect.top) / distance, 0), 1);
      const cursor = progress * (total + spread);

      for (let i = 0; i < total; i++) {
        const t = Math.min(Math.max((cursor - i) / spread, 0), 1);
        const eased = 1 - Math.pow(1 - t, 2);
        words[i].style.opacity = (0.16 + 0.84 * eased).toFixed(3);
      }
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
  }, [paragraphs]);

  let wordIndex = 0;

  return (
    <div ref={rootRef} className={className}>
      {paragraphs.map((paragraph, paragraphIndex) => (
        <p key={paragraphIndex}>
          {paragraph.split(" ").map((word, index) => {
            const flatIndex = wordIndex++;
            return (
              <span key={index}>
                <span
                  ref={(el) => {
                    wordRefs.current[flatIndex] = el;
                  }}
                  className="scrub-word"
                >
                  {word}
                </span>{" "}
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}
