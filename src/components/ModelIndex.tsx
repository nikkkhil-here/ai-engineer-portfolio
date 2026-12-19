import Link from "next/link";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const pages = [
  {
    index: "03",
    label: "Training",
    title: "Where the weights come from.",
    meta: "Education · runtime environment · currently learning",
    href: "/training",
  },
  {
    index: "04",
    label: "Alignment",
    title: "How I work when nobody's prompting.",
    meta: "Operating principles · human in the loop",
    href: "/training#alignment",
  },
  {
    index: "05",
    label: "Deploy",
    title: "Put this model to work.",
    meta: "Email · résumé · terminal",
    href: "/contact",
  },
];

export default function ModelIndex() {
  return (
    <section className="scroll-mt-24 border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="03—05"
          label="Continue"
          lines={[
            "The rest of",
            <span key="accent" className="italic text-accent">
              the model card.
            </span>,
          ]}
          note="Three more pages · read in any order"
        />

        <div className="mt-10 border-t border-ink sm:mt-14">
          {pages.map((page, index) => (
            <Reveal key={page.index} delay={index * 70}>
              <Link
                href={page.href}
                className="group grid grid-cols-[32px_1fr_auto] items-center gap-4 border-b border-line py-6 sm:grid-cols-[80px_1fr_auto] sm:gap-6 sm:py-8"
              >
                <span className="self-start pt-1 font-mono text-[10px] tracking-[0.14em] text-accent">
                  {page.index}
                </span>
                <span className="block">
                  <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-mute">
                    {page.label}
                  </span>
                  <span className="mt-2 block font-serif text-[clamp(1.65rem,4.2vw,3.4rem)] leading-[1.05] tracking-[-0.01em] transition-colors group-hover:text-accent">
                    {page.title}
                  </span>
                  <span className="mt-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-mute">
                    {page.meta}
                  </span>
                </span>
                <span className="grid h-10 w-10 place-items-center border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-paper sm:h-12 sm:w-12">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
