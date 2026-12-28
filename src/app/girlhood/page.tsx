import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PhotoDiaries } from "@/components/girlhood/PhotoDiaries";
import { Picks } from "@/components/girlhood/Picks";
import { RecommendationCorner } from "@/components/girlhood/RecommendationCorner";
import { BackToTop } from "@/components/ui/BackToTop";
import { diary } from "@/content/girlhood/diary";
import "@/styles/girlhood.css";

export const metadata: Metadata = { title: "The Girlhood Files" };

const nav = [["currently", "Currently Into"], ["photo-diaries", "Photo Diaries"], ["reading", "Reading List"], ["watchlist", "Watchlist"], ["repeat", "On Repeat"], ["kitchen", "Kitchen"], ["out-about", "Out & About"], ["style", "Style Files"], ["plans", "Plans"]];
const footerLink = "font-label text-label-sm uppercase text-deep-plum transition-colors hover:text-burgundy";

export default function GirlhoodPage() {
  const { featured, running, style, kitchen, plans } = diary;
  return (
    <div className="relative min-h-screen overflow-x-clip bg-blush-paper font-body text-on-blush-paper selection:bg-dusty-pink selection:text-espresso">
      <div className="relative z-10 mx-auto max-w-[1360px] px-gutter-lg md:px-page-margin">
        <header className="flex flex-col gap-gutter-md border-b border-deep-plum/25 pb-gutter-md pt-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <Link href="/" className={`${footerLink} inline-flex items-center gap-gutter-xs`}><ArrowLeft size={14} aria-hidden /> ADETOLA’s World</Link>
            <div className="flex items-center gap-gutter-md">
              <span className="font-annotation text-annotation-md text-burgundy">{diary.issue}</span>
              <svg className="h-5 w-5 text-deep-plum" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 15 C9 10, 15 10, 17 13 C15 17, 10 18, 7 15 Z" fill="#D99BAF" />
                <circle cx="16.5" cy="10.2" r="2.2" fill="#38243D" />
                <path d="M18.5 9.8 L21.2 10.6 L18.5 11.4 Z" fill="#B89A5A" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-gutter-md py-gutter-md md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-display-lg-mobile leading-none text-deep-plum md:text-display-lg">THE GIRLHOOD FILES</h1>
              <p className="mt-gutter-sm max-w-xl text-pretty text-body-lg text-espresso">{diary.intro}</p>
            </div>
            <span className="font-annotation text-annotation-md text-burgundy md:text-right">{diary.motto}</span>
          </div>
          <nav aria-label="Girlhood Files sections" className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="rounded-full border border-deep-plum/20 bg-blush-card px-gutter-md py-gutter-xs font-label text-label-sm uppercase text-deep-plum transition-colors hover:bg-dusty-pink">{label}</a>
            ))}
          </nav>
        </header>

        <main className="flex flex-col">
          <section id="currently" aria-labelledby="currently-heading" className="grid grid-cols-1 items-center gap-gutter-xl border-b border-deep-plum/20 py-section lg:grid-cols-12">
            <div className="relative flex justify-center lg:col-span-5">
              <div className="polaroid-tilt-left relative w-full max-w-sm border border-espresso/25 bg-warm-white p-gutter-md pb-gutter-xl">
                <div className="washi-tape absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2" aria-hidden="true" />
                <img
                  src="/archives.jpg"
                  alt={featured.alt}
                  className="h-80 w-full border border-espresso/15 object-cover"
                />                <p className="pt-gutter-md text-center font-annotation text-annotation-md text-espresso">{featured.caption}</p>
              </div>
            </div>
            <div className="flex flex-col gap-gutter-xl lg:col-span-7">
              <div className="flex flex-col gap-gutter-sm border border-deep-plum/25 bg-blush-card p-gutter-xl">
                <span className="font-label text-label-sm uppercase text-burgundy">Featured Obsession</span>
                <h2 id="currently-heading" className="font-headline text-headline-lg italic text-deep-plum">{featured.title}</h2>
                <p className="text-pretty text-body-md text-espresso">{featured.body}</p>
              </div>
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-baseline justify-between border-b border-deep-plum/20 pb-gutter-xs">
                  <h3 className="font-headline text-headline-md text-deep-plum">Currently into…</h3>
                  <span className="font-annotation text-annotation-md text-burgundy">this month</span>
                </div>
                <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                  {diary.currentlyInto.map((item) => (
                    <div key={item.label} className={`border-l-2 pl-gutter-md ${item.accent}`}>
                      <span className={`font-label text-label-sm uppercase ${item.tone}`}>{item.label}</span>
                      <p className="text-body-md text-espresso">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <PhotoDiaries />
          <Picks />
          <section
            id="kitchen"
            aria-labelledby="kitchen-heading"
            className="flex flex-col gap-gutter-md border-b border-deep-plum/20 py-section"
          >
            <span className="font-label text-label-sm uppercase text-burgundy">
              From the Kitchen
            </span>

            <h2
              id="kitchen-heading"
              className="font-headline text-headline-lg text-deep-plum"
            >
              {kitchen.title}
            </h2>

            <p className="max-w-xl text-pretty text-body-md text-espresso">
              {kitchen.body}
            </p>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
              {kitchen.gallery.map((item, index) => (
                <figure key={`${item.name}-${index}`} className="group flex flex-col gap-gutter-xs">
                  <div className="overflow-hidden bg-warm-white">
                    {item.type === "video" ? (
                      <video
                        src={item.image}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-[4/5] w-full object-cover"
                        aria-label={item.name}
                      />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>

                  <figcaption className="flex flex-col gap-1">
                    <span className="font-headline text-headline-sm text-deep-plum">
                      {item.name}
                    </span>
                    <span className="text-body-sm text-espresso/70">
                      {item.caption}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 items-start gap-gutter-xl py-section lg:grid-cols-12">
            <article id="out-about" className="flex flex-col gap-gutter-md border border-deep-plum/20 bg-blush-card p-gutter-xl lg:col-span-6">
              <span className="font-label text-label-sm uppercase text-burgundy">Out &amp; About · Movement</span>
              <h2 className="font-headline text-headline-lg text-deep-plum">{running.title}</h2>
              <img src={running.image} alt={running.alt} className="h-56 w-full border border-deep-plum/15 object-cover" />
              <p className="text-pretty text-body-md text-espresso">{running.body}</p>
              <div className="flex items-center gap-gutter-lg border-t border-deep-plum/15 pt-gutter-xs">
                <span className="font-label text-label-sm uppercase tabular-nums text-deep-plum">{running.goal}</span>
                <span className="font-annotation text-annotation-md text-burgundy">{running.note}</span>
              </div>
            </article>
            <article id="style" className="flex flex-col gap-gutter-md border border-espresso/20 bg-warm-white p-gutter-xl lg:col-span-6">
              <span className="font-label text-label-sm uppercase text-burgundy">The Style Files</span>
              <h2 className="font-headline text-headline-lg text-deep-plum">{style.title}</h2>
              <img src={style.image} alt={style.alt} className="h-56 w-full border border-espresso/15 object-cover" />
              <p className="text-pretty text-body-md text-espresso">{style.body}</p>
              <span className="font-annotation text-annotation-md text-burgundy">{style.note}</span>
            </article>
          </section>

          <section id="plans" aria-labelledby="plans-heading" className="flex flex-col gap-gutter-md border-t border-deep-plum/20 py-section">
            <span className="font-label text-label-sm uppercase text-burgundy">What&apos;s Next</span>
            <h2 id="plans-heading" className="font-headline text-headline-lg text-deep-plum">{plans.title}</h2>
            <ul className="flex flex-col">
              {plans.items.map((plan) => (
                <li key={plan.when} className="flex flex-col gap-gutter-xs border-b border-deep-plum/15 py-gutter-md sm:flex-row sm:items-baseline sm:gap-gutter-lg">
                  <span className="font-annotation text-annotation-md text-burgundy sm:w-32">{plan.when}</span>
                  <p className="text-body-md text-espresso">{plan.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </main>

        {/* Extra bottom padding keeps the floating card off the footer links. */}
        <footer className="flex flex-col items-center justify-between gap-gutter-md border-t border-deep-plum/25 pb-36 pt-gutter-xl sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <Link href="/" className={footerLink}>← ADETOLA’s World</Link>
            <Link href="/workshop" className={footerLink}>Workshop</Link>
            <Link href="/writing" className={footerLink}>Writing Room</Link>
          </div>
          <BackToTop className="text-burgundy hover:text-deep-plum" />
        </footer>
      </div>
      <RecommendationCorner />
    </div>
  );
}