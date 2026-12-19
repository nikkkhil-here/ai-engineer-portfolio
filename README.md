# AI Engineer Portfolio

A personal portfolio for **Nikhil Nandakumar**, built around a simple idea: if AI engineers write model cards for their models, why not write one for a human still in training?

The result is an editorial, paper-and-ink “human model card” — spec sheet, capabilities table, evaluation runs, case studies, training data and a deploy terminal — spread across a small multi-page site. No dark-purple gradients, no glowing orbs, no fake metrics.

**Live:** [ai-engineer-portfolio-ten-kohl.vercel.app](https://ai-engineer-portfolio-ten-kohl.vercel.app/)

## The concept

- **Still in training. Already shipping.** — the headline states the positioning honestly: a student moving toward applied AI with real shipped work.
- **Model-card structure** — overview, capabilities, evaluations, training, alignment, deploy. Each section borrows the vocabulary of machine learning without pretending to be a research paper.
- **Evidence over adjectives** — every project links to something real; skills are marked `Shipped`, `Working` or `Learning` instead of arbitrary percentages.
- **Print-inspired design** — warm paper, ink rules, a cobalt accent, Instrument Serif + Instrument Sans + IBM Plex Mono, and a visible grid. No stock photos, no fake testimonials, no invented benchmarks.

## Pages

| Route | Section | What's there |
| --- | --- | --- |
| `/` | 00 — Model Card | Hero + spec sheet, overview, capabilities table, evaluation index, links to the rest of the card |
| `/work` | 02 — Evaluations | All three project runs with status counts and case-study links |
| `/work/apex-utility` | Case study | Apex Utility — task, what was built, stack, run summary and verification links |
| `/work/minimal-todo` | Case study | Minimal Todo — Flutter task app write-up |
| `/work/text-to-linkedin-generator` | Case study | Text-to-LinkedIn Generator — NLP learning project, in progress |
| `/training` | 03 — Training, 04 — Alignment | Education timeline, runtime environment, operating principles, human in the loop (`/training#alignment`) |
| `/contact` | 05 — Deploy | Email, copy-address, résumé, GitHub, LinkedIn and the `deploy.sh` terminal |
| any unknown URL | 404 | “This page isn’t in the card.” |

Every page ends with a "next page" link, so the site reads like a sequence: Model Card → Work → Case study → Training → Contact.

## Interaction

- **Kinetic ticker bands** — the statement strip under the hero and the end of `/work` slide horizontally in proportion to how far you've scrolled (the `/work` band runs in reverse)
- **Scroll-scrubbed overview** — the three intro paragraphs brighten word by word as you read down the page
- **Sticky-stacking evaluations** — on desktop, the `/work` cards stack under the header in a staggered deck and peel away as you scroll past
- Masked line reveals on the hero, page headers and section headings
- Scroll-triggered fade/slide reveals with staggered delays
- Rules that draw in, a spec sheet that decodes row by row, a subtle hero parallax
- Animated stat counters and a staggered `deploy.sh` terminal boot sequence
- Cobalt scroll-progress bar and active-route highlighting in the nav
- Instant scroll reset on forward navigation; back/forward restores position
- Full-screen mobile menu with `Escape` to close and focus on the close button
- All of it respects `prefers-reduced-motion` (and `noscript`), with no animation libraries

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- `next/font` — Instrument Serif, Instrument Sans, IBM Plex Mono
- No UI libraries, no animation libraries

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

> On this Windows machine the native SWC binary is blocked by application control, so the scripts use `next dev --webpack` / `next build --webpack` with the WASM fallback. The scripts work normally on other platforms too.

## Structure

```
src/
  app/
    layout.tsx              fonts, metadata, nav, footer, route + page transitions
    page.tsx                / — Model Card
    work/page.tsx           /work — evaluation index
    work/[slug]/page.tsx    /work/[slug] — static case-study pages
    training/page.tsx       /training — training + alignment
    contact/page.tsx        /contact — deploy
    not-found.tsx           404
    globals.css             design tokens, grid, scroll + reveal animations
  components/
    Nav.tsx                 fixed header, active route, full-screen mobile menu
    Hero.tsx                headline, spec sheet, stats strip
    Overview.tsx            bio + education panel
    Capabilities.tsx        evidence-backed skills table
    Evals.tsx               home evaluation list
    EvalCard.tsx            shared project run card
    ModelIndex.tsx          table of contents for the remaining pages
    Training.tsx            education timeline + runtime environment
    Alignment.tsx           operating principles + human-in-the-loop
    Contact.tsx             email, links, terminal panel
    Terminal.tsx            deploy.sh boot sequence
    PageHeader.tsx          shared page hero
    NextPage.tsx            next-page link band
    PageTransition.tsx      route fade wrapper
    RouteScroll.tsx         scroll reset / hash handling on navigation
    ScrollTicker.tsx        scroll-linked kinetic text band
    ScrubParagraphs.tsx     word-by-word scroll-scrubbed paragraphs
    StatusBadge.tsx  RunSummary.tsx  SectionHead.tsx
    Reveal.tsx  Parallax.tsx  Stats.tsx  ScrollProgress.tsx
    Footer.tsx  CopyEmail.tsx  Icons.tsx
  lib/
    data.ts                 all editable content
public/
  Nikhil_Nandakumar_CV.pdf
```

## Editing content

Almost everything lives in [`src/lib/data.ts`](src/lib/data.ts): profile links, education, stats, capabilities, projects (including case-study copy) and principles. Components read from it, so content changes don't require touching layout code. Case-study pages and their metadata are generated from `projects`.

Design tokens live at the top of [`src/app/globals.css`](src/app/globals.css):

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#f3f0e7` | page background |
| `paper-2` | `#eae6da` | subtle panels |
| `ink` | `#141210` | text, rules, terminal |
| `mute` | `#6b655a` | secondary text |
| `accent` | `#1f3bff` | links, italic emphasis |
| `live` | `#0b6b45` | live / available status |
| `warn` | `#d43a12` | in-progress status |

## Deploy

The repo is designed to deploy on Vercel with zero configuration:

1. Push to GitHub (`ai-engineer-portfolio`).
2. Import the repo in Vercel.
3. Every push to `main` redeploys automatically.

No environment variables are required.

## Notes

- The résumé is served from `public/Nikhil_Nandakumar_CV.pdf`.
- The phone number is intentionally omitted from the public site. Contact is email, GitHub and LinkedIn only.
- `ARC AUTO` is private and not featured here.
- This is a separate portfolio from the earlier software-engineering site; it shares the same verified profile details but has its own identity and codebase.
