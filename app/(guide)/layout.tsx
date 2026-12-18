import "@/styles/landing/tokens.css";
import "./guide.css";

import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { lexend } from "@/components/landing/shared/font";

export const metadata: Metadata = {
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

/** The guide's own document: Lexend and the brand colours, apart from the admin. */
export default function GuideRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${lexend.variable} scroll-smooth antialiased`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
