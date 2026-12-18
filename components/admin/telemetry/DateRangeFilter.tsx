"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CalendarRange, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { tzDay } from "@/lib/time-zone";
import { useReportingTimeZone } from "@/components/admin/TimeZoneProvider";
import { cn } from "@/lib/utils";

/** YYYY-MM-DD in the reporting time zone, `days` before today. */
function zoneDay(timeZone: string, daysAgo = 0): string {
  return tzDay(new Date(Date.now() - daysAgo * 86_400_000), timeZone);
}

type Preset = { key: string; label: string; from: (timeZone: string) => string; to: () => string };

const PRESETS: Preset[] = [
  { key: "all", label: "All time", from: () => "", to: () => "" },
  { key: "7d", label: "Last 7 days", from: (tz) => zoneDay(tz, 6), to: () => "" },
  { key: "30d", label: "Last 30 days", from: (tz) => zoneDay(tz, 29), to: () => "" },
  { key: "90d", label: "Last 90 days", from: (tz) => zoneDay(tz, 89), to: () => "" },
  { key: "year", label: "This year", from: (tz) => `${zoneDay(tz).slice(0, 4)}-01-01`, to: () => "" },
];

/**
 * Date range for the whole telemetry page, kept in the URL (?from=&to=) so a
 * view can be shared. Empty "to" means up to now. Dates are days in the
 * reporting time zone. Lives in the admin dock; the choices open above it.
 */
export function DateRangeFilter({
  from,
  to,
  triggerClassName,
}: {
  from: string;
  to: string;
  triggerClassName?: string;
}) {
  const timeZone = useReportingTimeZone();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = React.useTransition();
  const [open, setOpen] = React.useState(false);
  const [custom, setCustom] = React.useState({ from, to });

  React.useEffect(() => setCustom({ from, to }), [from, to]);

  const preset = PRESETS.find((p) => p.from(timeZone) === from && p.to() === to);
  const label = preset?.label ?? `${from || "Start"} to ${to || "today"}`;

  const apply = (nextFrom: string, nextTo: string) => {
    const q = new URLSearchParams(params.toString());
    if (nextFrom) q.set("from", nextFrom);
    else q.delete("from");
    if (nextTo) q.set("to", nextTo);
    else q.delete("to");
    setOpen(false);
    startTransition(() => router.push(`${pathname}${q.size ? `?${q}` : ""}`, { scroll: false }));
  };

  const valid = !custom.from || !custom.to || custom.from <= custom.to;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(triggerClassName, "data-[state=open]:bg-twiga-cream/15 data-[state=open]:text-twiga-cream")}
        >
          {pending ? (
            <Loader2 className="h-4 w-4 flex-none animate-spin" aria-label="Loading" />
          ) : (
            <CalendarRange className="h-4 w-4 flex-none" />
          )}
          <span className="whitespace-nowrap max-sm:max-w-[7rem] max-sm:truncate">{label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="center" sideOffset={10} className="w-72 rounded-md p-3">
        <div className="flex flex-col gap-1" role="group" aria-label="Date range">
          {PRESETS.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={preset?.key === p.key}
              onClick={() => apply(p.from(timeZone), p.to())}
              className={cn(
                "h-9 rounded-md px-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                preset?.key === p.key
                  ? "bg-twiga-forest text-twiga-cream"
                  : "text-twiga-text hover:bg-twiga-forest-pale"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
        <form
          className="mt-3 flex flex-col gap-2 border-t border-border pt-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) apply(custom.from, custom.to);
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1 text-xs font-medium text-twiga-text-muted">
              From
              <input
                type="date"
                value={custom.from}
                max={custom.to || zoneDay(timeZone)}
                onChange={(e) => setCustom((c) => ({ ...c, from: e.target.value }))}
                className="h-9 rounded-md border border-input bg-twiga-cream px-2 text-xs text-twiga-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-medium text-twiga-text-muted">
              To
              <input
                type="date"
                value={custom.to}
                min={custom.from || undefined}
                max={zoneDay(timeZone)}
                onChange={(e) => setCustom((c) => ({ ...c, to: e.target.value }))}
                className="h-9 rounded-md border border-input bg-twiga-cream px-2 text-xs text-twiga-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>
          <Button type="submit" size="sm" disabled={!valid}>
            Apply dates
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}
