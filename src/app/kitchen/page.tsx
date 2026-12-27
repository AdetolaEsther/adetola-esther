import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/kitchen/Gallery";
import { Grain } from "@/components/shared/Grain";
import { BackToTop } from "@/components/ui/BackToTop";
import "@/styles/kitchen.css";

export const metadata: Metadata = { title: "The Kitchen" };

const footerLink = "font-label text-label-sm uppercase text-espresso transition-colors hover:text-terracotta";
const rooms = [["/", "← ADETOLA’s World"], ["/workshop", "Workshop"], ["/writing", "Writing Room"], ["/girlhood", "Girlhood Files"]];

export default function KitchenPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-warm-beige font-body text-on-warm-beige selection:bg-terracotta selection:text-warm-white">
      <Grain id="kitchenGrain" frequency={0.8} />
      <div className="relative z-10 mx-auto max-w-[1360px] px-gutter-lg md:px-page-margin">
        <header className="flex flex-col gap-gutter-md pb-gutter-md pt-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <Link href="/" className={`${footerLink} inline-flex items-center gap-gutter-xs`}><ArrowLeft size={14} aria-hidden /> ADETOLA’s World</Link>
            <div className="flex items-center gap-gutter-md">
              <span className="font-annotation text-annotation-md text-terracotta">kitchen archive · collection 04</span>
              <svg className="h-5 w-5 text-espresso" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 15 C9 10, 15 10, 17 13 C15 17, 10 18, 7 15 Z" fill="#8F432E" />
                <circle cx="16.5" cy="10.2" r="2.2" fill="#292321" />
                <path d="M18.5 9.8 L21.2 10.6 L18.5 11.4 Z" fill="#B89A5A" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-gutter-md py-gutter-md md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-display-lg-mobile leading-none text-espresso md:text-display-lg">THE KITCHEN</h1>
              <p className="mt-gutter-sm max-w-xl text-pretty text-body-lg text-espresso">Things I’ve made, things I’ve eaten, and everything in between.</p>
            </div>
            <span className="font-annotation text-annotation-md text-olive-muted md:text-right">mostly eyeballed, rarely measured</span>
          </div>
        </header>

        <Gallery />

        <footer className="flex flex-col items-center justify-between gap-gutter-md border-t border-espresso/25 py-gutter-xl sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            {rooms.map(([href, label]) => <Link key={href} href={href} className={footerLink}>{label}</Link>)}
          </div>
          <BackToTop className="text-terracotta hover:text-espresso" />
        </footer>
      </div>
    </div>
  );
}
