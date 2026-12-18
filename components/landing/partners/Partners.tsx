import "./partners.css";

import { PARTNERS } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { EXT } from "../shared/ui";

/** Partners: big logos standing on their own, each with its name, what it does for Twiga and its role. */
export function Partners({ t }: { t: LandingCopy }) {
  return (
    <section className="credits" id="partners" data-ch="4">
      <h2 className="credits__t" data-reveal>{t.partners.title}</h2>
      <ul className="pt" data-reveal>
        {PARTNERS.map((p) => (
          <li key={p.file}>
            <a className="pt__logo" href={p.url} {...EXT}>
              <img
                className={p.h > p.w ? "tall" : /^(aaltoai|kthais)/.test(p.file) ? "wordy" : undefined}
                src={`/landing/partners/${p.file}`}
                width={p.w}
                height={p.h}
                alt={p.alt}
                loading="lazy"
              />
            </a>
            <h3 className="pt__n">{p.name}</h3>
            <p className="pt__d">{p.line}</p>
            <p className="pt__r">{p.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
