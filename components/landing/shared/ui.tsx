import type { ReactNode } from "react";

import { SOURCES, WHATSAPP } from "@/content/landing/shared";

export const EXT = { target: "_blank", rel: "noopener" } as const;

/** Trusted copy from content/landing that may hold inline links or <br>. */
export function Rich({ as: Tag = "span", html, ...rest }: { as?: "span" | "p"; html: string; className?: string }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Button({ children, href = WHATSAPP, kind = "primary" }: { children: ReactNode; href?: string; kind?: string }) {
  return (
    <a className={`btn btn--${kind}`} href={href} {...EXT}>
      {children}
    </a>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="label">{children}</p>;
}

/** The small "i" beside a fact; hover, focus or tap shows where it comes from. `links` is HTML. */
export function SourceInfo({ word, links }: { word: string; links: string }) {
  return (
    <span className="srci">
      <button className="srci__b" type="button" aria-label={word}>
        i
      </button>
      <span className="srci__tip" role="tooltip" dangerouslySetInnerHTML={{ __html: `${word}: ${links}` }} />
    </span>
  );
}

export function worldBank(detail?: string) {
  return `<a href="${SOURCES.worldBank}" target="_blank" rel="noopener">World Bank, 2023</a>${detail ? `, ${detail}` : ""}`;
}

/** Headline lines that reveal one at a time. */
export function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l) => (
        <span className="ln" key={l}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}

/** A photo as webp with a jpg fallback. `src` is the path without its extension. */
export function Picture({ src, w, h, alt = "" }: { src: string; w: number; h: number; alt?: string }) {
  return (
    <picture>
      <source type="image/webp" srcSet={`${src}.webp`} />
      <img src={`${src}.jpg`} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
    </picture>
  );
}

/** A photo in several widths. `src` is the path without its width and extension. */
export function ResponsivePicture({ src, widths, w, h, alt, sizes }: { src: string; widths: number[]; w: number; h: number; alt: string; sizes: string }) {
  const set = (ext: string) => widths.map((W) => `${src}-${W}.${ext} ${W}w`).join(", ");
  return (
    <picture>
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={`${src}-${widths[0]}.jpg`} srcSet={set("jpg")} sizes={sizes} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
    </picture>
  );
}

export const ARROW = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
