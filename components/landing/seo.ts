import type { Metadata, Viewport } from "next";

import { GITHUB, SITE } from "@/content/landing/shared";
import { en } from "@/content/landing/en";
import type { LandingCopy } from "@/content/landing/types";

const URL = { en: `${SITE}/`, sw: `${SITE}/sw` };
const BASE = { en: SITE, sw: `${SITE}/sw` };
const SKY = "#F4F8FB";
const OG_ALT = "Every teacher deserves a companion. Twiga, a free AI teaching assistant for Tanzania's secondary school teachers, on WhatsApp.";

export const viewport: Viewport = { themeColor: SKY };

/** `page` is a path under each home page, such as "gaps"; its title replaces the home title. */
export function metadataFor(t: LandingCopy, page = "", title = t.meta.title): Metadata {
  const { description } = t.meta;
  const at = page ? { en: `${BASE.en}/${page}`, sw: `${BASE.sw}/${page}` } : URL;
  const image = { url: `${SITE}/og.jpg`, secureUrl: `${SITE}/og.jpg`, type: "image/jpeg", width: 1200, height: 630, alt: OG_ALT };
  return {
    title,
    description,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: { canonical: at[t.lang], languages: { en: at.en, sw: at.sw, "x-default": at.en } },
    icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
    manifest: "/site.webmanifest",
    openGraph: { type: "website", siteName: "Twiga", title, description, url: at[t.lang], images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: OG_ALT }] },
  };
}

/** Structured data for search engines: the organisation, the site and the app (English page only), the page and its FAQ. */
export function jsonLd(t: LandingCopy, enDescription = en.meta.description) {
  const strip = (h: string) => h.replace(/<[^>]+>/g, "").trim();
  const org = { "@type": "Organization", "@id": `${SITE}/#org`, name: "Twiga", alternateName: ["Twiga AI", "Twiga Tanzania"], url: `${SITE}/`,
    logo: { "@type": "ImageObject", url: `${SITE}/logo.png`, width: 512, height: 512 }, image: `${SITE}/og.jpg`, description: enDescription,
    areaServed: { "@type": "Country", name: "Tanzania" }, knowsLanguage: ["en", "sw"],
    parentOrganization: { "@type": "Organization", name: "Tanzania AI Community", url: "https://ai.or.tz/" },
    funder: { "@type": "Organization", name: "Meta", url: "https://www.meta.com/" }, award: "Meta Llama Impact Grant 2024",
    sameAs: [GITHUB, "https://solve.mit.edu/solutions/95463", "https://discord.com/invite/bCe2HfZY2C"] };
  const site = { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Twiga", alternateName: "Twiga AI", url: `${SITE}/`, inLanguage: ["en", "sw"], publisher: { "@id": `${SITE}/#org` } };
  const app = { "@type": "SoftwareApplication", "@id": `${SITE}/#app`, name: "Twiga", applicationCategory: "EducationalApplication", operatingSystem: "WhatsApp",
    url: `${SITE}/`, description: enDescription, isAccessibleForFree: true, inLanguage: ["en", "sw"],
    offers: { "@type": "Offer", price: "0", priceCurrency: "TZS" }, audience: { "@type": "EducationalAudience", educationalRole: "teacher" }, publisher: { "@id": `${SITE}/#org` } };
  const faq = { "@type": "FAQPage", "@id": `${URL[t.lang]}#faq`, inLanguage: t.lang,
    mainEntity: t.faq.items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) };
  const page = { "@type": "WebPage", "@id": URL[t.lang], url: URL[t.lang], name: t.meta.title, description: t.meta.description, inLanguage: t.lang,
    isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#app` }, primaryImageOfPage: `${SITE}/og.jpg` };
  const graph = t.lang === "en" ? [org, site, app, page, faq] : [page, faq];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/<\//g, "<\\/");
}
