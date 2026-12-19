import type { Metadata } from "next";
import Contact from "@/components/Contact";
import NextPage from "@/components/NextPage";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nikhil Nandakumar — email, GitHub, LinkedIn and résumé. Open to internships and entry-level roles in applied AI and full-stack development.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="05 / Deploy"
        note="Open to internships & entry-level roles"
        lines={[
          "Put this model",
          <span key="accent" className="italic text-accent">
            to work.
          </span>,
        ]}
        description="I'm looking for an internship or entry-level role in applied AI, full-stack development, or anything adjacent where I can learn from people who ship."
      />

      <section className="pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Contact />
        </div>
      </section>

      <NextPage
        eyebrow="Back to the start"
        meta="00 — Model Card"
        title="Still in training. Already shipping."
        href="/"
        back={{ href: "/training", label: "03 — Training" }}
      />
    </>
  );
}
