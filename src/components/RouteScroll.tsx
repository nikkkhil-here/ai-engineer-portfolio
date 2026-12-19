"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

/**
 * Resets scroll to the top (or to the hash target) instantly on client-side
 * navigation, instead of letting `scroll-behavior: smooth` animate the new page
 * up from the previous scroll offset. Back/forward navigations are left alone
 * so the browser/Next.js can restore the previous scroll position.
 */
export default function RouteScroll() {
  const pathname = usePathname();
  const isPop = useRef(false);
  const isFirst = useRef(true);

  useLayoutEffect(() => {
    const onPop = () => {
      isPop.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useLayoutEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    if (isPop.current) {
      isPop.current = false;
      return;
    }

    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
