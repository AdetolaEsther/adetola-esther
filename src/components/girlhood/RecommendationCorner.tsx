"use client";

import { MailCheck, PencilLine, X } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { submitRecommendation } from "@/lib/recommendations";
import { recommendationCategories, type RecommendationInput } from "@/types/content";

const empty: RecommendationInput = { category: recommendationCategories[0], title: "", why: "", name: "" };
const field = "w-full border border-deep-plum/30 bg-warm-white px-gutter-md py-gutter-sm text-body-md text-ink placeholder:text-dusty-mauve-ink focus:border-deep-plum aria-[invalid=true]:border-error";
const label = "font-label text-label-sm uppercase text-deep-plum";
const primary = "rounded-full bg-deep-plum px-gutter-lg py-gutter-sm font-label text-label-sm uppercase text-on-deep-plum transition-colors hover:bg-burgundy disabled:opacity-60";
const secondary = "rounded-full border border-deep-plum px-gutter-lg py-gutter-sm font-label text-label-sm uppercase text-deep-plum transition-colors hover:bg-dusty-pink/30";

type Status = "editing" | "sending" | "delivered" | "unsent";

export function RecommendationCorner() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<{ title?: string; why?: string }>({});
  const [status, setStatus] = useState<Status>("editing");
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

  const set = (key: keyof RecommendationInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues({ ...values, [key]: e.target.value });
    setErrors({ ...errors, [key]: undefined });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = {
      title: values.title.trim() ? undefined : "Tell me what you’re recommending.",
      why: values.why.trim() ? undefined : "Add a line on why it belongs.",
    };
    setErrors(next);
    if (next.title || next.why) {
      e.currentTarget.querySelector<HTMLElement>(next.title ? "#rec-title" : "#rec-why")?.focus();
      return;
    }
    setStatus("sending");
    try {
      const result = await submitRecommendation(values);
      setStatus(result.delivered ? "delivered" : "unsent");
    } catch {
      setStatus("unsent");
    }
  }

  async function copyNote() {
    const text = `${values.category}: ${values.title}\n\n${values.why}${values.name ? `\n\n— ${values.name}` : ""}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  function reset() { setValues(empty); setErrors({}); setStatus("editing"); setCopy("idle"); }

  function close() {
    setOpen(false);
    if (status === "delivered") reset();
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="group fixed bottom-gutter-lg right-gutter-lg z-30 max-w-[230px] border border-deep-plum/40 bg-parchment px-gutter-md py-gutter-sm text-left shadow-xs transition-transform hover:-translate-y-1">
        <span className="washi-tape mx-auto -mt-4 mb-1.5 hidden sm:block h-2.5 w-12 -rotate-1" aria-hidden="true" />
        <span className="flex items-start justify-between gap-gutter-sm">
          <span>
            <span className="sr-only font-headline text-title-lg leading-snug text-deep-plum sm:not-sr-only sm:block">Think you have better taste?</span>
            <span className="mt-0.5 block font-annotation text-annotation-md leading-tight text-burgundy">Put me on something.</span>
          </span>
          <PencilLine size={16} className="mt-0.5 shrink-0 text-deep-plum transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </button>

      <Modal open={open} onClose={close} labelledBy="rec-heading" className="max-w-lg">
        <div className="relative flex flex-col gap-gutter-md border border-deep-plum bg-parchment p-gutter-lg text-on-parchment sm:p-gutter-xl">
          <div className="washi-tape absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-1" aria-hidden="true" />
          <div className="flex items-start justify-between gap-gutter-md border-b border-deep-plum/20 pb-gutter-sm">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm uppercase text-burgundy">Editorial Correspondence · Lagos</span>
              <h3 id="rec-heading" className="font-headline text-headline-lg leading-tight text-deep-plum">Put me on something.</h3>
            </div>
            <button type="button" onClick={close} aria-label="Close recommendation card" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-deep-plum/30 text-deep-plum transition-colors hover:bg-dusty-pink/40">
              <X size={14} aria-hidden />
            </button>
          </div>

          {status === "editing" || status === "sending" ? (
            <form noValidate onSubmit={onSubmit} className="flex flex-col gap-gutter-md">
              <p className="text-pretty text-body-md text-ink">Books, films, albums, neighbourhood spots, or anything worth obsessing over—send a note for what I should read, watch, listen to, or explore next.</p>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="rec-category" className={label}>Category</label>
                <select id="rec-category" value={values.category} onChange={set("category")} className={field}>
                  {recommendationCategories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="rec-title" className={label}>What are you recommending?</label>
                <input id="rec-title" type="text" required maxLength={150} value={values.title} onChange={set("title")} aria-invalid={!!errors.title} aria-describedby={errors.title ? "rec-title-error" : undefined} placeholder="Title, artist, place, or piece" className={field} />
                {errors.title && <p id="rec-title-error" role="alert" className="text-body-md text-error">{errors.title}</p>}
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="rec-why" className={label}>Why does it belong in the files?</label>
                <textarea id="rec-why" rows={3} required maxLength={1000} value={values.why} onChange={set("why")} aria-invalid={!!errors.why} aria-describedby={errors.why ? "rec-why-error" : undefined} placeholder="A line or two on why you love it..." className={field} />
                {errors.why && <p id="rec-why-error" role="alert" className="text-body-md text-error">{errors.why}</p>}
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="rec-name" className={label}>Your name <span className="text-dusty-mauve-ink">(optional)</span></label>
                <input id="rec-name" type="text" maxLength={80} value={values.name} onChange={set("name")} placeholder="Signed, a friend with good taste" className={field} />
              </div>
              <div className="flex items-center justify-between gap-gutter-md border-t border-deep-plum/20 pt-gutter-xs">
                <span className="font-annotation text-annotation-md text-burgundy">stamped &amp; filed</span>
                <button type="submit" disabled={status === "sending"} className={primary}>{status === "sending" ? "Sending…" : "Send recommendation"}</button>
              </div>
            </form>
          ) : (
            <div role="status" className="flex flex-col items-start gap-gutter-md py-gutter-lg">
              <div className="inline-flex items-center gap-gutter-xs border border-deep-plum/30 bg-blush-card px-gutter-md py-gutter-xs">
                <MailCheck size={14} className="text-burgundy" aria-hidden />
                <span className="font-label text-label-sm uppercase text-deep-plum">{status === "delivered" ? "Note Received" : "Not sent yet"}</span>
              </div>
              <p className="text-pretty font-headline text-headline-md italic text-deep-plum">
                {status === "delivered" ? "“Well, well. Let’s see if your taste is as good as you think. Thank you!”" : "“The postbox isn’t connected yet.”"}
              </p>
              <p className="text-body-md text-ink">
                {status === "delivered" ? "Your note has been tucked into the correspondence pile for the next issue." : "Nothing has been delivered. You can copy your note and share it directly."}
              </p>
              {copy === "failed" && <p className="text-body-md text-error">Couldn’t copy automatically. Go back to select your text.</p>}
              <div className="flex w-full flex-wrap items-center gap-gutter-md border-t border-deep-plum/20 pt-gutter-sm">
                {status === "delivered" ? (
                  <button type="button" onClick={reset} className={secondary}>Send another</button>
                ) : (
                  <>
                    <button type="button" onClick={copyNote} className={primary}>{copy === "copied" ? "Copied" : "Copy note"}</button>
                    <button type="button" onClick={() => { setStatus("editing"); setCopy("idle"); }} className={secondary}>Edit note</button>
                  </>
                )}
                <button type="button" onClick={close} className="font-annotation text-annotation-md text-burgundy transition-colors hover:text-deep-plum">back to the diary →</button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
