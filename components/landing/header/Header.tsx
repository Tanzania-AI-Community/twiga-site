import "./header.css";

import { COMMUNITY, GITHUB, WHATSAPP } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { MARK_SYMBOL } from "../shared/marks";
import { EXT } from "../shared/ui";

export function Header({ t }: { t: LandingCopy }) {
  const h = t.header;
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: MARK_SYMBOL }} />
      <div className="grain" aria-hidden="true" />
      <header className="top">
        <div className="top__bar">
          <nav className="top__side top__side--l" aria-label="Twiga">
            <a href={COMMUNITY} {...EXT}>{h.community}</a>
          </nav>
          <a className="top__brand" href="#top" aria-label={h.brandAria}>
            <svg className="top__mark" aria-hidden="true"><use href="#twiga-mark" /></svg>
            <span>Twiga</span>
          </a>
          <nav className="top__side top__side--r" aria-label="Twiga">
            <a href={WHATSAPP} {...EXT}>{h.joinWhatsApp}</a>
            <a href={GITHUB} {...EXT}>GitHub</a>
          </nav>
        </div>
      </header>
    </>
  );
}
