import { getUsers, getUserTotals } from "@/lib/data";
import { getReportingTimeZone } from "@/lib/time-zone-server";
import { stateCounts, recencyCounts, USER_TARGET, type RecencyCounts, type StateCounts } from "@/lib/metrics";
import { adminDashboardSearchParamsCache } from "@/lib/search-params";
import { MetricInfo } from "@/components/admin/MetricInfo";
import { StateBar } from "@/components/admin/metrics/StateBar";
import type { MetricInfoKey } from "@/lib/metric-info";

interface Bucket {
  key: string;
  label: string;
  swatch: string;
  infoKey: MetricInfoKey;
  count: (c: StateCounts, u: RecencyCounts) => number;
}

const BUCKETS: Bucket[] = [
  { key: "used_7d", label: "Used in the last 7 days", swatch: "bg-twiga-forest", infoKey: "stat_used_7d", count: (_, u) => u.last7 },
  { key: "used_30d", label: "Used 8 to 30 days ago", swatch: "bg-twiga-forest-mid", infoKey: "stat_used_30d", count: (_, u) => u.last30 },
  { key: "quiet", label: "Quiet for over 30 days", swatch: "bg-twiga-text/40", infoKey: "stat_quiet", count: (_, u) => u.quiet },
  { key: "never", label: "Never messaged", swatch: "bg-twiga-text/20", infoKey: "stat_never", count: (_, u) => u.never },
  { key: "onboarding", label: "Onboarding", swatch: "bg-twiga-forest-mid/55", infoKey: "stat_onboarding", count: (c) => c.onboarding },
  { key: "approved", label: "Approved", swatch: "bg-twiga-forest-mid/40", infoKey: "stat_approved", count: (c) => c.approved },
  { key: "in_review", label: "In review", swatch: "bg-twiga-forest-mid/25", infoKey: "stat_in_review", count: (c) => c.in_review },
  { key: "rate_limited", label: "Rate limited", swatch: "bg-twiga-text/65", infoKey: "stat_rate_limited", count: (c) => c.rate_limited },
  { key: "blocked", label: "Blocked", swatch: "bg-twiga-text", infoKey: "stat_blocked", count: (c) => c.blocked },
];

function share(count: number, total: number): string {
  const pct = (count / total) * 100;
  return pct < 1 ? `${pct.toFixed(1)}%` : `${Math.floor(pct)}%`;
}

/**
 * Every user is in exactly one group, so the counts are drawn as one bar with
 * a legend of count and share. Onboarded teachers are split by when they last
 * messaged (lib/metrics recencyCounts); everyone else by status. Groups with
 * no users are listed on one quiet line. Progress to USER_TARGET always counts every user;
 * with no filters on, the bar is drawn against the target and the rest of it
 * is the users still to come. With filters on, the bar is the filtered total.
 */
export async function StatStrip() {
  const filters = adminDashboardSearchParamsCache.all();
  const users = await getUsers(filters);
  const counts = stateCounts(users);
  const filtered = Boolean(filters.search?.trim() || filters.status !== "all" || filters.startDate || filters.endDate);
  const totals = await getUserTotals();
  const all = totals.count;
  const toGo = Math.max(USER_TARGET - all, 0);
  const use = recencyCounts(users, totals.latest);
  const n = (v: number) => v.toLocaleString("en-US");
  const rows = BUCKETS.map((b) => ({ ...b, n: b.count(counts, use) }));
  const present = rows.filter((r) => r.n > 0);
  const empty = rows.filter((r) => r.n === 0);

  return (
    <div className="flex flex-col gap-5 rounded-lg bg-twiga-cream-mid px-5 py-5 lg:flex-row lg:items-center lg:gap-10">
      <div className="group relative flex-none pr-6">
        <div className="text-xs font-medium text-twiga-text-muted">Users</div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-3xl font-semibold leading-tight text-twiga-forest">{n(all)}</span>
          <span className="text-sm text-twiga-text-muted">of {n(USER_TARGET)}</span>
        </div>
        <div className="text-xs text-twiga-text-muted">
          {toGo > 0 ? `${Math.floor((all / USER_TARGET) * 100)}% of the target, ${n(toGo)} to go` : "Target reached"}
        </div>
        {filtered && <div className="mt-1 text-xs text-twiga-text">{n(counts.total)} match the filters</div>}
        {totals.latest && (
          <div className="mt-1 text-xs text-twiga-text-muted">
            Use counted up to {new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: await getReportingTimeZone() }).format(totals.latest)}
          </div>
        )}
        <MetricInfo infoKey="stat_total" className="top-0 right-0" />
      </div>

      <StateBar
        segments={present.map((r) => ({
          key: r.key,
          label: r.label,
          count: r.n,
          share: share(r.n, counts.total),
          swatch: r.swatch,
          infoKey: r.infoKey,
        }))}
        toGo={filtered ? 0 : toGo}
        target={USER_TARGET}
        ariaLabel={filtered ? "Filtered users by use and status" : `Users by use and status, against the target of ${USER_TARGET}`}
        emptyNote={empty.length > 0 ? `None: ${empty.map((r) => r.label.toLowerCase()).join(", ")}` : undefined}
      />
    </div>
  );
}
