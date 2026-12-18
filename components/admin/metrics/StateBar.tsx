"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { MetricInfo } from "@/components/admin/MetricInfo";
import type { MetricInfoKey } from "@/lib/metric-info";

export interface StateSegment {
  key: string;
  label: string;
  count: number;
  share: string;
  swatch: string;
  infoKey: MetricInfoKey;
}

/**
 * The user-state bar and its legend. Hovering or focusing a segment, or its
 * legend entry, names the segment above the bar and lights both in acacia.
 */
export function StateBar({
  segments,
  toGo,
  target,
  ariaLabel,
  emptyNote,
}: {
  segments: StateSegment[];
  /** Users still to come; drawn as the empty end of the bar when above 0. */
  toGo: number;
  target: number;
  ariaLabel: string;
  emptyNote?: string;
}) {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const total = segments.reduce((sum, s) => sum + s.count, 0) + toGo;
  const active = segments.find((s) => s.key === hovered);

  let offset = 0;
  const centres = new Map<string, number>();
  for (const s of segments) {
    centres.set(s.key, ((offset + s.count / 2) / total) * 100);
    offset += s.count;
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <div className="relative">
        {active && (
          <div
            className="pointer-events-none absolute bottom-full mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-twiga-forest px-2.5 py-1 text-xs text-twiga-cream"
            style={{ left: `clamp(4rem, ${centres.get(active.key)}%, calc(100% - 4rem))` }}
          >
            <span className="font-semibold">{active.label}</span> {active.count} · {active.share}
          </div>
        )}
        <div className="flex h-3 w-full gap-px overflow-hidden rounded-md" role="img" aria-label={ariaLabel}>
          {segments.map((s) => (
            <div
              key={s.key}
              onMouseEnter={() => setHovered(s.key)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                "h-full min-w-[3px] transition-colors",
                hovered === s.key ? "bg-twiga-acacia" : s.swatch
              )}
              style={{ flexGrow: s.count, flexBasis: 0 }}
            />
          ))}
          {toGo > 0 && (
            <div
              className="h-full bg-twiga-cream-dark"
              style={{ flexGrow: toGo, flexBasis: 0 }}
              title={`${toGo} to go to ${target}`}
            />
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
        {segments.map((s) => (
          <div
            key={s.key}
            tabIndex={0}
            onMouseEnter={() => setHovered(s.key)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(s.key)}
            onBlur={() => setHovered(null)}
            className={cn(
              "group relative flex items-center gap-2 rounded-md py-1 pl-2 pr-7 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              hovered === s.key && "bg-twiga-acacia"
            )}
          >
            <span
              aria-hidden
              className={cn(
                "h-2.5 w-2.5 flex-none rounded-sm",
                hovered === s.key ? "bg-twiga-forest" : s.swatch
              )}
            />
            <span className={hovered === s.key ? "text-twiga-forest" : "text-twiga-text-muted"}>{s.label}</span>
            <span className="font-semibold text-twiga-text">{s.count}</span>
            <span className={hovered === s.key ? "text-twiga-forest" : "text-twiga-text-muted"}>{s.share}</span>
            <MetricInfo infoKey={s.infoKey} className="top-1/2 right-1.5 -translate-y-1/2" />
          </div>
        ))}
        {emptyNote && <span className="pl-2 text-xs text-twiga-text-muted">{emptyNote}</span>}
      </div>
    </div>
  );
}
