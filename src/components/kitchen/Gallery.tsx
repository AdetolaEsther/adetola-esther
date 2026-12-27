"use client";

import { BookOpen, X } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { foodEntries, foodFilters } from "@/content/kitchen";
import type { FoodCategory, FoodEntry } from "@/types/content";

export function Gallery() {
  const [filter, setFilter] = useState<FoodCategory | "all">("all");
  const [dish, setDish] = useState<FoodEntry | null>(null);
  const [open, setOpen] = useState(false);
  const [showRecipe, setShowRecipe] = useState(false);
  const entries = foodEntries.filter((e) => filter === "all" || e.category === filter);

  return (
    <>
      <nav aria-label="Food gallery categories" className="flex flex-wrap items-center gap-gutter-sm border-b border-espresso/20 pb-gutter-lg">
        {foodFilters.map(({ value, label }) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
            className={`rounded-full border px-gutter-md py-gutter-xs font-label text-label-sm uppercase transition-colors ${filter === value ? "border-espresso bg-espresso text-on-espresso" : "border-espresso/25 bg-parchment/60 text-espresso hover:bg-parchment"}`}>
            {label}
          </button>
        ))}
      </nav>

      <main className="py-section">
        <div className="columns-1 gap-gutter-xl space-y-gutter-xl sm:columns-2 lg:columns-3">
          {entries.map((entry) => (
            <article key={entry.id} className="dish-card group break-inside-avoid">
              <button type="button" aria-haspopup="dialog" onClick={() => { setDish(entry); setShowRecipe(false); setOpen(true); }} className="flex w-full flex-col gap-gutter-sm text-left">
                <span className="block overflow-hidden border border-espresso/20 bg-parchment">
                  <img src={entry.image.src} alt={entry.image.alt} loading="lazy" className={`dish-photo w-full object-cover ${entry.height}`} />
                </span>
                <span className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                  <span className="font-headline text-headline-md text-espresso transition-colors group-hover:text-terracotta">{entry.title}</span>
                  {entry.recipe ? (
                    <span className="shrink-0 border-b border-terracotta/50 font-label text-label-sm uppercase text-terracotta">View recipe</span>
                  ) : entry.tag && (
                    <span className="shrink-0 font-label text-label-sm uppercase text-olive-muted">{entry.tag}</span>
                  )}
                </span>
                {entry.cardText && (
                  <span className={`${entry.handwritten ? "font-annotation text-annotation-md" : "text-body-md"} ${entry.accent ? "text-terracotta" : "text-espresso/90"}`}>{entry.cardText}</span>
                )}
              </button>
            </article>
          ))}
        </div>

        <section aria-label="Kitchen closing note" className="mt-section flex flex-col justify-between gap-gutter-md border-t border-espresso/20 pt-gutter-xl sm:flex-row sm:items-center">
          <p className="font-headline text-headline-lg italic text-espresso">“Until the next thing coming out of my kitchen…”</p>
          <span className="font-annotation text-annotation-md text-terracotta">kettle’s usually on</span>
        </section>
      </main>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="dish-title" className="max-w-3xl">
        {dish && (
          <div className="flex flex-col gap-gutter-lg border border-espresso/40 bg-parchment p-gutter-lg text-on-parchment sm:p-gutter-xl">
            <div className="flex items-start justify-between gap-gutter-md border-b border-espresso/15 pb-gutter-sm">
              <div className="flex flex-col gap-0.5">
                {dish.date && <span className="font-label text-label-sm uppercase text-terracotta">{dish.date}</span>}
                <h3 id="dish-title" className="font-headline text-headline-lg leading-tight text-espresso">{dish.title}</h3>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close food entry" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-espresso/30 text-espresso transition-colors hover:bg-warm-beige">
                <X size={14} aria-hidden />
              </button>
            </div>
            <div className="grid grid-cols-1 items-start gap-gutter-lg md:grid-cols-12">
              <div className="border border-espresso/15 bg-warm-white md:col-span-7">
                <img src={dish.image.src} alt={dish.image.alt} className="h-72 w-full object-cover md:h-80" />
              </div>
              <div className="flex flex-col gap-gutter-md md:col-span-5">
                {dish.note && <p className="text-pretty text-body-md text-ink">{dish.note}</p>}
                {dish.annotation && <p className="font-annotation text-annotation-md text-terracotta">{dish.annotation}</p>}
                {dish.recipe && (
                  <button type="button" aria-expanded={showRecipe} onClick={() => setShowRecipe(!showRecipe)} className="inline-flex items-center gap-gutter-xs self-start rounded-full bg-espresso px-gutter-lg py-gutter-sm font-label text-label-sm uppercase text-on-espresso transition-colors hover:bg-terracotta">
                    {showRecipe ? "Hide recipe" : "View recipe"} <BookOpen size={14} aria-hidden />
                  </button>
                )}
              </div>
            </div>
            {dish.recipe && showRecipe && (
              <div className="grid grid-cols-1 gap-gutter-lg border-t border-espresso/20 pt-gutter-lg md:grid-cols-12">
                <div className="flex flex-col gap-gutter-sm md:col-span-5">
                  <div className="flex items-baseline justify-between border-b border-espresso/15 pb-gutter-xs font-label text-label-sm uppercase">
                    <h4 className="text-espresso">Ingredients</h4>
                    <span className="tabular-nums text-olive-muted">{dish.recipe.time}</span>
                  </div>
                  <ul className="flex list-disc flex-col gap-gutter-xs pl-gutter-md text-body-md text-ink">
                    {dish.recipe.ingredients.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="flex flex-col gap-gutter-sm md:col-span-7">
                  <h4 className="border-b border-espresso/15 pb-gutter-xs font-label text-label-sm uppercase text-espresso">Preparation</h4>
                  <ol className="flex list-decimal flex-col gap-gutter-xs pl-gutter-md text-body-md text-ink">
                    {dish.recipe.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                  {dish.recipe.tip && <p className="pt-gutter-xs font-annotation text-annotation-md text-terracotta">{dish.recipe.tip}</p>}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
