import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader
        kicker="Error / 404"
        note="Off the grid"
        lines={[
          "This page",
          <span key="accent" className="italic text-accent">
            isn&apos;t in the card.
          </span>,
        ]}
        description="The address may have changed or never existed. Head back to the model card or browse the evaluation runs."
      />

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-col gap-3 border-t border-ink pt-6 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
            >
              Back to the model card
            </Link>
            <Link
              href="/work"
              className="group inline-flex items-center justify-center gap-2 border border-line px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-ink"
            >
              Browse evaluations
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
