import type { Lang } from "@/content/landing/types";

import { Footer } from "./footer/Footer";
import { Gaps } from "./gaps/Gaps";
import { Header } from "./header/Header";
import { COPY } from "./LandingPage";
import { LandingScripts } from "./LandingScripts";

const HOME = { en: "/", sw: "/sw" };
const GAPS = { en: "/gaps", sw: "/sw/gaps" };

/** The conditions page with its sources, in one language: the landing header and footer around the gaps section, no chapter rail. */
export function GapsPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <>
      <Header t={t} home={HOME[lang]} />
      <main>
        <Gaps t={t} />
      </main>
      <Footer t={t} home={HOME[lang]} other={GAPS[t.other.lang]} />
      <LandingScripts page="gaps" />
    </>
  );
}
