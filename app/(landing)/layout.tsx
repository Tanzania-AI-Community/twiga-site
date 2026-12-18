import type { ReactNode } from "react";

import { LandingDocument } from "@/components/landing/LandingDocument";
import { COPY } from "@/components/landing/LandingPage";
import { metadataFor } from "@/components/landing/seo";

export { viewport } from "@/components/landing/seo";
export const metadata = metadataFor(COPY.en);

export default function Layout({ children }: { children: ReactNode }) {
  return <LandingDocument lang="en">{children}</LandingDocument>;
}
