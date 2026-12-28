import "./rail.css";

import type { LandingCopy } from "@/content/landing/types";

/** The chapter rail at the right edge; chapter n links to the element with id ch0n. */
export function Rail({ t }: { t: LandingCopy }) {
  const r = t.rail;
  return (
    <nav className="rail" aria-label={r.aria}>
      {r.chapters.map((c, i) => (
        <a key={c} href={`#ch0${i + 1}`} aria-label={`${r.chapter} ${i + 1}: ${c}`}>
          <i />
        </a>
      ))}
      <ol className="rail__pop" aria-hidden="true">
        {r.chapters.map((c, i) => (
          <li key={c}>
            <a href={`#ch0${i + 1}`} tabIndex={-1}>
              <span>0{i + 1}</span>
              {c}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
