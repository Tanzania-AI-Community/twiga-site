import "./header.css";

import { COMMUNITY, GITHUB, GUIDE, WHATSAPP } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { MARK_SYMBOL } from "../shared/marks";
import { EXT } from "../shared/ui";

/** `home` is where the Twiga mark leads: the top of this page by default, or the home page from another page. */
export function Header({ t, home = "#top" }: { t: LandingCopy; home?: string }) {
  const h = t.header;
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: MARK_SYMBOL }} />
      <div className="grain" aria-hidden="true" />
      <header className="top">
        <div className="top__bar">
          <nav className="top__side top__side--l" aria-label={h.navAria.left}>
            <a href={COMMUNITY} {...EXT}>{h.community}</a>
            <a href={GUIDE}>{h.guide}</a>
          </nav>
          <a className="top__brand" href={home} aria-label={home === "#top" ? h.brandAria : h.homeAria}>
            <svg className="top__mark" aria-hidden="true"><use href="#twiga-mark" /></svg>
            <span>Twiga</span>
          </a>
          <nav className="top__side top__side--r" aria-label={h.navAria.right}>
            <a href={WHATSAPP} {...EXT}>{h.joinWhatsApp}</a>
            <a href={GITHUB} {...EXT}>GitHub</a>
          </nav>
        </div>
      </header>
    </>
  );
}
