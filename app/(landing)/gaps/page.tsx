import { GapsPage } from "@/components/landing/GapsPage";
import { COPY } from "@/components/landing/LandingPage";
import { metadataFor } from "@/components/landing/seo";

export const metadata = metadataFor(COPY.en, "gaps/", COPY.en.gaps.pageTitle);

export default function Page() {
  return <GapsPage lang="en" />;
}
