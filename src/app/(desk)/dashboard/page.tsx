import Link from "next/link";
import { WeekRow } from "@/components/week-row";
import { dayWhere } from "@/lib/access";
import { addDays, isoDate, weekSpan, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatAverage, shortDate } from "@/lib/format";
import { BOUNDARY, summarizeDays } from "@/lib/late";
import { lateEnabled } from "@/lib/settings";
import { buildWeekCells } from "@/lib/week-view";
import { requireUser } from "@/server/session";

export default async function DashboardPage() {
  const user = await requireUser();
  const monday = weekStartOf(new Date());
  const { start, end } = weekSpan(monday);
  const [days, unread, enabled, person] = await Promise.all([
    prisma.workDay.findMany({
      where: { ...dayWhere(user), loggedOn: { gte: start, lt: end }, userId: user.id },
      orderBy: { loggedOn: "asc" },
    }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
    lateEnabled(),
    prisma.user.findUnique({ where: { id: user.id } }),
  ]);
  const summary = summarizeDays(days);
  return (
    <div className="stack">
      <p className="kicker">Today</p>
      <h1>Good to see you, {user.name.split(" ")[0]}.</h1>
      <p className="lede">
        Your stop time is {person?.stopTime ?? user.stopTime}. This week starts {shortDate(monday)}. {BOUNDARY}
      </p>
      <div className="grid-3">
        <article className="stat">
          <strong>{summary ? formatAverage(summary.average) : "–"}</strong>
          <span>Average workload this week</span>
        </article>
        <article className="stat">
          <strong>{summary?.lateCount ?? 0}</strong>
          <span>Late days so far</span>
        </article>
        <article className="stat">
          <strong>{unread}</strong>
          <span>Unread notices</span>
        </article>
      </div>
      {summary ? <p className="filed"><strong>{summary.line}</strong></p> : <p className="card">No workday is logged in this calendar week yet.</p>}
      <WeekRow cells={buildWeekCells(monday, days)} caption={`Week of ${isoDate(monday)}`} />
      {!enabled ? <p className="banner">lateEnabled is off. LATE_DAYS will not rewrite the week file until an admin turns it on.</p> : null}
      <div className="row">
        <Link className="btn btn-amber" href="/days/new">
          Log a workday
        </Link>
        <Link className="btn" href="/week">
          Open the week page
        </Link>
        <Link className="btn" href={`/week?week=${isoDate(addDays(monday, 0))}`}>
          Filed line
        </Link>
      </div>
    </div>
  );
}
