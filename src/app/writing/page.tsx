import { ArrowLeft, ArrowRight, ArrowUpRight, User } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Grain } from "@/components/shared/Grain";
import { SmartLink } from "@/components/shared/SmartLink";
import { BackToTop } from "@/components/ui/BackToTop";
import { Archive } from "@/components/writing/Archive";
import { links } from "@/content/site";
import { editorsPicks, essays, leadStory, notes, publication, technical } from "@/content/writing";
import "@/styles/writing.css";

export const metadata: Metadata = { title: "The Writing Room" };

const nav = [["front-page", "Front Page"], ["essays", "Essays & Stories"], ["technical", "Technical Writing"], ["learning", "Learning in Public"], ["archive", "Archive"], ["author", "About & Elsewhere"]];
const smallLabel = "font-label text-label-sm uppercase";
const footerLink = `${smallLabel} text-deep-plum transition-colors hover:text-burgundy`;

const elsewhere = [
  { label: "Substack — Dispatches", href: links.substack, internal: false },
  { label: "The Workshop — Engineering Portfolio", href: "/workshop", internal: true },
  { label: "GitHub", href: links.github, internal: false },
  { label: "LinkedIn", href: links.linkedin, internal: false },
];

export default function WritingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-parchment font-body text-on-parchment selection:bg-deep-plum selection:text-parchment">
      <Grain id="newsprintGrain" opacity={0.035} />
      <div className="relative z-10 mx-auto max-w-[1360px] px-gutter-lg md:px-page-margin">
        <header className="flex flex-col gap-gutter-md pb-gutter-md pt-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-deep-plum/25 pb-gutter-sm">
            <Link href="/" className={`${footerLink} inline-flex items-center gap-gutter-xs`}><ArrowLeft size={14} aria-hidden /> ADETOLA’s World</Link>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className={`${smallLabel} text-dusty-mauve-ink`}>{publication.location}</span>
              <span className="text-deep-plum/40" aria-hidden="true">·</span>
              <span className={`${smallLabel} tabular-nums text-deep-plum`}>{publication.issue}</span>
              <span className="hidden text-deep-plum/40 sm:inline" aria-hidden="true">·</span>
              <span className={`${smallLabel} hidden text-burgundy sm:inline`}>{publication.edition}</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-gutter-xs border-b-2 border-deep-plum py-gutter-md text-center">
            <div className="inline-flex items-center gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile tracking-tight text-deep-plum md:text-display-lg">{publication.title}</h1>
              <svg className="-mt-4 h-7 w-7 shrink-0 text-burgundy" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 15 C9 10, 15 10, 17 13 C15 17, 10 18, 7 15 Z" fill="currentColor" opacity="0.85" />
                <circle cx="16.5" cy="10.2" r="2.2" fill="#38243D" />
                <path d="M18.5 9.8 L21.2 10.6 L18.5 11.4 Z" fill="#B89A5A" />
              </svg>
            </div>
            <p className="font-annotation text-annotation-md text-burgundy">{publication.motto}</p>
          </div>
          <nav aria-label="Writing Room sections" className="flex flex-wrap items-center justify-center gap-x-gutter-xl gap-y-gutter-xs border-b border-deep-plum/30 py-gutter-sm">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={`${smallLabel} py-1 text-ink transition-colors hover:text-burgundy`}>{label}</a>
            ))}
          </nav>
        </header>

        <main>
          <section id="front-page" aria-labelledby="lead-story-heading" className="grid grid-cols-1 items-start gap-gutter-xl border-b border-deep-plum/30 py-gutter-xl lg:grid-cols-12">
            <article className="flex flex-col gap-gutter-md lg:col-span-8 lg:border-r lg:border-deep-plum/25 lg:pr-gutter-xl">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <span className={`${smallLabel} bg-deep-plum px-gutter-sm py-gutter-xs text-on-deep-plum`}>{leadStory.label}</span>
                <span className={`${smallLabel} tabular-nums text-dusty-mauve-ink`}>{leadStory.meta}</span>
              </div>
              <h2 id="lead-story-heading" className="text-balance font-display text-display-md-mobile text-deep-plum md:text-display-md">{leadStory.title}</h2>
              <p className="text-pretty font-headline text-headline-md italic text-burgundy">{leadStory.standfirst}</p>
              <p className="editorial-dropcap max-w-prose text-pretty text-body-lg text-ink">{leadStory.opening}</p>
              <div className="pt-gutter-sm">
                <SmartLink href={leadStory.url} className="group inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase text-deep-plum hover:text-burgundy">
                  <span className="article-link-title">Read Full Essay</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
                </SmartLink>
              </div>
            </article>

            <aside aria-label="Editor’s Picks" className="flex flex-col gap-gutter-lg border border-deep-plum/25 bg-parchment-deep p-gutter-lg lg:col-span-4">
              <div className="flex items-baseline justify-between border-b border-deep-plum/25 pb-gutter-sm">
                <h3 className="font-headline text-headline-md text-deep-plum">Editor’s Picks</h3>
                <span className="font-annotation text-annotation-md text-burgundy">this issue</span>
              </div>
              <div className="flex flex-col divide-y divide-deep-plum/20">
                {editorsPicks.map((pick, i) => (
                  <article key={pick.title} className="flex flex-col gap-gutter-xs py-gutter-md first:pt-0 last:pb-0">
                    <span className={`${smallLabel} ${i === 1 ? "text-dusty-mauve-ink" : "text-burgundy"}`}>{pick.label}</span>
                    <SmartLink href={pick.url} className="group"><h4 className="article-link-title inline font-headline text-headline-md text-deep-plum">{pick.title}</h4></SmartLink>
                    <p className="text-body-md text-ink">{pick.dek}</p>
                  </article>
                ))}
              </div>
            </aside>
          </section>

          <section id="essays" aria-labelledby="essays-heading" className="flex flex-col gap-gutter-xl border-b border-deep-plum/30 py-section">
            <div className="flex flex-col justify-between gap-gutter-sm border-b border-deep-plum/20 pb-gutter-md sm:flex-row sm:items-baseline">
              <div className="flex items-baseline gap-gutter-md">
                <span className={`${smallLabel} text-burgundy`}>Section I</span>
                <h2 id="essays-heading" className="font-headline text-headline-lg text-deep-plum">Essays &amp; Stories</h2>
              </div>
              <span className="font-annotation text-annotation-md text-dusty-mauve-ink">personal essays, fiction &amp; cultural observation</span>
            </div>
            <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-3">
              {essays.map((essay) => (
                <article key={essay.title} className="flex flex-col justify-between gap-gutter-md md:border-r md:border-deep-plum/20 md:pr-gutter-lg md:last:border-r-0 md:last:pr-0">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className={`${smallLabel} tabular-nums text-dusty-mauve-ink`}>{essay.label}</span>
                    <SmartLink href={essay.url} className="group"><h3 className="article-link-title inline font-headline text-headline-md italic text-deep-plum">{essay.title}</h3></SmartLink>
                    <p className="text-pretty text-body-md text-ink">{essay.dek}</p>
                  </div>
                  <span className={`${smallLabel} tabular-nums text-burgundy`}>{essay.readTime}</span>
                </article>
              ))}
            </div>
          </section>

          <section id="technical" aria-labelledby="technical-heading" className="my-section flex flex-col gap-gutter-xl bg-deep-plum p-gutter-xl text-on-deep-plum md:p-section">
            <div className="flex flex-col justify-between gap-gutter-sm border-b border-soft-mauve/40 pb-gutter-md sm:flex-row sm:items-baseline">
              <div className="flex items-baseline gap-gutter-md">
                <span className={`${smallLabel} text-dusty-pink`}>Section II</span>
                <h2 id="technical-heading" className="font-headline text-headline-lg text-warm-white">Technical Writing</h2>
              </div>
              <span className="text-body-md text-warm-beige">Architecture deep-dives, TypeScript patterns &amp; documentation</span>
            </div>
            <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-2">
              {technical.map((piece) => (
                <article key={piece.title} className="flex flex-col gap-gutter-sm border-t border-soft-mauve/40 pt-gutter-lg">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className={`${smallLabel} text-dusty-pink`}>{piece.label}</span>
                    <span className={`${smallLabel} tabular-nums text-warm-beige`}>{piece.readTime}</span>
                  </div>
                  <SmartLink href={piece.url} className="group"><h3 className="font-headline text-headline-md text-warm-white transition-colors group-hover:text-dusty-pink">{piece.title}</h3></SmartLink>
                  <p className="text-pretty text-body-md text-warm-beige">{piece.dek}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="learning" aria-labelledby="learning-heading" className="flex flex-col gap-gutter-xl border-b border-deep-plum/30 py-section">
            <div className="flex flex-col justify-between gap-gutter-sm sm:flex-row sm:items-baseline">
              <div className="flex items-baseline gap-gutter-md">
                <span className={`${smallLabel} text-burgundy`}>Section III</span>
                <h2 id="learning-heading" className="font-headline text-headline-lg text-deep-plum">Learning in Public</h2>
              </div>
              <span className="font-annotation text-annotation-md text-burgundy">unfinished thoughts, experiments &amp; small discoveries</span>
            </div>
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
              {notes.map((note, i) => (
                <article key={note.title} className={`flex flex-col gap-gutter-sm border-l-2 bg-parchment-deep p-gutter-lg ${["border-deep-plum", "border-burgundy", "border-dusty-mauve-ink"][i % 3]}`}>
                  <span className="font-annotation text-annotation-md text-burgundy">{note.label}</span>
                  <SmartLink href={note.url} className="group"><h3 className="article-link-title inline font-headline text-headline-md text-deep-plum">{note.title}</h3></SmartLink>
                  <p className="text-body-md text-ink">{note.dek}</p>
                </article>
              ))}
            </div>
          </section>

          <Archive />

          <section id="author" aria-labelledby="author-heading" className="grid grid-cols-1 items-start gap-gutter-xl py-section lg:grid-cols-12">
            <div className="flex flex-col items-start gap-gutter-xl sm:flex-row lg:col-span-7">
              <div className="flex h-56 w-44 shrink-0 flex-col border border-deep-plum bg-parchment-deep p-gutter-sm">
                <div className="flex h-full w-full flex-col items-center justify-center gap-gutter-xs border border-deep-plum/30">
                  <User size={64} strokeWidth={1} className="text-deep-plum opacity-80" aria-hidden />
                  <span className="font-annotation text-annotation-md text-burgundy">portrait</span>
                </div>
              </div>
              <div className="flex flex-col gap-gutter-md">
                <span className={`${smallLabel} text-burgundy`}>About the Author</span>
                <h2 id="author-heading" className="font-headline text-headline-lg text-deep-plum">{publication.author.name}</h2>
                <p className="max-w-prose text-pretty text-body-lg text-ink">{publication.author.bio}</p>
              </div>
            </div>
            <aside aria-labelledby="elsewhere-heading" className="flex flex-col gap-gutter-md border border-deep-plum/30 bg-parchment-deep p-gutter-xl lg:col-span-5">
              <h3 id="elsewhere-heading" className="border-b border-deep-plum/20 pb-gutter-sm font-headline text-headline-md text-deep-plum">Elsewhere</h3>
              <ul className="flex flex-col divide-y divide-deep-plum/15">
                {elsewhere.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-gutter-sm py-gutter-sm">
                    <SmartLink href={item.href} className="text-body-md font-semibold text-deep-plum hover:text-burgundy">{item.label}</SmartLink>
                    {item.internal ? <ArrowRight size={14} className="text-burgundy" aria-hidden /> : <ArrowUpRight size={14} className="text-burgundy" aria-hidden />}
                  </li>
                ))}
              </ul>
            </aside>
          </section>
        </main>

        <footer className="flex flex-col items-center justify-between gap-gutter-md border-t-2 border-deep-plum py-gutter-xl sm:flex-row">
          <div className="flex flex-col items-center gap-gutter-md sm:flex-row">
            <span className="font-display text-headline-md text-deep-plum">{publication.title}</span>
            <span className={`${smallLabel} text-dusty-mauve-ink`}>{publication.volume} · {publication.location} · {publication.edition}</span>
          </div>
          <div className="flex items-center gap-gutter-lg">
            <Link href="/" className={footerLink}>Gateway</Link>
            <Link href="/workshop" className={footerLink}>Workshop</Link>
            <BackToTop className="text-burgundy hover:text-deep-plum" />
          </div>
        </footer>
      </div>
    </div>
  );
}
