import type { MetadataRoute } from "next";

import { SITE } from "@/content/landing/shared";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/admin" }, sitemap: `${SITE}/sitemap.xml` };
}
