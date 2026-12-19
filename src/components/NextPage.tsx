import Link from "next/link";
import { ArrowUpRight } from "./Icons";

type NextPageProps = {
  eyebrow: string;
  meta: string;
  title: string;
  href: string;
  back?: { href: string; label: string };
};

export default function NextPage({ eyebrow, meta, title, href, back }: NextPageProps) {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex items-baseline justify-between gap-4 border-t border-ink pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="text-mute">{eyebrow}</span>
          {back ? (
            <Link
              href={back.href}
              className="text-mute underline decoration-line underline-offset-4 transition-colors hover:text-ink"
            >
              ← {back.label}
            </Link>
          ) : null}
        </div>

        <Link
          href={href}
          className="group mt-6 flex items-end justify-between gap-5 border-b border-line pb-8 sm:mt-8 sm:pb-10"
        >
          <span className="block">
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
              {meta}
            </span>
            <span className="mt-3 block max-w-4xl font-serif text-[clamp(2rem,5.6vw,4.6rem)] leading-[1.02] tracking-[-0.01em] transition-colors group-hover:text-accent">
              {title}
            </span>
          </span>
          <span className="mb-1 grid h-11 w-11 shrink-0 place-items-center border border-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-paper sm:mb-2 sm:h-14 sm:w-14">
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-6 sm:w-6" />
          </span>
        </Link>
      </div>
    </section>
  );
}
