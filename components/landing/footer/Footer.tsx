import "./footer.css";

import { GITHUB, SITE } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { EXT, Rich } from "../shared/ui";

/** On a page other than home, `home` is the home page (for the support form) and `other` the same page in the other language. */
export function Footer({ t, home = "", other = t.other.href }: { t: LandingCopy; home?: string; other?: string }) {
  const f = t.footer;
  return (
    <footer className="foot" id="join" data-ch="5" data-tone="dark" data-ts="bottom 104%" data-te="bottom top">
      <div className="foot__top">
        <div className="foot__intro">
          <h2 className="foot__t">{f.title}</h2>
          <p className="foot__lead">{f.lede}</p>
          <div className="foot__qr">
            <img src="/landing/footer/qr-whatsapp.svg" width={96} height={96} alt={f.qrAlt} />
            <Rich html={f.qrText} />
          </div>
        </div>
        <ul className="foot__l">
          {f.joins.map((j) => (
            <li key={j.who}>
              <p className="label">{j.who}</p>
              {j.href === "#support" ? <a href={home + j.href} data-fill="school">{j.link}</a> : <a href={j.href} {...EXT}>{j.link}</a>}
              <p className="foot__p">{j.line}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="foot__bar">
        <svg className="foot__mark" aria-hidden="true"><use href="#twiga-mark" /></svg>
        <p>{f.copyright}</p>
        <p className="foot__links">
          <a href={GITHUB} {...EXT}>GitHub</a>
          <a href="/guide/developers">{f.devGuide}</a>
          <a href={SITE} {...EXT}>twiga.ai.or.tz</a>
          <a href={other} hrefLang={t.other.lang} lang={t.other.lang}>{t.other.name}</a>
        </p>
        <a href="#top" className="foot__toplink">{f.top}</a>
      </div>
    </footer>
  );
}
