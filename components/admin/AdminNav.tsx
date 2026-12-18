import Link from "next/link";
import { Activity, LayoutDashboard, LogOut } from "lucide-react";

import { adminLogout } from "@/lib/actions";
import { cn } from "@/lib/utils";
import { FilterPopover } from "@/components/admin/FilterPopover";
import { DateRangeFilter } from "@/components/admin/telemetry/DateRangeFilter";
import { TimeZoneSelect } from "@/components/admin/TimeZoneSelect";

type AdminPage = "dashboard" | "telemetry";

const PAGES: { key: AdminPage; href: string; label: string; icon: typeof Activity }[] = [
  { key: "dashboard", href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "telemetry", href: "/admin/telemetry", label: "Telemetry", icon: Activity },
];

const dockItem =
  "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-twiga-cream/70 transition-colors hover:bg-twiga-cream/10 hover:text-twiga-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twiga-cream";

/**
 * Floating admin dock pinned at the bottom centre: page switch, time zone, the
 * page's filters (dashboard filters or the telemetry date range) and sign out. The pages run edge to edge behind it.
 */
export function AdminNav({
  active = "dashboard",
  range,
}: {
  active?: AdminPage;
  /** Telemetry only: the page's ?from= and ?to= days. */
  range?: { from: string; to: string };
}) {
  return (
    <nav
      aria-label="Admin"
      className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 sm:bottom-6"
    >
      <div className="flex max-w-full items-center gap-1 rounded-full bg-twiga-forest p-1.5">
        {PAGES.map(({ key, href, label, icon: Icon }) => (
          <Link
            key={key}
            href={href}
            aria-current={active === key ? "page" : undefined}
            className={cn(dockItem, active === key && "bg-twiga-cream/15 text-twiga-cream")}
          >
            <Icon className="h-4 w-4 flex-none" />
            <span className="max-sm:sr-only">{label}</span>
          </Link>
        ))}
        <span aria-hidden className="mx-1 h-5 w-px flex-none bg-twiga-cream/20" />
        <TimeZoneSelect triggerClassName={dockItem} />
        {active === "dashboard" && (
          <>
            <FilterPopover triggerClassName={dockItem} />
            <span aria-hidden className="mx-1 h-5 w-px flex-none bg-twiga-cream/20" />
          </>
        )}
        {active === "telemetry" && range && (
          <>
            <DateRangeFilter from={range.from} to={range.to} triggerClassName={dockItem} />
            <span aria-hidden className="mx-1 h-5 w-px flex-none bg-twiga-cream/20" />
          </>
        )}
        <form action={adminLogout}>
          <button type="submit" className={dockItem} title="Sign out">
            <LogOut className="h-4 w-4 flex-none" />
            <span className="sr-only">Sign out</span>
          </button>
        </form>
      </div>
    </nav>
  );
}
