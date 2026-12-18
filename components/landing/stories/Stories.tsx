import "./stories.css";

import { STORIES } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { EXT, ResponsivePicture } from "../shared/ui";

/** Stories: one card each, photo, where and when, a title, one line, and a link when there is a write-up. */
export function Stories({ t }: { t: LandingCopy }) {
  const s = t.stories;
  return (
    <section className="st" id="stories" data-ch="4">
      <h2 className="credits__t" data-reveal>{s.title}</h2>
      <ul className="st__l" data-reveal>
        {STORIES.map((st, i) => {
          const c = s.items[i];
          return (
            <li className="st__c" key={st.photo}>
              <figure className="st__p">
                <ResponsivePicture src={`/landing/stories/${st.photo}`} widths={st.widths} w={st.size[0]} h={st.size[1]} alt={c.alt} sizes="(max-width:760px) 100vw, 44vw" />
              </figure>
              <p className="st__k"><b>{c.kicker}</b>{c.when}</p>
              <h3 className="st__t">{c.title}</h3>
              <p className="st__d">{c.line}</p>
              {st.url && (
                <a className="st__go" href={st.url} {...EXT}>
                  {c.more}
                  <span aria-hidden="true"> &rarr;</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
