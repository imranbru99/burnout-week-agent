import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash, ScoreMeter } from "@/components/bits";
import { canEditDay, canViewDay } from "@/lib/access";
import { isoDate, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { explainQueryError, longDate, one } from "@/lib/format";
import { lateLabel } from "@/lib/late";
import type { Query } from "@/lib/types";
import { deleteDay } from "@/server/day-actions";
import { requireUser } from "@/server/session";

export default async function DayPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Query> }) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const day = await prisma.workDay.findUnique({ where: { id }, include: { user: true } });
  if (!day || !canViewDay(user, day.userId)) notFound();
  const error = explainQueryError(one(query.error));
  return (
    <div className="stack">
      <Flash query={query} />
      {error ? <p className="banner bad">{error}</p> : null}
      <p className="kicker">{isoDate(day.loggedOn)}</p>
      <h1>{longDate(day.loggedOn)}</h1>
      <div className="grid-3">
        <article className="stat">
          <strong>{day.score}</strong>
          <span>Workload</span>
          <ScoreMeter score={day.score} late={day.late} />
        </article>
        <article className="stat">
          <strong>{lateLabel(day.late)}</strong>
          <span>Past stop time {day.user.stopTime}</span>
        </article>
        <article className="stat">
          <strong>{day.user.name}</strong>
          <span>{day.user.email}</span>
        </article>
      </div>
      <p className="card">{day.note || "No note on this workday."}</p>
      <div className="row">
        <Link className="btn" href={`/week?week=${isoDate(weekStartOf(day.loggedOn))}&person=${day.userId}`}>
          Week row
        </Link>
        {canEditDay(user, day.userId) ? (
          <Link className="btn btn-amber" href={`/days/${day.id}/edit`}>
            Edit
          </Link>
        ) : null}
      </div>
      {canEditDay(user, day.userId) ? (
        <form className="card stack" action={deleteDay}>
          <input type="hidden" name="id" value={day.id} />
          <input type="hidden" name="surface" value="desk" />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove this workday and queue LATE_DAYS for its week
          </label>
          <button className="btn btn-bad" type="submit">
            Remove workday
          </button>
        </form>
      ) : null}
    </div>
  );
}
