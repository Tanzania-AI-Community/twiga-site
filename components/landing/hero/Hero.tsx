import "./hero.css";

import { WHATSAPP } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { EXT, Lines } from "../shared/ui";

const M = "/landing/hero/";

export function Hero({ t }: { t: LandingCopy }) {
  const h = t.hero;
  return (
    <section className="hero" id="top" data-ch="0">
      <div className="hero__stage">
        <div className="hero__video">
          <video muted loop playsInline preload="none" poster={`${M}hero-teach-poster.jpg`} aria-label={h.videoAlt}>
            <source media="(max-width:760px)" data-src={`${M}hero-teach-720.mp4`} type="video/mp4" />
            <source data-src={`${M}hero-teach-1280.mp4`} type="video/mp4" />
          </video>
          <i className="hero__shade" aria-hidden="true" />
        </div>
        <div className="hero__head">
          <h1 className="hero__t" aria-label={h.aria}>
            <Lines lines={h.lines} />
          </h1>
        </div>
        <div className="hero__cta">
          <svg className="hero__line" aria-hidden="true"><path /></svg>
          <a className="btn btn--primary hero__watch" href="#ch03">
            <span className="hero__play" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z" /></svg>
            </span>
            <span className="hero__wl">{h.watch}</span>
          </a>
          <a className="btn btn--secondary" href={WHATSAPP} {...EXT}>{t.sendHi}</a>
        </div>
        <div className="hero__belief">
          <blockquote className="hero__bq">
            <p className="hero__bt">&ldquo;{h.belief}&rdquo;</p>
          </blockquote>
        </div>
      </div>
      <div className="hero__mark" id="ch01" data-ch="1" data-tone="dark" />
    </section>
  );
}
