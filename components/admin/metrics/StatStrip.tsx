import { getUsers } from "@/lib/data";
import { stateCounts, type StateCounts } from "@/lib/metrics";
import { adminDashboardSearchParamsCache } from "@/lib/search-params";
import { cn } from "@/lib/utils";
import { MetricInfo } from "@/components/admin/MetricInfo";
import type { MetricInfoKey } from "@/lib/metric-info";

type State = Exclude<keyof StateCounts, "total">;

const STATES: { key: State; label: string; swatch: string; infoKey: MetricInfoKey }[] = [
  { key: "active", label: "Active", swatch: "bg-twiga-forest", infoKey: "stat_active" },
  { key: "approved", label: "Approved", swatch: "bg-twiga-forest-mid", infoKey: "stat_approved" },
  { key: "onboarding", label: "Onboarding", swatch: "bg-twiga-forest-mid/55", infoKey: "stat_onboarding" },
  { key: "in_review", label: "In review", swatch: "bg-twiga-forest-mid/25", infoKey: "stat_in_review" },
  { key: "inactive", label: "Inactive", swatch: "bg-twiga-text/20", infoKey: "stat_inactive" },
  { key: "rate_limited", label: "Rate limited", swatch: "bg-twiga-text/55", infoKey: "stat_rate_limited" },
  { key: "blocked", label: "Blocked", swatch: "bg-twiga-text", infoKey: "stat_blocked" },
];

function share(count: number, total: number): string {
  const pct = (count / total) * 100;
  return pct < 1 ? `${pct.toFixed(1)}%` : `${Math.round(pct)}%`;
}

function orList(words: string[]): string {
  return words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} or ${words.at(-1)}`;
}

/**
 * Every user is in exactly one state, so the counts are drawn as one bar of
 * the total, split by state, with a legend of count and share. States with
 * no users are listed on one quiet line. Follows the dashboard filters.
 */
export async function StatStrip() {
  const filters = adminDashboardSearchParamsCache.all();
  const users = await getUsers(filters);
  const counts = stateCounts(users);
  const present = STATES.filter((s) => counts[s.key] > 0);
  const empty = STATES.filter((s) => counts[s.key] === 0);

  return (
    <div className="flex flex-col gap-5 rounded-lg bg-twiga-cream-mid px-5 py-5 lg:flex-row lg:items-center lg:gap-10">
      <div className="group relative flex-none pr-6">
        <div className="text-xs font-medium text-twiga-text-muted">Users</div>
        <div className="text-3xl font-semibold leading-tight text-twiga-forest">{counts.total}</div>
        <MetricInfo infoKey="stat_total" className="top-0 right-0" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {counts.total > 0 ? (
          <div className="flex h-3 w-full gap-px overflow-hidden rounded-md" role="img" aria-label="Users by state">
            {present.map((s) => (
              <div
                key={s.key}
                className={cn("h-full min-w-[3px]", s.swatch)}
                style={{ flexGrow: counts[s.key], flexBasis: 0 }}
                title={`${s.label}: ${counts[s.key]}`}
              />
            ))}
          </div>
        ) : (
          <div className="h-3 w-full rounded-md bg-twiga-cream-dark" />
        )}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {present.map((s) => (
            <div key={s.key} className="group relative flex items-center gap-2 pr-6">
              <span aria-hidden className={cn("h-2.5 w-2.5 flex-none rounded-sm", s.swatch)} />
              <span className="text-twiga-text-muted">{s.label}</span>
              <span className="font-semibold text-twiga-text">{counts[s.key]}</span>
              <span className="text-twiga-text-muted">{share(counts[s.key], counts.total)}</span>
              <MetricInfo infoKey={s.infoKey} className="top-1/2 right-0 -translate-y-1/2" />
            </div>
          ))}
          {empty.length > 0 && (
            <span className="text-xs text-twiga-text-muted">
              No {orList(empty.map((s) => s.label.toLowerCase()))} users
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
