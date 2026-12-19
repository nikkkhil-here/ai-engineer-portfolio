import type { Metadata } from "next";
import Alignment from "@/components/Alignment";
import NextPage from "@/components/NextPage";
import PageHeader from "@/components/PageHeader";
import Training from "@/components/Training";

export const metadata: Metadata = {
  title: "Training & Alignment",
  description:
    "Where the weights come from — education, runtime environment and the operating principles behind the work of Nikhil Nandakumar.",
};

export default function TrainingPage() {
  return (
    <>
      <PageHeader
        kicker="03 / Training"
        note="Education · environment · alignment"
        lines={[
          "Where the weights",
          <span key="accent" className="italic text-accent">
            come from.
          </span>,
        ]}
        description="The formal part: where I study, what I work with day to day, and what I'm learning next. Below it, the operating principles behind the projects."
      />

      <section className="pt-10 sm:pt-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Training />
        </div>
      </section>

      <Alignment />

      <NextPage
        eyebrow="Next page"
        meta="05 — Deploy"
        title="Put this model to work."
        href="/contact"
        back={{ href: "/work", label: "02 — Evaluations" }}
      />
    </>
  );
}
