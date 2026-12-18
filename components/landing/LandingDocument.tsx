import "@/styles/landing/tokens.css";
import "@/styles/landing/base.css";

import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import type { Lang } from "@/content/landing/types";

const lexend = localFont({
  src: "../../styles/landing/fonts/lexend.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-lexend",
});

/* Marks the page as scripted before first paint, so arrivals start hidden; ?review=1 shows placeholder notes. */
const BOOT = "document.documentElement.className+=' js'+(/[?&]review=1/.test(location.search)?' review':'');";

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
