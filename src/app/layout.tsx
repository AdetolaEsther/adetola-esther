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

const restoreMotion = `try{if(localStorage.getItem("motion")==="quiet")document.documentElement.dataset.motion="quiet"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>

      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreMotion }} />
      </head>

      <body>
        <div id="content">{children}</div>
      </body>
    </html>
  );
}
