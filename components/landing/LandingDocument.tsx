import "@/styles/landing/tokens.css";
import "@/styles/landing/base.css";

import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";

import type { Lang } from "@/content/landing/types";

import { lexend } from "./shared/font";

/* Marks the page as scripted before first paint, so arrivals start hidden; ?review=1 shows placeholder notes.
   If LandingScripts has not started after 4 seconds, the mark comes off and everything shows without motion. */
const BOOT = "document.documentElement.className+=' js'+(/[?&]review=1/.test(location.search)?' review':'');" +
  "window.twigaFallback=setTimeout(function(){document.documentElement.classList.remove('js')},4000);";

/** The landing page's own document: its language, font and base styles, apart from the guide and admin. */
export function LandingDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={lexend.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
