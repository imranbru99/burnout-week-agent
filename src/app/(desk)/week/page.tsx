import Link from "next/link";
import { Flash } from "@/components/bits";
import { PrintButton } from "@/components/print-button";
import { WeekRow } from "@/components/week-row";
import { seesAllDays } from "@/lib/access";
import { addDays, isoDate, parseDay, weekSpan, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatAverage, one, shortDate } from "@/lib/format";
import { BOUNDARY, summarizeDays } from "@/lib/late";
import { lateEnabled } from "@/lib/settings";
import type { Query } from "@/lib/types";
import { buildWeekCells } from "@/lib/week-view";
import { requireUser } from "@/server/session";

export default async function WeekPage({ searchParams }: { searchParams: Promise<Query> }) {
  const user = await requireUser();
  const query = await searchParams;
  const requested = parseDay(one(query.week));
  let monday = weekStartOf(requested ?? new Date());
  let ownerId = user.id;

  if (seesAllDays(user) && one(query.person)) {
    const chosen = await prisma.user.findUnique({ where: { id: one(query.person) } });
    if (chosen) ownerId = chosen.id;
  }

  if (!requested) {
    const span = weekSpan(monday);
    const own = await prisma.workDay.count({
      where: { userId: ownerId, loggedOn: { gte: span.start, lt: span.end } },
    });
    if (own === 0) {
      const latest = await prisma.weekFile.findFirst({
        where: seesAllDays(user) && !one(query.person) ? {} : { userId: ownerId },
        orderBy: { weekStart: "desc" },
      });
      if (latest) {
        ownerId = latest.userId;
        monday = weekStartOf(latest.weekStart);
      }
    }
  }

  const { start, end } = weekSpan(monday);
  const [days, owner, file, people, files, enabled] = await Promise.all([
    prisma.workDay.findMany({
      where: { userId: ownerId, loggedOn: { gte: start, lt: end } },
      orderBy: { loggedOn: "asc" },
    }),
    prisma.user.findUnique({ where: { id: ownerId } }),
    prisma.weekFile.findUnique({ where: { userId_weekStart: { userId: ownerId, weekStart: start } } }),
    seesAllDays(user) ? prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } }) : Promise.resolve([]),
    prisma.weekFile.findMany({
      where: seesAllDays(user) ? {} : { userId: user.id },
      include: { user: { select: { name: true } } },
      orderBy: { weekStart: "desc" },
      take: 12,
    }),
    lateEnabled(),
  ]);

  const summary = summarizeDays(days);
  const average = file ? formatAverage(file.averageScore) : summary ? formatAverage(summary.average) : null;
  const line = file && file.passed ? `The stop time you set was passed on ${file.lateCount} days.` : file ? `Late days this week: ${file.lateCount}.` : summary?.line;

  return (
    <div className="stack">
      <Flash query={query} />
      <p className="kicker">Week</p>
      <h1>Week of {shortDate(monday)}</h1>
      <p className="lede">
        {owner ? `${owner.name} · stop time ${owner.stopTime}` : "This week"}. {BOUNDARY}
      </p>
      {!enabled ? (
        <p className="banner">lateEnabled is off. The live row still shows the days. LATE_DAYS will not replace the stored file.</p>
      ) : null}
      <div className="grid-3">
        <article className="stat">
          <strong>{average ?? "–"}</strong>
          <span>Average workload</span>
        </article>
        <article className="stat">
          <strong>{file?.lateCount ?? summary?.lateCount ?? 0}</strong>
          <span>Late days this week</span>
        </article>
        <article className="stat">
          <strong>{file?.dayCount ?? summary?.dayCount ?? 0}</strong>
          <span>Weekdays logged</span>
        </article>
      </div>
      {line ? (
        <p className="filed">
          <strong>{line}</strong>
        </p>
      ) : (
        <p className="card">No workdays in this week yet, so there is no average and no filed line.</p>
      )}
      {file ? <p className="muted">{file.detail}</p> : null}
      <WeekRow cells={buildWeekCells(monday, days)} caption={`Stop time ${owner?.stopTime ?? "18:00"}`} />
      <div className="row no-print">
        <Link className="btn" href={`/week?week=${isoDate(addDays(monday, -7))}&person=${ownerId}`}>
          Previous week
        </Link>
        <Link className="btn" href={`/week?week=${isoDate(addDays(monday, 7))}&person=${ownerId}`}>
          Next week
        </Link>
        <PrintButton />
        <Link className="btn btn-amber" href="/days/new">
          Log a workday
        </Link>
      </div>
      {people.length ? (
        <form className="card row" action="/week">
          <input type="hidden" name="week" value={isoDate(monday)} />
          <label className="field">
            <span>Person</span>
            <select name="person" defaultValue={ownerId}>
              {people.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </select>
          </label>
          <button className="btn" type="submit">
            Show week
          </button>
        </form>
      ) : null}
      <section className="stack">
        <h2>Filed weeks</h2>
        {files.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Week</th>
                  <th>Person</th>
                  <th>Average</th>
                  <th>Late days</th>
                  <th>Line</th>
                </tr>
              </thead>
              <tbody>
                {files.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <Link href={`/week?week=${isoDate(item.weekStart)}&person=${item.userId}`}>{isoDate(item.weekStart)}</Link>
                    </td>
                    <td>{item.user.name}</td>
                    <td>{formatAverage(item.averageScore)}</td>
                    <td>{item.lateCount}</td>
                    <td>{item.passed ? `The stop time you set was passed on ${item.lateCount} days.` : `Late days this week: ${item.lateCount}.`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="card muted">No week has been filed yet. Run LATE_DAYS after the workdays are saved.</p>
        )}
      </section>
    </div>
  );
}
