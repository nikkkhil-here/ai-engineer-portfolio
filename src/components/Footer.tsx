import Link from "next/link";

const links = [
  { href: "/", label: "Model Card" },
  { href: "/work", label: "Work" },
  { href: "/training", label: "Training" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-6 py-7 lg:grid-cols-3 lg:items-center">
          <div>
            <p className="text-[13px] font-medium tracking-tight">Nikhil Nandakumar</p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
              AI engineer in training · Vadodara, IN
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.14em] text-mute lg:justify-center"
          >
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href="#top"
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-mute transition-colors hover:text-ink lg:text-right"
          >
            Back to top ↑
          </a>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-mute">
            © 2026 Nikhil Nandakumar · model card v1.0 · no templates · no fake metrics
          </p>
          <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-mute">
            Set in Instrument Serif, Instrument Sans &amp; IBM Plex Mono · built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
