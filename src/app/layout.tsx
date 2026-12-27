import type { Metadata } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/caveat";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
};

// Applies a saved Quiet Mode before first paint.
const restoreMotion = `try{if(localStorage.getItem("motion")==="quiet")document.documentElement.dataset.motion="quiet"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreMotion }} />
      </head>
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-warm-white focus:p-3 focus:text-espresso">Skip to content</a>
        <div id="content">{children}</div>
        {site.sampleContent && (
          <p className="pointer-events-none fixed bottom-2 left-2 z-30 rounded-full bg-espresso/90 px-3 py-1 text-[11px] text-warm-white">Preview · sample content</p>
        )}
      </body>
    </html>
  );
}
