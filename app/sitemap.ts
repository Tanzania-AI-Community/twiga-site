import type { MetadataRoute } from "next";

import { SITE } from "@/content/landing/shared";

/** The day the landing page copy last changed; update it with the copy. */
const LASTMOD = "2026-12-11";
const HOME = { en: `${SITE}/`, sw: `${SITE}/sw/` };
const languages = { en: HOME.en, sw: HOME.sw, "x-default": HOME.en };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: HOME.en, lastModified: LASTMOD, alternates: { languages } },
    { url: HOME.sw, lastModified: LASTMOD, alternates: { languages } },
    ...["/gaps/", "/sw/gaps/", "/guide/teachers", "/guide/developers"].map((p) => ({ url: `${SITE}${p}` })),
  ];
}
