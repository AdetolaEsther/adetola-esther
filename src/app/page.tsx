import { ArrowRight, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import Link from "next/link";
import { Arrow, Bottom, Sprig, Star1, Star2, Top, Underline } from "@/components/home/Decor";
import { DoorLink } from "@/components/home/DoorLink";
import { FlightProvider, Perch } from "@/components/home/FlightProvider";
import { MotionToggle } from "@/components/home/MotionToggle";
import { home } from "@/content/home";
import { site } from "@/content/site";
import "@/styles/home.css";

const { doors } = home;
const cover = "h-full w-full object-cover";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-surface font-body text-on-surface selection:bg-dusty-pink selection:text-espresso">
      <Top />
      <Bottom />
      <FlightProvider>
        <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col gap-gutter-xl px-gutter-lg pb-section pt-gutter-xl md:px-page-margin">
          <header className="flex flex-wrap items-start justify-between gap-gutter-lg">
            <div className="relative inline-flex items-baseline pt-gutter-md">
              <Link href="/" className="font-display text-headline-lg-mobile tracking-wider text-warm-white md:text-headline-lg">{site.name}</Link>
              <Perch />
            </div>
            <div className="flex items-center gap-gutter-lg pt-gutter-md">
              <span className="hidden font-annotation text-annotation-md text-warm-beige sm:inline-block">{home.tagline}</span>
              <MotionToggle />
            </div>
          </header>

          <main className="flex flex-col gap-gutter-xl">
            <section aria-labelledby="intro-heading" className="relative mx-auto flex max-w-4xl flex-col items-center gap-gutter-md pb-gutter-md pt-gutter-lg text-center md:py-gutter-xl">
              <p className="anim-enter-1 font-annotation text-annotation-md text-warm-beige">{home.greeting}</p>
              <h1 id="intro-heading" className="anim-enter-2 text-balance font-display text-display-lg-mobile leading-tight md:text-display-lg">
                Welcome to{" "}
                <span className="relative inline-block italic text-warm-beige">ADETOLA’s<Underline /></span>{" "}
                world.
              </h1>
              <p className="anim-enter-3 max-w-prose text-pretty text-body-lg text-on-surface-variant">{home.intro}</p>
              <div className="anim-enter-4 pointer-events-none absolute -right-24 top-2 hidden rotate-3 items-center gap-gutter-sm text-warm-beige opacity-90 lg:flex">
                <Arrow />
                <span className="max-w-[180px] text-left font-annotation text-annotation-md leading-snug">{home.marginNote}</span>
              </div>
              <div className="anim-enter-4 flex items-center gap-gutter-md pt-gutter-lg">
                <span className="h-px w-10 bg-outline-variant" aria-hidden="true" />
                <span className="font-label text-label-lg uppercase text-warm-beige">{home.instruction}</span>
                <span className="h-px w-10 bg-outline-variant" aria-hidden="true" />
              </div>
            </section>

            <section aria-label="Destinations" className="anim-enter-5 grid grid-cols-1 items-start gap-gutter-xl pt-gutter-sm md:grid-cols-12">
              <DoorLink href="/workshop" tilt className="door-workshop flex flex-col gap-gutter-md rounded-xs border border-antique-gold bg-espresso p-gutter-lg text-on-espresso md:col-span-5">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-warm-beige">{doors.workshop.kicker}</span>
                  <span className="font-annotation text-annotation-md text-warm-beige">{doors.workshop.aside}</span>
                </div>
                <div className="h-52 w-full overflow-hidden rounded-xs border border-outline-variant">
                  <img src="/workshop.jpg" alt={doors.workshop.alt} className={`${cover} transition-transform duration-[420ms] ease-card-hover group-hover:scale-105`} />                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-warm-white">{doors.workshop.title}</h2>
                  <p className="text-pretty text-body-md text-warm-beige">{doors.workshop.blurb}</p>
                </div>
                <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-sm">
                  <span className="font-label text-label-lg uppercase text-warm-white">{doors.workshop.cta}</span>
                  <ArrowUpRight size={18} className="text-antique-gold" aria-hidden />
                </div>
              </DoorLink>

              <DoorLink href="/writing" className="door-writing flex flex-col gap-gutter-md rounded-sm border border-soft-mauve bg-deep-plum p-gutter-lg text-on-deep-plum md:col-span-4 md:mt-12">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-warm-white">{doors.writing.kicker}</span>
                  <span className="font-annotation text-annotation-md text-dusty-pink">{doors.writing.aside}</span>
                </div>
                <div className="h-64 w-full overflow-hidden rounded-xs border border-soft-mauve">
                  <img src="/writing.jpg" alt={doors.writing.alt} className={cover} />                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-warm-white">{doors.writing.title}</h2>
                  <p className="text-pretty text-body-md text-warm-beige">{doors.writing.blurb}</p>
                  <p className="writing-reveal font-annotation text-annotation-md text-dusty-pink">{doors.writing.reveal}</p>
                </div>
                <div className="flex items-center justify-between border-t border-soft-mauve pt-gutter-sm">
                  <span className="font-label text-label-lg uppercase text-warm-white">{doors.writing.cta}</span>
                  <ArrowRight size={18} className="text-dusty-pink" aria-hidden />
                </div>
              </DoorLink>

              <DoorLink href="/girlhood" className="door-girlhood flex flex-col gap-gutter-md rounded-md border border-espresso bg-dusty-pink p-gutter-lg text-on-dusty-pink md:col-span-3 md:-mt-4">
                <Star1 />
                <Star2 />
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase">{doors.girlhood.kicker}</span>
                  <Sparkles size={18} aria-hidden />
                </div>
                <div className="h-56 w-full overflow-hidden rounded-sm border border-espresso">
                  <img src="/archives.jpg" alt={doors.girlhood.alt} className={cover} />                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md">{doors.girlhood.title}</h2>
                  <p className="text-pretty text-body-md">{doors.girlhood.blurb}</p>
                </div>
                <div className="flex items-center justify-between border-t border-espresso pt-gutter-xs">
                  <span className="font-label text-label-lg uppercase">{doors.girlhood.cta}</span>
                  <ArrowRight size={18} aria-hidden />
                </div>
              </DoorLink>

              <DoorLink href="/kitchen" className="door-kitchen flex flex-col items-center gap-gutter-lg rounded-t-arch rounded-b-sm border border-antique-gold bg-warm-beige p-gutter-xl text-on-warm-beige sm:flex-row md:col-span-6 md:col-start-2">
                <Sprig />
                <div className="h-52 w-full shrink-0 overflow-hidden rounded-t-arch rounded-b-xs border border-espresso sm:w-52">
                  <img src="/cooking.jpg" alt={doors.kitchen.alt} className={cover} />                </div>
                <div className="flex flex-col gap-gutter-sm text-left">
                  <span className="font-label text-label-sm uppercase">{doors.kitchen.kicker}</span>
                  <h2 className="font-headline text-headline-md">{doors.kitchen.title}</h2>
                  <p className="text-pretty text-body-md">{doors.kitchen.blurb}</p>
                  <div className="flex items-center gap-gutter-xs pt-gutter-sm">
                    <span className="font-label text-label-lg uppercase">{doors.kitchen.cta}</span>
                    <ArrowRight size={18} aria-hidden />
                  </div>
                </div>
              </DoorLink>

              <DoorLink href="/miscellany" className="door-miscellany flex flex-col gap-gutter-md rounded-lg border border-outline bg-deep-sage p-gutter-lg text-on-deep-sage md:col-span-4 md:col-start-8 md:-mt-6">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-warm-beige">{doors.miscellany.kicker}</span>
                  <span className="font-annotation text-annotation-md text-warm-beige">{doors.miscellany.aside}</span>
                </div>
                <div className="h-44 w-full overflow-hidden rounded-md border border-outline-variant">
                  <img src="/mis.jpg" alt={doors.miscellany.alt} className={cover} />                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-warm-white">{doors.miscellany.title}</h2>
                  <p className="text-pretty text-body-md text-warm-beige">{doors.miscellany.blurb}</p>
                </div>
                <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-xs">
                  <span className="font-label text-label-lg uppercase text-warm-white">{doors.miscellany.cta}</span>
                  <Compass size={18} className="text-antique-gold" aria-hidden />
                </div>
              </DoorLink>
            </section>
          </main>

          <footer className="flex flex-col items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-xl sm:flex-row">
            <p className="font-annotation text-annotation-md text-warm-beige">{home.quote}</p>
            <div className="flex items-center gap-gutter-lg">
              <Link href="/workshop" className="font-label text-label-sm uppercase text-warm-white transition-colors hover:text-dusty-pink">/workshop</Link>
              <span className="font-label text-label-sm text-on-surface-variant">© 2027 ADETOLA</span>
            </div>
          </footer>
        </div>
      </FlightProvider>
    </div>
  );
}
