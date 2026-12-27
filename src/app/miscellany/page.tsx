import type { Metadata } from "next";
import Link from "next/link";
import { miscItems } from "@/content/miscellany";

export const metadata: Metadata = { title: "Miscellany" };

/** Holding page until the Miscellany design is supplied. */
export default function MiscellanyPage() {
  return (
    <main className="min-h-screen bg-deep-sage px-gutter-lg py-section text-on-deep-sage md:px-page-margin">
      <div className="mx-auto flex max-w-3xl flex-col gap-gutter-lg">
        <Link href="/" className="font-label text-label-sm uppercase">← ADETOLA’s World</Link>
        <h1 className="font-display text-display-md">The Miscellany</h1>
        <p className="text-body-lg">Still being arranged.</p>
        <ul className="flex flex-col gap-gutter-md">
          {miscItems.map((item) => (
            <li key={item.id} className="border-t border-outline pt-gutter-md">
              <h2 className="font-headline text-headline-md">{item.title}</h2>
              <p className="text-body-md">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
