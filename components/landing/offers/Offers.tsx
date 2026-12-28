import "./offers.css";

import type { LandingCopy } from "@/content/landing/types";

import { ARROW, Button } from "../shared/ui";

/** Icons for the five facts under the carousel, in the order of `offers.facts`. */
const ICONS = [
  '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/>',
  '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
  '<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 20V4"/>',
  '<path d="M21.4 10.9a1 1 0 0 0 0-1.8l-8.6-3.9a2 2 0 0 0-1.6 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
];

/** How Twiga helps you teach: the guide's real chats, played in a carousel by offers.js. */
export function Offers({ t }: { t: LandingCopy }) {
  const f = t.offers;
  return (
    <section
      className="fx"
      id="ch04"
      data-ch="4"
      aria-labelledby="fx-t"
      data-slides={JSON.stringify(f.slides)}
      data-l={JSON.stringify({ play: f.play, pause: f.pause, seek: f.seek })}
    >
      <h2 className="fx__t" id="fx-t">{f.title}</h2>
      <div className="fx__car" />
      <div className="fx__ctl">
        <button className="fx__btn fx__btn--prev fx__btn--sm" type="button" aria-label={f.prev}>{ARROW}</button>
        <div className="fx__prog" />
        <button className="fx__btn fx__btn--next fx__btn--sm" type="button" aria-label={f.next}>{ARROW}</button>
      </div>
      <div className="fx__bar">
        <div className="fx__cap" aria-live="polite"><h3 className="fx__ct" /></div>
        <div className="fx__nav">
          <button className="fx__btn fx__btn--prev" type="button" aria-label={f.prev}>{ARROW}</button>
          <button className="fx__btn fx__btn--next" type="button" aria-label={f.next}>{ARROW}</button>
        </div>
      </div>
      <div className="fx__foot">
        <ul className="fx__facts">
          {f.facts.map((x, i) => (
            <li key={x}>
              <span className="fx__ic" aria-hidden="true"><svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: ICONS[i] }} /></span>
              <span>{x}</span>
            </li>
          ))}
        </ul>
        <p className="fx__go"><Button>{t.sendHi}</Button></p>
      </div>
    </section>
  );
}
