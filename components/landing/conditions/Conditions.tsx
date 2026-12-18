import "./conditions.css";

import { Fragment, type CSSProperties, type ReactNode } from "react";

import { CONDITION_SOURCES, MAP_SOURCE, PUPILS_PER_TEACHER as PT, SOURCES, STUDY_SOURCE } from "@/content/landing/shared";
import type { LandingCopy } from "@/content/landing/types";

import { SourceInfo, worldBank } from "../shared/ui";

type Row = "gap" | [string, number, string?];
const css = (o: Record<string, string | number>) => o as CSSProperties;

function Bars({ rows, max, refLine }: { rows: Row[]; max: number; refLine?: [number, string] }) {
  return (
    <div className={`bars${refLine ? " bars--ref" : ""}`}>
      {rows.map((r, i) => {
        if (r === "gap") return <div className="bars__gap" key={i} />;
        const [n, v, cls = ""] = r;
        const w = `${((v / max) * 100).toFixed(2)}%`;
        return (
          <div className={`bar ${cls}`} key={n}>
            <span>{n}</span>
            <div>
              <i style={{ width: w }} />
              <em style={{ left: w }}>{v}</em>
            </div>
          </div>
        );
      })}
      {refLine && (
        <div className="ref" style={css({ "--x": refLine[0] / max })}>
          <span className="ref__l">{refLine[1]}</span>
        </div>
      )}
    </div>
  );
}

function Split({ parts }: { parts: [number, string, string, string][] }) {
  return (
    <>
      <div className="split">
        {parts.map(([p, c]) => <i key={c} style={{ width: `${p}%`, background: c }} />)}
      </div>
      <div className="split__l">
        {parts.map(([p, , big, tx]) => (
          <span key={tx} style={{ width: `${p}%`, paddingRight: 12 }}>
            {big && <b>{big}</b>}
            {tx}
          </span>
        ))}
      </div>
    </>
  );
}

function Timeline({ points, lo, hi }: { points: [number, string, boolean][]; lo: number; hi: number }) {
  return (
    <div className="tl">
      {points.map(([y, tx, h]) => (
        <div key={y} className={`tl__p${h ? " hi" : ""}`} style={{ left: `${((y - lo) / (hi - lo)) * 100}%` }}>
          <b>{y}</b>
          <span>{tx}</span>
        </div>
      ))}
    </div>
  );
}

function Years({ k }: { k: string[] }) {
  const n = Array.from({ length: 11 }, (_, i) => i);
  return (
    <div className="yrs">
      <p className="yrs__g" style={{ gridColumn: "1/8" }}><b>Kiswahili</b>{k[0]}</p>
      <p className="yrs__g" style={{ gridColumn: "8/12" }}><b>{k[1]}</b>{k[2]}</p>
      <div className="yrs__c">
        {n.map((i) => <i key={i} className={`${i < 7 ? "k" : "e"}${i === 8 ? " x" : ""}`} style={css({ "--n": i })} />)}
      </div>
      <div className="yrs__n">
        {n.map((i) => <span key={i} style={css({ "--n": i })}>{i < 7 ? i + 1 : i - 6}</span>)}
      </div>
      <p className="yrs__x"><b>{k[3]}</b>{k[4]}</p>
    </div>
  );
}

/** The conditions teachers work in: the map, then five conditions, each with its chart. */
export function Conditions({ t }: { t: LandingCopy }) {
  const k = t.conditions;
  const w = t.source;
  const s = k.subjects;
  const pt: Row[] = [
    ...["Katavi", "Geita", "Shinyanga", "Kigoma", "Simiyu"].map((n): Row => [n, PT[n], n === "Katavi" ? "hi" : ""]),
    "gap",
    ...["Arusha", "Iringa", "Njombe", "Kilimanjaro"].map((n): Row => [n, PT[n], PT[n] <= 45 ? "ok" : ""]),
  ];
  const charts: ReactNode[] = [
    <Bars key="0" rows={pt} max={100} refLine={[45, k.standard]} />,
    <Bars key="1" rows={[[s[0], 7, "hi"], [s[1], 4], [s[2], 2], [s[3], 2], [s[4], 2]]} max={8} refLine={[1, k.oneEach]} />,
    <Fragment key="2">
      <Timeline points={[[2009, k.timeline[0], false], [2015, k.timeline[1], true], [2022, k.timeline[2], false]]} lo={2006} hi={2025} />
      <p className="ch__t" style={{ marginTop: "var(--s6)" }}>{k.trainingTitle}</p>
      <Split parts={[[20, "var(--lake)", ...k.trainingSplit[0]], [80, "var(--lake-12)", ...k.trainingSplit[1]]]} />
    </Fragment>,
    <Years key="3" k={k.years} />,
    <Split key="4" parts={[[37, "var(--lake)", "37%", k.resultsSplit[0]], [63, "var(--lake-12)", "63%", k.resultsSplit[1]]]} />,
  ];
  const figure = (i: number, extra = "") => {
    const tw = k.twiga[i];
    return (
      <figure className={`ch${extra}`} data-i={i + 1} key={`${i}${extra}`}>
        <p className="ch__t">{k.chartTitles[i]}</p>
        {charts[i]}
        <p className="ch__c">
          {k.captions[i]}
          <SourceInfo word={w} links={worldBank(CONDITION_SOURCES[i])} />
        </p>
        {tw && (
          <p className="ch__tw">
            {tw} <span>{k.twigaSource}</span>
          </p>
        )}
      </figure>
    );
  };
  return (
    <section className="cn" id="ch02" data-ch="2" data-tip-s={k.tip.students} data-tip-p={k.tip.pupils} data-tip-none={k.tip.none}>
      <div className="cn__g">
        <div className="cn__l" id="cn-cl">
          <div className="cn__head">
            <div className="cn__t" id="cn-ha"><h2 className="gaps__t">{k.title}</h2></div>
            <div className="cn__lede" id="cn-hb"><p className="gaps__p">{k.lede}</p></div>
            <div className="cn__pts" id="cn-pts" />
          </div>
          <ol className="cn__steps" id="cn-steps">
            {k.items.slice(0, 5).map((x, i) => (
              <li className="cn__st" data-i={i + 1} key={i}>
                <p className="gaps__s">{x}</p>
                {figure(i, " ch--in")}
              </li>
            ))}
          </ol>
        </div>
        <div className="cn__r" id="cn-stage">
          <div className="cn__ind" id="cn-ind" aria-hidden="true" data-label={t.conditions.trackerAria}><i /><i /><i /><i /><i /></div>
          <figure className="cmap on" id="cn-cmap" data-i="0">
            <div className="cmap__m">
              <svg id="cn-svg" role="img" aria-label={k.mapAria} />
              <div className="cmap__call" id="cn-call">
                <b>Dar es Salaam</b>
                {k.mapCall}
                <SourceInfo word={w} links={STUDY_SOURCE} />
              </div>
            </div>
            <div className="cmap__tip" id="cn-tip" />
            <figcaption className="ch__c cmap__cap">
              {k.mapCaption}
              <SourceInfo word={w} links={`<a href="${SOURCES.nbs}" target="_blank" rel="noopener">NBS, Statistical Abstract 2025</a>, ${MAP_SOURCE}`} />
            </figcaption>
          </figure>
          {charts.map((_, i) => figure(i))}
        </div>
      </div>
    </section>
  );
}
