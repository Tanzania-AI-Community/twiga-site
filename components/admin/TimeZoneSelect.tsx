"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, Globe2, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { cityName, TIME_ZONE_CHOICES, utcOffset } from "@/lib/time-zone";
import { setReportingTimeZone } from "@/lib/time-zone-actions";
import { useReportingTimeZone } from "@/components/admin/TimeZoneProvider";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/**
 * Picks the time zone the admin pages count days in, from the dock. Each
 * choice shows its UTC offset. Saved per admin in a cookie; the page reloads
 * its figures in the new zone.
 */
export function TimeZoneSelect({ triggerClassName }: { triggerClassName?: string }) {
  const current = useReportingTimeZone();
  const router = useRouter();
  const [pending, startTransition] = React.useTransition();
  const [open, setOpen] = React.useState(false);
  const choices = TIME_ZONE_CHOICES.includes(current) ? TIME_ZONE_CHOICES : [current, ...TIME_ZONE_CHOICES];

  function choose(next: string) {
    setOpen(false);
    if (next === current) return;
    startTransition(async () => {
      const result = await setReportingTimeZone(next);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      router.refresh();
    });
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          title="Time zone the admin pages count days in"
          className={cn(triggerClassName, "data-[state=open]:bg-twiga-cream/15 data-[state=open]:text-twiga-cream")}
        >
          {pending ? <Loader2 className="h-4 w-4 flex-none animate-spin" /> : <Globe2 className="h-4 w-4 flex-none" />}
          <span className="whitespace-nowrap max-sm:sr-only">{cityName(current)}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="center" sideOffset={10} className="w-64 rounded-md p-2">
        <p className="px-2 pb-2 pt-1 text-xs font-medium text-twiga-text-muted">Count days in</p>
        <div className="flex flex-col gap-0.5" role="group" aria-label="Time zone">
          {choices.map((zone) => (
            <button
              key={zone}
              type="button"
              aria-pressed={zone === current}
              onClick={() => choose(zone)}
              className={cn(
                "flex h-9 items-center gap-2 rounded-md px-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                zone === current ? "bg-twiga-forest text-twiga-cream" : "text-twiga-text hover:bg-twiga-forest-pale"
              )}
            >
              <span className="flex-1 font-medium">{cityName(zone)}</span>
              <span className={zone === current ? "text-twiga-cream/75" : "text-twiga-text-muted"}>{utcOffset(zone)}</span>
              <Check className={cn("h-4 w-4 flex-none", zone === current ? "opacity-100" : "opacity-0")} />
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
