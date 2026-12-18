import "./film.css";

import type { LandingCopy } from "@/content/landing/types";

import { FILM_MARK, FILM_MARK_VIEWBOX } from "../shared/marks";
import { Label } from "../shared/ui";

const M = "/landing/film/";
const TRACKS = [
  ["en", "English"],
  ["sw", "Kiswahili"],
] as const;

export function Film({ t }: { t: LandingCopy }) {
  const f = t.film;
  const c = f.controls;
  const labels = Object.fromEntries(Object.entries(c).map(([k, v]) => [`data-l-${k}`, v]));
  return (
    <section className="film" id="ch03" data-ch="3" data-tone="tint" {...labels}>
      <i className="film__snap" aria-hidden="true" />
      <i className="film__snap film__snap--end" aria-hidden="true" />
      <div className="film__stick">
        <div className="film__head">
          <Label>{f.kicker}</Label>
          <h2 className="film__t" data-reveal>{f.title}</h2>
          <p className="film__p" data-reveal>{f.lede}</p>
        </div>
        <figure className="film__frame" tabIndex={-1}>
          <video className="film__v" controls playsInline preload="none" poster={`${M}pitch-poster.jpg`} aria-label={f.aria}>
            <source media="(max-width:900px)" src={`${M}pitch-720.mp4`} type="video/mp4" />
            <source src={`${M}pitch-1080.mp4`} type="video/mp4" />
            {TRACKS.map(([l, n]) => (
              <track key={l} kind="subtitles" srcLang={l} label={n} src={`${M}pitch-${l}.vtt`} default={l === t.lang} />
            ))}
          </video>
          <div className="film__cc" aria-hidden="true" />
          <button className="film__play" aria-label={f.playAria}>
            <svg className="film__mark" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox={FILM_MARK_VIEWBOX} dangerouslySetInnerHTML={{ __html: FILM_MARK }} />
            <span className="btn btn--primary">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
              <span className="film__go">{f.play}{"\u2002"}3:04</span>
              <span className="film__re">{c.resume}</span>
            </span>
            <span className="film__tag" aria-hidden="true">{f.kicker}</span>
          </button>
          <div className="fc">
            <button className="fc__pp" aria-label={c.pause}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path className="i-play" d="M8 5.5v13l10.5-6.5z" /><path className="i-pause" d="M8 5.5v13M16 5.5v13" /></svg>
            </button>
            <span className="fc__t">0:00</span>
            <div className="fc__bar" role="slider" tabIndex={0} aria-label={c.seek} aria-valuemin={0} aria-valuemax={184} aria-valuenow={0}>
              <i className="fc__buf" />
              <i className="fc__fill" />
            </div>
            <span className="fc__d">3:04</span>
            <button className="fc__sp" aria-label={c.speed}>1&times;</button>
            <button className="fc__cc" aria-label={c.ccoff}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M10.5 10.2a2.2 2.2 0 1 0 0 3.6M17 10.2a2.2 2.2 0 1 0 0 3.6" /></svg>
            </button>
            <button className="fc__mute" aria-label={c.mute}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path className="i-snd" d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" /><path className="i-on" d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10" /><path className="i-off" d="M16 9.5l5 5M21 9.5l-5 5" /></svg>
            </button>
            <button className="fc__fs" aria-label={c.fs}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" /></svg>
            </button>
          </div>
        </figure>
      </div>
    </section>
  );
}
