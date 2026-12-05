import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash, ScoreMeter } from "@/components/bits";
import { isoDate, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { longDate } from "@/lib/format";
import { lateLabel } from "@/lib/late";
import type { Query } from "@/lib/types";
import { deleteDay } from "@/server/day-actions";
import { requirePermission } from "@/server/session";

export default async function AdminDayPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Query> }) {
  await requirePermission("days.read.all");
  const { id } = await params;
  const query = await searchParams;
  const day = await prisma.workDay.findUnique({ where: { id }, include: { user: true } });
  if (!day) notFound();
  return (
    <div className="stack">
      <Flash query={query} />
      <p className="kicker">{isoDate(day.loggedOn)}</p>
      <h1>
        {day.user.name} · {longDate(day.loggedOn)}
      </h1>
      <div className="grid-3">
        <article className="stat">
          <strong>{day.score}</strong>
          <span>Workload</span>
          <ScoreMeter score={day.score} late={day.late} />
        </article>
        <article className="stat">
          <strong>{lateLabel(day.late)}</strong>
          <span>Past {day.user.stopTime}</span>
        </article>
      </div>
      <p className="card">{day.note || "No note."}</p>
      <div className="row">
        <Link className="btn" href={`/admin/days/${day.id}/edit`}>
          Edit
        </Link>
        <Link className="btn" href={`/week?week=${isoDate(weekStartOf(day.loggedOn))}&person=${day.userId}`}>
          Week page
        </Link>
      </div>
      <form className="card stack" action={deleteDay}>
        <input type="hidden" name="id" value={day.id} />
        <input type="hidden" name="surface" value="admin" />
        <label className="check">
          <input type="checkbox" name="confirm" />
          Remove this workday
        </label>
        <button className="btn btn-bad" type="submit">
          Remove
        </button>
      </form>
    </div>
  );
}
