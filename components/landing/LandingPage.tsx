import { en } from "@/content/landing/en";
import { sw } from "@/content/landing/sw";
import type { Lang } from "@/content/landing/types";

import { Close } from "./close/Close";
import { Conditions } from "./conditions/Conditions";
import { Faq } from "./faq/Faq";
import { Film } from "./film/Film";
import { Footer } from "./footer/Footer";
import { Header } from "./header/Header";
import { Hero } from "./hero/Hero";
import { LandingScripts } from "./LandingScripts";
import { Offers } from "./offers/Offers";
import { Partners } from "./partners/Partners";
import { Rail } from "./rail/Rail";
import { jsonLd } from "./seo";
import { Stories } from "./stories/Stories";
import { Team } from "./team/Team";
import { Voices } from "./voices/Voices";

export const COPY = { en, sw };

/** The landing page in one language. To add, remove or reorder a section, change the list in <main>. */
export function LandingPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(t) }} />
      <Header t={t} />
      <Rail t={t} />
      <main>
        <Hero t={t} />
        <Conditions t={t} />
        <Film t={t} />
        <Offers t={t} />
        <Voices t={t} />
        <Partners t={t} />
        <Team t={t} />
        <Stories t={t} />
        <Faq t={t} />
        <Close t={t} />
      </main>
      <Footer t={t} />
      <LandingScripts />
    </>
  );
}
