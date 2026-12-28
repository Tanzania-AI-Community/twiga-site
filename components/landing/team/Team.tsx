import "./team.css";

import { TEAM, TEAM_LEAD_COUNT } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { EXT } from "../shared/ui";

const GH_ICON = "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3";
const LI_ICON = "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm1.8 13.1H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z";
const icon = (d: string) => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={d} /></svg>;

/**
 * The team. The first nine drift past as a marquee (drawn twice so the loop has no seam; the copy is
 * hidden from screen readers and the keyboard). Show more swaps in a track of everyone.
 */
export function Team({ t }: { t: LandingCopy }) {
  const m = t.team;
  const items = (copy: boolean, people = TEAM) =>
    people.map((p) => {
      const tab = copy ? -1 : undefined;
      return (
        <li key={`${copy}${p.user}`} aria-hidden={copy || undefined}>
          <img className="tm__p" src={`/landing/team/team-${p.user.toLowerCase()}.jpg`} width={240} height={240} alt="" loading="lazy" />
          <h3 className="tm__n">{p.name}</h3>
          <p className="tm__r">{m.roles[p.role]}</p>
          <p className="tm__l">
            <a href={`https://github.com/${p.user}`} {...EXT} tabIndex={tab} aria-label={`${m.github} ${p.name}`}>{icon(GH_ICON)}</a>
            {p.linkedin && <a href={p.linkedin} {...EXT} tabIndex={tab} aria-label={`${m.linkedin} ${p.name}`}>{icon(LI_ICON)}</a>}
          </p>
        </li>
      );
    });
  const lead = TEAM.slice(0, TEAM_LEAD_COUNT);
  const rest = `+${TEAM.length - TEAM_LEAD_COUNT}`;
  return (
    <section className="team" id="team" data-ch="4">
      <div className="tm-h">
        <h2 className="credits__t" data-reveal>{m.title}</h2>
        <div className="tm-x">
          <button className="tm-x__b" type="button" aria-expanded="false" aria-controls="tm-main tm-all" data-more={m.more} data-less={m.less} data-count={rest}>
            <span className="tm-x__c">{rest}</span> <span className="tm-x__l">{m.more}</span>
          </button>
        </div>
      </div>
      <div className="tm-run tm-run--main" id="tm-main" data-reveal><ul className="tm">{items(false, lead)}{items(true, lead)}</ul></div>
      <div className="tm-run tm-run--all" id="tm-all" hidden><ul className="tm">{items(false)}{items(true)}</ul></div>
    </section>
  );
}
