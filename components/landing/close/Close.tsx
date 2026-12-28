import "./close.css";

import { SUPPORT_TO } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { Lines } from "../shared/ui";

/** Partner-type icons, simple 24px line drawings in the order of `support.kinds`. */
const ICONS = [
  '<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.4 0-2.5.8-2.5 1.9 0 2.6 5.2 1.4 5.2 4.2 0 1.1-1.2 1.9-2.7 1.9-1.1 0-2.1-.5-2.6-1.3M12 6.5V8M12 16v1.5"/>',
  '<path d="M4 14l4-4 3 2 5-5"/><path d="M13 7h3v3"/><path d="M4 19h16"/>',
  '<path d="M3 10l9-5 9 5-9 5-9-5z"/><path d="M7 12.5V17c1.5 1.3 3.2 2 5 2s3.5-.7 5-2v-4.5"/>',
  '<path d="M3 20h18M5 20V10M9 20V10M15 20V10M19 20V10M3 10h18L12 4 3 10z"/>',
  '<path d="M9 3h6M10 3v6l-5 9a1.5 1.5 0 0 0 1.3 2.2h11.4A1.5 1.5 0 0 0 19 18l-5-9V3"/><path d="M7.5 14h9"/>',
  '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-6 7-6s6.2 2.4 7 6"/>',
  '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M10 10h4v4h-4z"/>',
  '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h3"/>',
  '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M13 14.3c1-.2 2-.3 3-.3 2.7 0 4.9 2 5.5 5"/>',
];

/** The closing quote, with the support form under it. Sending opens the visitor's email app (no server). */
export function Close({ t }: { t: LandingCopy }) {
  const f = t.support;
  return (
    <div className="qs">
      <section className="quote" id="ch05" data-ch="5">
        <blockquote>
          <p className="quote__t" aria-label={t.quote.aria}><Lines lines={t.quote.lines} /></p>
        </blockquote>
      </section>
      <section className="sup" id="support" data-ch="5">
        <form className="sup__f" action={`mailto:${SUPPORT_TO}`} method="post" encType="text/plain" data-school={f.schoolMessage} data-to={SUPPORT_TO} data-subject={f.subject} data-need={f.chooseOne} data-reveal>
          <label className="sup__l" htmlFor="sup-e">{f.email}</label>
          <input className="sup__i" id="sup-e" name="email" type="email" autoComplete="email" placeholder={f.emailExample} required />
          <fieldset className="sup__k">
            <legend className="sup__l">{f.kind}</legend>
            <div className="sup__ks">
              {f.kinds.map((k, i) => (
                <label className="sup__o" key={k.name}>
                  <input type="checkbox" name="kind" value={k.name} />
                  <svg className="sup__ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ICONS[i] }} />
                  </svg>
                  <span><b>{k.name}</b>{k.line}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="sup__l" htmlFor="sup-m">{f.message}</label>
          <textarea className="sup__i sup__m" id="sup-m" name="message" rows={5} placeholder={f.messageExample} required />
          <div className="sup__go">
            <button className="btn btn--primary" type="submit">{f.send}</button>
            <p className="sup__n">{f.note}</p>
          </div>
        </form>
      </section>
    </div>
  );
}
