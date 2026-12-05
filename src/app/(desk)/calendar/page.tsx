import Link from "next/link";
import { dayWhere } from "@/lib/access";
import { isoDate, monthKey, monthStart, parseMonth, startOfDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { one, shortDate } from "@/lib/format";
import type { Query } from "@/lib/types";
import { requireUser } from "@/server/session";

export default async function CalendarPage({ searchParams }: { searchParams: Promise<Query> }) {
  const user = await requireUser();
  const query = await searchParams;
  const month = parseMonth(one(query.month)) ?? monthStart(new Date());
  const next = new Date(month.getFullYear(), month.getMonth() + 1, 1);
  const prev = new Date(month.getFullYear(), month.getMonth() - 1, 1);
  const days = await prisma.workDay.findMany({
    where: { ...dayWhere(user), loggedOn: { gte: month, lt: next } },
    orderBy: { loggedOn: "asc" },
  });
  const byDate = new Map(days.map((day) => [isoDate(day.loggedOn), day]));
  const lead = (month.getDay() + 6) % 7;
  const cells: Array<{ date: Date | null }> = [];
  for (let i = 0; i < lead; i += 1) cells.push({ date: null });
  const cursor = startOfDay(month);
  while (cursor < next) {
    cells.push({ date: new Date(cursor) });
    cursor.setDate(cursor.getDate() + 1);
  }

  return (
    <div className="stack">
      <p className="kicker">Calendar</p>
      <h1>{shortDate(month).replace(/^\d+\s/, "")}</h1>
      <div className="row">
        <Link className="btn" href={`/calendar?month=${monthKey(prev)}`}>
          Previous
        </Link>
        <Link className="btn" href={`/calendar?month=${monthKey(next)}`}>
          Next
        </Link>
      </div>
      <div className="cal" aria-label="Month">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label) => (
          <div key={label} className="muted">
            {label}
          </div>
        ))}
        {cells.map((cell, index) => {
          if (!cell.date) return <div key={`gap-${index}`} className="cell off" />;
          const stamp = isoDate(cell.date);
          const day = byDate.get(stamp);
          const weekend = cell.date.getDay() === 0 || cell.date.getDay() === 6;
          return (
            <div key={stamp} className={day?.late ? "cell late" : weekend ? "cell off" : "cell"}>
              <div>{cell.date.getDate()}</div>
              {day ? (
                <Link href={`/days/${day.id}`}>
                  {day.score} · {day.late ? "yes" : "no"}
                </Link>
              ) : weekend ? (
                <span>Closed</span>
              ) : (
                <Link href={`/days/new?date=${stamp}`}>Open</Link>
              )}
            </div>
          );
        })}
      </div>
      <p className="muted">Amber cells are yes days. Weekend boxes stay closed.</p>
    </div>
  );
}
