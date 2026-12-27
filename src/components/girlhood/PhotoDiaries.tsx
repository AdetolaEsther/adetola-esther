"use client";

import { Images } from "lucide-react";
import { useState } from "react";
import { extraPhotos, photos } from "@/content/girlhood/diary";

const frames = [
  { figure: "md:col-span-5 polaroid-tilt-left bg-warm-white border-espresso/20", img: "h-64", text: "text-espresso" },
  { figure: "md:col-span-4 md:mt-10 polaroid-tilt-right bg-warm-white border-espresso/20", img: "h-72", text: "text-espresso" },
  { figure: "md:col-span-3 bg-blush-card border-deep-plum/20", img: "h-48", text: "text-deep-plum" },
];

export function PhotoDiaries() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="photo-diaries" aria-labelledby="diaries-heading" className="flex flex-col gap-gutter-xl border-b border-deep-plum/20 py-section">
      <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
        <div>
          <span className="font-label text-label-sm uppercase text-burgundy">35mm Roll · 01</span>
          <h2 id="diaries-heading" className="font-headline text-headline-lg text-deep-plum">The Photo Diaries</h2>
        </div>
        <button type="button" aria-expanded={expanded} aria-controls="extra-photos" onClick={() => setExpanded(!expanded)} className="inline-flex items-center gap-gutter-xs self-start rounded-full bg-deep-plum px-gutter-lg py-gutter-sm font-label text-label-sm uppercase text-on-deep-plum transition-colors hover:bg-burgundy">
          {expanded ? "Collapse Photo Dump" : `Expand Photo Dump (+${extraPhotos.length})`}
          <Images size={14} aria-hidden />
        </button>
      </div>
      <div className="grid grid-cols-1 items-start gap-gutter-xl md:grid-cols-12">
        {photos.map((photo, i) => {
          const f = frames[i % frames.length];
          return (
            <figure key={photo.caption} className={`border p-gutter-md ${f.figure}`}>
              <img src={photo.src} alt={photo.alt} className={`w-full object-cover ${f.img}`} />
              <figcaption className="flex items-baseline justify-between gap-gutter-sm pt-gutter-sm">
                <span className={`font-annotation text-annotation-md ${f.text}`}>{photo.caption}</span>
                {photo.tag && <span className="shrink-0 font-label text-label-sm uppercase text-burgundy">{photo.tag}</span>}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div id="extra-photos" hidden={!expanded} className="grid grid-cols-1 gap-gutter-xl pt-gutter-md md:grid-cols-2">
        {extraPhotos.map((photo) => (
          <figure key={photo.caption} className="border border-espresso/20 bg-warm-white p-gutter-md">
            <img src={photo.src} alt={photo.alt} className="h-64 w-full object-cover" />
            <figcaption className="pt-gutter-sm font-annotation text-annotation-md text-espresso">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
