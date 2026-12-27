import { ArrowDown, ArrowLeft, ArrowUpRight, FileText, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SmartLink } from "@/components/shared/SmartLink";
import { BackToTop } from "@/components/ui/BackToTop";
import { ProjectCard } from "@/components/workshop/ProjectCard";
import { links, site } from "@/content/site";
import { experience, profile, projects, stack } from "@/content/workshop";
import "@/styles/workshop.css";

export const metadata: Metadata = { title: "The Workshop" };

const sections = ["About", "Stack", "Projects", "Experience", "Contact"];
const shell = "mx-auto max-w-[1360px] px-gutter-lg md:px-page-margin";
const eyebrow = "font-label text-label-sm uppercase text-chartreuse";
const pill = "inline-flex items-center gap-gutter-xs rounded-full px-gutter-lg py-gutter-md font-label text-label-lg uppercase transition-colors";
const outlinePill = `${pill} border border-muted-taupe text-warm-white`;

export default function WorkshopPage() {
  return (
    <div className="workshop-grid-bg min-h-screen bg-espresso font-body text-on-espresso selection:bg-chartreuse selection:text-on-chartreuse">
      <header className="sticky top-0 z-40 border-b border-espresso-elevated bg-espresso">
        <div className={`${shell} flex flex-wrap items-center justify-between gap-gutter-md py-gutter-md`}>
          <div className="flex items-center gap-gutter-md">
            <Link href="/" className="group inline-flex items-center gap-gutter-xs">
              <span className="font-display text-headline-md text-warm-white transition-colors group-hover:text-chartreuse">{site.name}</span>
              {/* bird */}
              <svg className="h-5 w-5 text-antique-gold" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M8 14 C10 10, 15 10, 17 13 C15 16, 11 17, 8 14 Z" fill="currentColor" opacity="0.85" />
                <circle cx="16.5" cy="10.5" r="2.2" fill="#F5F0E9" />
                <path d="M18.5 10.2 L21 11 L18.5 11.8 Z" fill="#CFE05B" />
              </svg>
            </Link>
            <span className="text-muted-taupe" aria-hidden="true">/</span>
            <span className={eyebrow}>The Workshop</span>
          </div>
          {/* Wraps to its own scrollable row on small screens. */}
          <nav aria-label="Workshop sections" className="order-last flex w-full items-center gap-gutter-lg overflow-x-auto md:order-none md:w-auto">
            {sections.map((name) => (
              <a key={name} href={`#${name.toLowerCase()}`} className="py-1 font-label text-label-sm uppercase text-warm-beige transition-colors hover:text-chartreuse">{name}</a>
            ))}
          </nav>
          <a href="#contact" className="inline-flex items-center gap-gutter-xs rounded-full bg-chartreuse px-gutter-md py-gutter-xs font-label text-label-sm uppercase text-on-chartreuse transition-colors hover:bg-warm-white">
            View CV <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
      </header>

      <main className={shell}>
        <section aria-labelledby="hero-title" className="grid grid-cols-1 items-end gap-gutter-xl border-b border-espresso-elevated py-section lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-lg lg:col-span-8">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-label text-label-lg uppercase text-chartreuse">{profile.role}</span>
              <span className="h-px w-8 bg-muted-taupe" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tabular-nums text-muted-taupe">{profile.years}</span>
            </div>
            <h1 id="hero-title" className="text-balance font-display text-display-lg-mobile text-warm-white md:text-display-lg">
              {profile.headline.before} <span className="italic text-warm-beige">{profile.headline.accent}</span> {profile.headline.after}
            </h1>
            <p className="max-w-prose text-pretty text-body-lg text-muted-taupe">{profile.summary}</p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <SmartLink href={links.cv} className={`${pill} bg-warm-white text-on-warm-white hover:bg-chartreuse`}>View CV <FileText size={16} aria-hidden /></SmartLink>
              <SmartLink href={links.github} className={`${outlinePill} hover:border-chartreuse hover:text-chartreuse`}>GitHub <ArrowUpRight size={14} aria-hidden /></SmartLink>
              <SmartLink href={links.linkedin} className={`${outlinePill} hover:border-antique-gold hover:text-antique-gold`}>LinkedIn <ArrowUpRight size={14} aria-hidden /></SmartLink>
            </div>
          </div>
          <div className="flex flex-col items-start justify-between gap-gutter-xl lg:col-span-4 lg:items-end">
            <svg className="h-48 w-48 text-antique-gold opacity-80" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="46" stroke="#A89D91" strokeWidth="0.8" />
              <line x1="20" y1="100" x2="180" y2="100" stroke="#A89D91" strokeWidth="0.7" />
              <line x1="100" y1="20" x2="100" y2="180" stroke="#A89D91" strokeWidth="0.7" />
              <circle cx="146" cy="54" r="4" fill="#CFE05B" />
              <path d="M100 100 L146 54" stroke="#CFE05B" strokeWidth="1.2" />
            </svg>
            <a href="#about" className="inline-flex items-center gap-gutter-sm font-label text-label-sm uppercase text-warm-beige transition-colors hover:text-chartreuse">
              Scroll to explore <ArrowDown size={16} className="scroll-cue-arrow" aria-hidden />
            </a>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="grid grid-cols-1 items-start gap-gutter-xl border-b border-espresso-elevated py-section lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-xs lg:col-span-4">
            <span className={eyebrow}>01 · About</span>
            <h2 id="about-heading" className="font-headline text-headline-lg text-warm-white">{profile.aboutTitle}</h2>
            <span className="font-annotation text-annotation-md text-antique-gold">{profile.aboutNote}</span>
          </div>
          <div className="flex flex-col gap-gutter-xl lg:col-span-8">
            <p className="max-w-prose text-pretty text-body-lg text-warm-white">{profile.about}</p>
            <p className="max-w-prose text-pretty text-body-md text-muted-taupe">{profile.aside}</p>
            <dl className="grid grid-cols-1 gap-gutter-lg border-t border-espresso-elevated pt-gutter-lg sm:grid-cols-3">
              {profile.stats.map((stat, i) => (
                <div key={stat.label} className="flex flex-col-reverse gap-gutter-xs">
                  <dt className="font-label text-label-sm uppercase text-warm-beige">{stat.label}</dt>
                  <dd className={`font-display text-display-md-mobile tabular-nums md:text-display-md ${["text-chartreuse", "text-warm-white", "text-antique-gold"][i % 3]}`}>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-heading" className="flex flex-col gap-gutter-xl border-b border-espresso-elevated py-section">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className={eyebrow}>02 · Technical Stack</span>
              <h2 id="stack-heading" className="font-headline text-headline-lg text-warm-white">Tools of the Trade</h2>
            </div>
            <p className="max-w-md text-body-md text-muted-taupe">{profile.stackNote}</p>
          </div>
          <div className="grid grid-cols-1 gap-x-gutter-xl gap-y-gutter-lg md:grid-cols-2">
            {stack.map((group, i) => {
              const gold = i === 0 || i === 3;
              return (
                <div key={group.title} className={`flex flex-col gap-gutter-md border-t pt-gutter-lg ${gold ? "border-antique-gold" : "border-muted-taupe"}`}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-headline text-headline-md text-warm-white">{group.title}</h3>
                    <span className={`font-label text-label-sm tabular-nums ${gold ? "text-antique-gold" : "text-muted-taupe"}`}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <ul className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((item) => (
                      <li key={item} className={`stack-chip rounded-xs border border-espresso-elevated bg-espresso-elevated px-gutter-md py-gutter-xs text-body-md text-warm-white ${i % 2 ? "hover:border-antique-gold hover:text-antique-gold" : "hover:border-chartreuse hover:text-chartreuse"}`}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-heading" className="flex flex-col gap-gutter-xl border-b border-espresso-elevated py-section">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className={eyebrow}>03 · Selected Projects</span>
              <h2 id="projects-heading" className="font-headline text-headline-lg text-warm-white">Built &amp; Shipped</h2>
            </div>
            <span className="font-annotation text-annotation-md text-warm-beige">{profile.projectsNote}</span>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-12">
            {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="grid grid-cols-1 items-start gap-gutter-xl border-b border-espresso-elevated py-section lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-xs lg:col-span-4">
            <span className={eyebrow}>04 · Experience</span>
            <h2 id="experience-heading" className="font-headline text-headline-lg text-warm-white">Career Timeline</h2>
          </div>
          <div className="flex flex-col lg:col-span-8">
            {experience.map((job, i) => (
              <article key={job.id} className="grid grid-cols-1 gap-gutter-md border-t border-espresso-elevated py-gutter-lg last:border-b sm:grid-cols-12">
                <div className="flex flex-col gap-gutter-xs sm:col-span-4">
                  <span className={`font-label text-label-sm uppercase tabular-nums ${["text-chartreuse", "text-antique-gold", "text-muted-taupe"][i % 3]}`}>{job.period}</span>
                  <h3 className="font-title text-title-lg text-warm-white">{job.company}</h3>
                </div>
                <div className="flex flex-col gap-gutter-xs sm:col-span-8">
                  <span className="font-headline text-headline-md text-warm-beige">{job.role}</span>
                  <p className="text-pretty text-body-md text-muted-taupe">{job.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="flex flex-col items-start gap-gutter-lg py-section">
          <span className={eyebrow}>05 · Contact</span>
          <h2 id="contact-heading" className="max-w-3xl text-balance font-display text-display-md-mobile text-warm-white md:text-display-md">
            {profile.contact.before} <span className="italic text-antique-gold">{profile.contact.accent}</span> {profile.contact.after}
          </h2>
          <p className="max-w-prose text-pretty text-body-lg text-muted-taupe">{profile.contact.body}</p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <SmartLink href={`mailto:${links.email}`} className={`${pill} break-all bg-chartreuse text-on-chartreuse hover:bg-warm-white`}>{links.email} <Mail size={16} aria-hidden /></SmartLink>
            <SmartLink href={links.cv} className={`${outlinePill} hover:border-antique-gold hover:text-antique-gold`}>Download CV</SmartLink>
            <SmartLink href={links.github} className={`${pill} text-warm-beige hover:text-chartreuse`}>GitHub</SmartLink>
            <SmartLink href={links.linkedin} className={`${pill} text-warm-beige hover:text-chartreuse`}>LinkedIn</SmartLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-espresso-elevated">
        <div className={`${shell} flex flex-col items-center justify-between gap-gutter-md py-gutter-xl sm:flex-row`}>
          <Link href="/" className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-warm-beige transition-colors hover:text-chartreuse">
            <ArrowLeft size={14} aria-hidden /> Return to ADETOLA’s World
          </Link>
          <p className="font-annotation text-annotation-md text-muted-taupe">{profile.footerNote}</p>
          <BackToTop className="text-warm-white hover:text-chartreuse" />
        </div>
      </footer>
    </div>
  );
}
