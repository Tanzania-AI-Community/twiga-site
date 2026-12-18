"use client";

import * as React from "react";
import { AlertTriangle, Check } from "lucide-react";

import type { SessionEntry } from "@/lib/telemetry";
import { formatMinutes, gradeLabel, subjectLabel, TOOL_LABELS } from "@/lib/telemetry-format";
import { zoneName } from "@/lib/time-zone";
import { useReportingTimeZone } from "@/components/admin/TimeZoneProvider";
import { cn } from "@/lib/utils";
import { td, th } from "@/components/admin/telemetry/shared";


/** Recent / longest sessions with a two-way toggle. No message text is shown. */
export function SessionLog({ recent, longest }: { recent: SessionEntry[]; longest: SessionEntry[] }) {
  const timeZone = useReportingTimeZone();
  const [view, setView] = React.useState<"recent" | "longest">("recent");
  const rows = view === "recent" ? recent : longest;

  return (
    <div>
      <div className="mb-2 flex gap-1" role="group" aria-label="Sessions shown">
        {(["recent", "longest"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={cn(
              "h-7 rounded-md border px-2.5 text-xs font-medium",
              view === v
                ? "border-twiga-forest bg-twiga-forest text-twiga-cream"
                : "bg-twiga-cream text-twiga-text hover:bg-twiga-forest-pale"
            )}
          >
            {v === "recent" ? "Most recent" : "Longest"}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead>
            <tr className="border-b">
              <th className={th}>Started ({zoneName(timeZone, "short")})</th>
              <th className={th}>Teacher</th>
              <th className={th}>Subject and grade</th>
              <th className={th}>What Twiga did</th>
              <th className={`${th} text-right`}>Messages</th>
              <th className={`${th} text-right`}>Length</th>
              <th className={`${th} text-right`}>Outcome</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={`${r.started}-${r.teacher}-${i}`} className="border-b last:border-0 hover:bg-twiga-forest-pale/40">
                <td className={`${td} whitespace-nowrap`}>{r.started}</td>
                <td className={`${td} font-medium text-twiga-text`}>{r.teacher}</td>
                <td className={td}>
                  {r.subjects.length === 0 ? (
                    <span className="text-muted-foreground">–</span>
                  ) : (
                    r.subjects
                      .map((sg) => {
                        const [subject, grade] = sg.split(":");
                        return `${subjectLabel(subject)} · ${gradeLabel(grade)}`;
                      })
                      .join(", ")
                  )}
                </td>
                <td className={td}>
                  {r.tools.length === 0 ? (
                    <span className="text-muted-foreground">Chat only</span>
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {r.tools.map((t) => (
                        <span key={t} className="rounded-md border border-twiga-forest-line bg-twiga-forest-pale px-1.5 py-px text-[10.5px] text-twiga-forest">
                          {TOOL_LABELS[t] ?? t}
                        </span>
                      ))}
                    </div>
                  )}
                </td>
                <td className={`${td} text-right`}>{r.messages}</td>
                <td className={`${td} text-right whitespace-nowrap`}>{formatMinutes(r.minutes)}</td>
                <td className={`${td} text-right`}>
                  {r.hadFailure ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-twiga-text">
                      <AlertTriangle className="h-3 w-3" />
                      Failure
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] text-twiga-forest">
                      <Check className="h-3 w-3" />
                      OK
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
