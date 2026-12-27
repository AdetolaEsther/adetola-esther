"use client";

import { useState } from "react";
import { SmartLink } from "@/components/shared/SmartLink";
import { archive, archiveFilters } from "@/content/writing";
import type { ArchiveCategory } from "@/types/content";

const categoryStyle: Record<ArchiveCategory, { label: string; color: string }> = {
  essays: { label: "Essays & Stories", color: "text-burgundy" },
  technical: { label: "Technical", color: "text-deep-plum" },
  learning: { label: "Learning", color: "text-dusty-mauve-ink" },
};

export function Archive() {
  const [filter, setFilter] = useState<ArchiveCategory | "all">("all");
  const rows = archive.filter((entry) => filter === "all" || entry.category === filter);

  return (
    <section id="archive" aria-labelledby="archive-heading" className="flex flex-col gap-gutter-xl border-b border-deep-plum/30 py-section">
      <div className="flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-burgundy">Complete Index</span>
          <h2 id="archive-heading" className="font-headline text-headline-lg text-deep-plum">Selected Writing &amp; Archive</h2>
        </div>
        <div role="group" aria-label="Filter archive by category" className="flex flex-wrap items-center gap-gutter-sm">
          {archiveFilters.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
              className={`rounded-full border px-gutter-md py-gutter-xs font-label text-label-sm uppercase transition-colors ${filter === value ? "border-deep-plum bg-deep-plum text-on-deep-plum" : "border-deep-plum/40 text-deep-plum hover:border-deep-plum"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="flex flex-col divide-y divide-deep-plum/20 border-y border-deep-plum/30">
        {rows.map((entry) => (
          <article key={entry.title} className="archive-row grid grid-cols-1 items-baseline gap-gutter-md py-gutter-lg md:grid-cols-12">
            <span className={`font-label text-label-sm uppercase md:col-span-2 ${categoryStyle[entry.category].color}`}>{categoryStyle[entry.category].label}</span>
            <div className="flex flex-col gap-gutter-xs md:col-span-6">
              <SmartLink href={entry.url} className="group">
                <h3 className="article-link-title inline font-headline text-headline-md text-deep-plum">{entry.title}</h3>
              </SmartLink>
              <p className="text-body-md text-ink">{entry.dek}</p>
            </div>
            <span className="font-label text-label-sm uppercase text-dusty-mauve-ink md:col-span-2">{entry.source}</span>
            <span className="font-label text-label-sm uppercase tabular-nums text-ink md:col-span-2 md:text-right">{entry.readTime} · {entry.date}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
