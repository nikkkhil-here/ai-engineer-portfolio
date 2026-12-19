"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";
import { ArrowUpRight, Close, Github, Linkedin, Mail, Menu } from "./Icons";

const links = [
  { href: "/", label: "Model Card", index: "00" },
  { href: "/work", label: "Work", index: "02" },
  { href: "/training", label: "Training", index: "03" },
  { href: "/contact", label: "Contact", index: "05" },
];

function isLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Nikhil Nandakumar — home">
            <span className="relative grid h-8 w-8 place-items-center bg-ink font-serif text-lg italic leading-none text-paper">
              N
              <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-accent" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[13px] font-medium tracking-tight">Nikhil Nandakumar</span>
              <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-mute">
                AI engineer in training
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {links.map((link) => {
              const isActive = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-ink" : "text-mute hover:text-ink"
                  }`}
                >
                  <span className={isActive ? "text-accent" : "text-accent/60"}>{link.index}</span>
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-6">
            <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-mute xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-live" />
              Open to work
            </span>
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
            >
              Résumé
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 shrink-0 place-items-center border border-line transition-colors hover:border-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-paper lg:hidden"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-mute">
              Index / 2026
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center border border-line transition-colors hover:border-ink"
              aria-label="Close menu"
              autoFocus
            >
              <Close className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8">
            {links.map((link) => {
              const isActive = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className="flex items-baseline justify-between border-b border-line py-5"
                >
                  <span
                    className={`font-serif text-[2.4rem] leading-none ${
                      isActive ? "text-accent" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.14em] text-accent">
                    {link.index}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="shrink-0 border-t border-line px-5 py-5 sm:px-8">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 text-sm underline decoration-line underline-offset-4"
            >
              <Mail className="h-4 w-4 text-accent" />
              {site.email}
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[9px] uppercase tracking-[0.14em] text-mute">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-ink"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-ink"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-ink"
              >
                Résumé <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
