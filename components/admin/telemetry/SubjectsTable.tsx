import { BookOpen } from "lucide-react";

import { getClassExtras, getGradeBreakdown, getSubjects, gradeRange, rangeLabel, subjectLabel } from "@/lib/telemetry";
import { SubjectsTableClient } from "@/components/admin/telemetry/SubjectsTableClient";
import { EmptyState, TelemetryCard } from "@/components/admin/telemetry/shared";
import { getReportingTimeZone } from "@/lib/time-zone-server";

/**
 * One row per subject set up in Twiga: grades, onboarded teachers, activity,
 * retention, textbook use and the longest session. Below: subjects set up
 * without teachers, and subjects Twiga knows that aren't set up at all.
 */
export async function SubjectsTable({ asOf, from = "" }: { asOf: string; from?: string }) {
  const tz = await getReportingTimeZone();
  const [{ rows, notSetUp }, grades, extras] = await Promise.all([
    getSubjects(asOf, from),
    getGradeBreakdown(asOf, from),
    getClassExtras(asOf, from),
  ]);
  const withTeachers = rows.filter((r) => r.teachers > 0);
  const noTeachers = rows.filter((r) => r.teachers === 0);
  const books = (subject: string) =>
    extras.filter((e) => e.subject === subject).reduce((sum, e) => sum + e.textbooks, 0);

  return (
    <TelemetryCard
      icon={<BookOpen className="h-4 w-4" />}
      title="Subjects"
      description={`Teachers registered ${rangeLabel(from, asOf, tz)}; textbook help and sessions in the same range`}
      infoKey="tel_subjects"
    >
      {withTeachers.length === 0 ? (
        <EmptyState title="No subjects chosen yet" hint="Subjects appear once teachers finish onboarding." />
      ) : (
        <SubjectsTableClient rows={withTeachers} grades={grades} extras={extras} />
      )}

      {(noTeachers.length > 0 || notSetUp.length > 0) && (
        <div className="mt-4 grid gap-3 border-t pt-3 sm:grid-cols-2">
          {noTeachers.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-twiga-text-muted">
                Set up, but no teachers
              </div>
              <div className="flex flex-wrap gap-1.5">
                {noTeachers.map((s) => (
                  <span key={s.subject} className="rounded-full border border-twiga-red-line bg-twiga-red-pale px-2 py-0.5 text-xs text-twiga-text">
                    {subjectLabel(s.subject)}
                    <span className="text-twiga-text/70">
                      {" · "}
                      {s.grades.length > 0 ? gradeRange(s.grades) : "switched off"}
                      {books(s.subject) > 0 && ` · ${books(s.subject)} textbook${books(s.subject) === 1 ? "" : "s"}`}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
          {notSetUp.length > 0 && (
            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-twiga-text-muted">
                Known to Twiga, not set up
              </div>
              <div className="flex flex-wrap gap-1.5">
                {notSetUp.map((s) => (
                  <span key={s} className="rounded-full border bg-twiga-cream-mid px-2 py-0.5 text-xs text-twiga-text-muted">
                    {subjectLabel(s)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </TelemetryCard>
  );
}
