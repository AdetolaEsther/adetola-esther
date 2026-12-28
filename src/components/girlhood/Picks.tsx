"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { books, watchlist, music } from "@/content/girlhood/diary";
import type { Book, Note } from "@/types/content";

const statusStyle: Record<Book["status"], string> = {
  Favourite: "bg-dusty-pink text-espresso",
  Finished: "bg-blush-card text-deep-plum border border-deep-plum/20",
  Reading: "bg-deep-plum text-on-deep-plum",
};
const row = "pick-row flex items-start justify-between gap-gutter-md py-gutter-md text-left";

export function Picks() {
  const [note, setNote] = useState<Note | null>(null);
  const [open, setOpen] = useState(false);
  const show = (next: Note) => { setNote(next); setOpen(true); };

  return (
    <>
      <section className="grid grid-cols-1 items-start gap-gutter-xl border-b border-deep-plum/20 py-section lg:grid-cols-12">
        <div id="reading" className="flex flex-col gap-gutter-lg lg:col-span-6 lg:border-r lg:border-deep-plum/20 lg:pr-gutter-xl">
          <div className="flex items-baseline justify-between border-b border-deep-plum/25 pb-gutter-sm">
            <h2 className="font-headline text-headline-lg text-deep-plum">The Reading List</h2>
            <span className="font-annotation text-annotation-md text-burgundy">click for notes</span>
          </div>
          <div className="flex flex-col divide-y divide-deep-plum/15">
            {books.map((book) => (
              <button key={book.title} type="button" className={row} onClick={() => show({ type: "Book", title: `${book.title} — ${book.author}`, note: book.note })}>
                <span>
                  <span className="block font-headline text-headline-md text-deep-plum">{book.title}</span>
                  <span className="block text-body-md text-espresso">{book.author} · {book.genre}</span>
                </span>
                <span className={`shrink-0 rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm uppercase ${statusStyle[book.status]}`}>{book.status}</span>
              </button>
            ))}
          </div>
        </div>
        <div id="watchlist" className="flex flex-col gap-gutter-lg lg:col-span-6">
          <div className="flex items-baseline justify-between border-b border-deep-plum/25 pb-gutter-sm">
            <h2 className="font-headline text-headline-lg text-deep-plum">The Watchlist</h2>
            <span className="font-annotation text-annotation-md text-burgundy">cinema &amp; series</span>
          </div>
          <div className="flex flex-col divide-y divide-deep-plum/15">
            {watchlist.map((item) => (
              <button key={item.title} type="button" className={row} onClick={() => show({ type: item.type, title: item.fullTitle, note: item.note })}>
                <span>
                  <span className="block font-headline text-headline-md text-deep-plum">{item.title}</span>
                  <span className="block text-body-md text-espresso">{item.byline}</span>
                </span>
                <span className="shrink-0 font-label text-label-sm uppercase tabular-nums text-burgundy">{item.rating}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="repeat" aria-labelledby="repeat-heading" className="my-section flex flex-col gap-gutter-xl bg-deep-plum p-gutter-xl text-on-deep-plum md:p-section">
        <div className="flex flex-col justify-between gap-gutter-md border-b border-soft-mauve/40 pb-gutter-md sm:flex-row sm:items-end">
          <div>
            <span className="font-label text-label-sm uppercase text-dusty-pink">Soundtrack</span>
            <h2 id="repeat-heading" className="font-headline text-headline-lg text-warm-white">Currently on Repeat</h2>
          </div>
          <span className="font-annotation text-annotation-md text-dusty-pink">for coding, cooking &amp; evening walks</span>
        </div>
        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
          {music.map((track) => (
            <div
              key={track.title}
              className="flex flex-col gap-gutter-xs border border-soft-mauve/40 p-gutter-lg transition-colors hover:border-dusty-pink"
            >
              <span className="font-label text-label-sm uppercase text-dusty-pink">
                {track.label}
              </span>

              <span className="font-headline text-headline-md text-warm-white">
                {track.title}
              </span>

              <span className="text-body-md text-warm-beige">
                {track.byline}
              </span>

              <iframe
                src={track.embedUrl}
                width="100%"
                height="352"
                style={{ borderRadius: "12px", border: 0 }}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title={`Listen to ${track.fullTitle} on Spotify`}
              />

              <a
                href={track.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-sm text-dusty-pink transition-opacity hover:opacity-70"
              >
                Open in Spotify ↗
              </a>
            </div>
          ))}
        </div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="pick-title" className="max-w-md">
        <div className="flex flex-col gap-gutter-md border border-deep-plum bg-blush-paper p-gutter-xl">
          <div className="flex items-start justify-between gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-burgundy">{note?.type}</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close note" className="flex h-8 w-8 items-center justify-center rounded-full border border-deep-plum/30 text-deep-plum transition-colors hover:bg-dusty-pink">
              <X size={14} aria-hidden />
            </button>
          </div>
          <h3 id="pick-title" className="font-headline text-headline-md text-deep-plum">{note?.title}</h3>
          <p className="text-body-md text-espresso">{note?.note}</p>
        </div>
      </Modal>
    </>
  );
}
