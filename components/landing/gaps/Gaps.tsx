import "./gaps.css";

import type { ReactNode } from "react";

import type { LandingCopy } from "@/content/landing/types";

import { Button, Label, Picture, Rich, SourceInfo, worldBank } from "../shared/ui";

const M = "/landing/gaps";

/** One photo or clip per row, in the order of `gaps.rows`; the argument is its description. */
const PHOTOS: ((alt: string) => ReactNode)[] = [
  (alt) => <Picture src={`${M}/st-room`} w={1600} h={900} alt={alt} />,
  (alt) => <Picture src={`${M}/st-board`} w={1600} h={900} alt={alt} />,
  (alt) => <video muted loop playsInline preload="none" poster={`${M}/c-board.jpg`} data-src={`${M}/c-board.mp4`} aria-label={alt} />,
  (alt) => <Picture src={`${M}/t-handbag`} w={640} h={603} alt={alt} />,
  (alt) => <Picture src={`${M}/st-books`} w={1600} h={900} alt={alt} />,
];

export function Gaps({ t }: { t: LandingCopy }) {
  const g = t.gaps;
  return (
    <>
      <section className="gp" id="top">
        <h1 className="gaps__t" data-reveal>{g.title}</h1>
        <p className="gaps__p" data-reveal>{t.conditions.lede}</p>
      </section>
      <section className="rows">
        {g.rows.map(([label, fact, help, alt], i) => (
          <div className={i % 2 ? "row row--flip" : "row"} key={label}>
            <figure className="row__photo" data-reveal>{PHOTOS[i](alt)}</figure>
            <div className="row__txt" data-reveal>
              <Label>{label}</Label>
              <p className="row__t">
                {fact}
                <SourceInfo word={t.source} links={worldBank()} />
              </p>
              <p className="row__p">{help}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="facts" data-tone="tint">
        <h3 className="facts__t" data-reveal>{g.factsTitle}</h3>
        <ul className="facts__l">
          {g.facts.map(([n, p]) => (
            <li data-reveal key={p}>
              <Rich as="p" className="facts__n" html={n} />
              <p className="facts__p">{p}</p>
            </li>
          ))}
        </ul>
        <p className="facts__src" data-reveal dangerouslySetInnerHTML={{ __html: g.factsSource }} />
      </section>
      <section className="gp__cta" data-reveal>
        <Button>{t.sendHi}</Button>
      </section>
    </>
  );
}
