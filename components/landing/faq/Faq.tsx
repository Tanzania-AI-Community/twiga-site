import "./faq.css";

import type { LandingCopy } from "@/content/landing/types";

import { Label, Rich } from "../shared/ui";

export function Faq({ t }: { t: LandingCopy }) {
  const f = t.faq;
  return (
    <section className="faq" id="faq" data-ch="5">
      <div className="faq__head">
        <Label>{f.kicker}</Label>
        <h2 className="faq__t">{f.title}</h2>
      </div>
      <div className="faq__l">
        {f.items.map((x) => (
          <div className="faq__i" key={x.q}>
            <h3 className="faq__q">{x.q}</h3>
            <Rich as="p" className="faq__a" html={x.a} />
          </div>
        ))}
      </div>
    </section>
  );
}
