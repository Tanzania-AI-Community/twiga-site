import type { Metadata } from "next";

import { lexend } from "@/components/landing/shared/font";
import "@/styles/landing/tokens.css";

export const metadata: Metadata = {
  title: "Page not found | Twiga",
  robots: { index: false, follow: false },
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml" }] },
};

const link = { color: "var(--lake)", textDecoration: "underline", textUnderlineOffset: 3 };

/** Any address no page matches, in English and Swahili. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={lexend.variable}>
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--sky)", color: "var(--pencil)", fontFamily: "var(--font)" }}>
        <main style={{ padding: "var(--pad)", maxWidth: 560 }}>
          <h1 style={{ margin: 0, color: "var(--evergreen)", fontSize: "clamp(28px,4vw,40px)", fontWeight: 600, lineHeight: 1.15 }}>
            This page does not exist.
          </h1>
          <p lang="sw" style={{ margin: "var(--s2) 0 0", color: "var(--pencil-85)", fontSize: 18 }}>
            Ukurasa huu haupo.
          </p>
          <p style={{ margin: "var(--s5) 0 0", display: "flex", gap: "var(--s4)", fontSize: 16 }}>
            <a href="/" style={link}>Go to Twiga</a>
            <a href="/sw" lang="sw" style={link}>Nenda Twiga</a>
          </p>
        </main>
      </body>
    </html>
  );
}
