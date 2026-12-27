import { ArrowUpRight, Code } from "lucide-react";
import { Fragment } from "react";
import { SmartLink } from "@/components/shared/SmartLink";
import type { Project } from "@/types/content";

// The four looks from the design, applied in order. Extra projects cycle through them.
const variants = [
  { card: "lg:col-span-7 bg-espresso-elevated border-antique-gold rounded-xs hover:border-chartreuse", scrim: "bg-linear-to-tr from-espresso-elevated/92 via-espresso-elevated/65 to-espresso-elevated/40", accent: "text-chartreuse", muted: "text-muted-taupe", title: "font-display text-display-md-mobile md:text-display-md text-warm-white", body: "text-body-lg text-warm-beige", role: "text-muted-taupe", rule: "border-muted-taupe/30", tags: "text-warm-white", repo: "text-warm-beige hover:text-warm-white" },
  { card: "lg:col-span-5 bg-espresso border-muted-taupe rounded-sm hover:border-antique-gold", scrim: "bg-linear-to-tr from-espresso/92 via-espresso/65 to-espresso/40", accent: "text-antique-gold", muted: "text-muted-taupe", title: "font-headline text-headline-lg italic text-warm-white", body: "text-body-md text-warm-beige", role: "text-muted-taupe", rule: "border-espresso-elevated", tags: "text-warm-white", repo: "text-warm-beige hover:text-warm-white" },
  { card: "lg:col-span-5 bg-espresso border-espresso-elevated rounded-xs hover:border-chartreuse", scrim: "bg-linear-to-tr from-espresso/92 via-espresso/65 to-espresso/40", accent: "text-chartreuse", muted: "text-muted-taupe", title: "font-headline text-headline-lg text-warm-white", body: "text-body-md text-warm-beige", role: "text-muted-taupe", rule: "border-espresso-elevated", tags: "text-warm-white", repo: "text-warm-beige hover:text-warm-white" },
  { card: "lg:col-span-7 bg-warm-white text-on-warm-white border-warm-beige rounded-xs hover:border-chartreuse", scrim: "bg-linear-to-tr from-warm-white/95 via-warm-white/80 to-warm-white/62", accent: "text-espresso", muted: "text-espresso", title: "font-display text-display-md-mobile md:text-display-md text-espresso", body: "text-body-lg text-espresso", role: "text-espresso", rule: "border-espresso/20", tags: "text-espresso", repo: "text-espresso hover:underline" },
];

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const v = variants[index % variants.length];
  const linkClass = "inline-flex items-center gap-gutter-xs font-label text-label-lg uppercase transition-colors";
  return (
    <article className={`project-card relative flex flex-col justify-between gap-gutter-lg overflow-hidden border p-gutter-xl ${v.card}`}>
      {project.image && (
        <>
          <div
            aria-hidden="true"
            className="project-bg pointer-events-none absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${encodeURI(project.image)}")` }}
          />
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${v.scrim}`} />
        </>
      )}
      <div className="relative z-10 flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm font-label text-label-sm uppercase tabular-nums">
          <span className={v.accent}>Project {String(index + 1).padStart(2, "0")} · {project.kind}</span>
          <span className={v.muted}>{project.year}</span>
        </div>
        <h3 className={v.title}>{project.title}</h3>
        <p className={`text-pretty ${v.body}`}>{project.summary}</p>
        <p className={`project-extra text-body-md ${v.role}`}>Role: {project.role}</p>
      </div>
      <div className={`relative z-10 flex flex-col gap-gutter-md border-t pt-gutter-md ${v.rule}`}>
        <div className={`flex flex-wrap gap-gutter-sm font-label text-label-sm uppercase ${v.tags}`}>
          {project.stack.map((tool, i) => (
            <Fragment key={tool}>
              {i > 0 && <span className={v.muted} aria-hidden="true">·</span>}
              <span>{tool}</span>
            </Fragment>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg">
          {project.url && (
            <SmartLink href={project.url} className={`${linkClass} ${v.accent} hover:opacity-75`}>
              View Project <ArrowUpRight size="1.2em" aria-hidden />
            </SmartLink>
          )}
          {project.repoUrl && (
            <SmartLink href={project.repoUrl} className={`${linkClass} ${v.repo}`}>
              GitHub <Code size="1.2em" aria-hidden />
            </SmartLink>
          )}
        </div>
      </div>
    </article>
  );
}
