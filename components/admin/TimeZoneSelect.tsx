"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Globe2, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { cityName, TIME_ZONE_CHOICES } from "@/lib/time-zone";
import { setReportingTimeZone } from "@/lib/time-zone-actions";
import { useReportingTimeZone } from "@/components/admin/TimeZoneProvider";

/**
 * Picks the time zone the admin pages count days in. Saved per admin in a
 * cookie; the page reloads its figures in the new zone.
 */
export function TimeZoneSelect() {
  const current = useReportingTimeZone();
  const router = useRouter();
  const [pending, startTransition] = React.useTransition();
  const choices = TIME_ZONE_CHOICES.includes(current) ? TIME_ZONE_CHOICES : [current, ...TIME_ZONE_CHOICES];

  function onChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value;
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
    <label className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-twiga-cream/70 transition-colors focus-within:ring-2 focus-within:ring-twiga-cream hover:bg-twiga-cream/10 hover:text-twiga-cream">
      {pending ? (
        <Loader2 className="h-4 w-4 flex-none animate-spin" />
      ) : (
        <Globe2 className="h-4 w-4 flex-none" />
      )}
      <span className="sr-only">Report time zone</span>
      <select
        value={current}
        onChange={onChange}
        disabled={pending}
        title="Time zone the admin pages count days in"
        className="max-w-[9.5rem] cursor-pointer bg-transparent outline-none max-sm:max-w-[6rem] [&>option]:text-twiga-text"
      >
        {choices.map((zone) => (
          <option key={zone} value={zone}>
            {cityName(zone)}
          </option>
        ))}
      </select>
    </label>
  );
}
