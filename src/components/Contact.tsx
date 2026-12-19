import { site } from "@/lib/data";
import CopyEmail from "./CopyEmail";
import { ArrowUpRight, Github, Linkedin, Mail } from "./Icons";
import Reveal from "./Reveal";
import Terminal from "./Terminal";

export default function Contact() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-6">
        <div className="max-w-md space-y-4 text-[15px] leading-relaxed text-mute">
          <p>If that sounds like your team, the fastest way to reach me is email.</p>
          <p>
            I&apos;m happy to share code, walk through a project, or answer anything the card
            doesn&apos;t cover.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center justify-center gap-2 bg-ink px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
          >
            <Mail className="h-3.5 w-3.5" />
            Email me
          </a>
          <CopyEmail email={site.email} />
        </div>

        <p className="mt-4 break-all font-mono text-[10px] text-mute">{site.email}</p>

        <a
          href={site.resume}
          target="_blank"
          rel="noreferrer"
          className="mt-6 flex items-center justify-between border border-line px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-mute transition-colors hover:border-ink hover:text-ink"
        >
          Full résumé — PDF
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-mute">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-ink"
          >
            <Github className="h-3.5 w-3.5" />
            {site.githubHandle}
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-ink"
          >
            <Linkedin className="h-3.5 w-3.5" />
            {site.linkedinHandle}
          </a>
        </div>
      </Reveal>

      <Reveal delay={100} className="lg:col-span-6">
        <Terminal />

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="border border-line p-4">
            <div className="font-mono text-[7px] uppercase tracking-[0.16em] text-mute">
              Based in
            </div>
            <p className="mt-2 text-sm font-medium">Vadodara, India</p>
            <p className="text-xs text-mute">UTC +5:30</p>
          </div>
          <div className="border border-line p-4">
            <div className="font-mono text-[7px] uppercase tracking-[0.16em] text-mute">
              Looking for
            </div>
            <p className="mt-2 text-sm font-medium">Internship</p>
            <p className="text-xs text-mute">or entry-level role</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
