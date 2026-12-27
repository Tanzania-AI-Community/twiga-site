import "./voices.css";

import type { CSSProperties } from "react";

import { PLACEHOLDER_TEACHER_QUOTES, TEACHER_PHOTOS } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { Label, Picture } from "../shared/ui";

/** Teachers, in their own words: three tilted cards.
    Placeholder quotes show locally and on previews, never on the live site. */
export function Voices({ t }: { t: LandingCopy }) {
  if (PLACEHOLDER_TEACHER_QUOTES && process.env.VERCEL_ENV === "production") return null;
  const v = t.voices;
  return (
    <section className="tvoices" data-ch="4" data-tone="tint" data-placeholder={PLACEHOLDER_TEACHER_QUOTES || undefined}>
      <div className="tvoices__head">
        <Label>{v.kicker}</Label>
        <h2 className="tvoices__t" data-reveal>{v.title}</h2>
      </div>
      <div className="tvoices__row">
        {v.quotes.map((q, i) => {
          const p = TEACHER_PHOTOS[i];
          return (
            <figure className="tv" data-reveal key={p.photo}>
              <div className="tv__card">
                <div className="tv__ph" style={{ "--pos": p.pos } as CSSProperties}>
                  <Picture src={`/landing/voices/${p.photo}`} w={p.w} h={p.h} alt={q.alt} />
                </div>
                <blockquote className="tv__q"><p>{q.quote}</p></blockquote>
                <figcaption className="tv__who">{q.role}</figcaption>
              </div>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
