import Link from "next/link";
import { notFound } from "next/navigation";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatAverage } from "@/lib/format";
import { requirePermission } from "@/server/session";

export default async function AdminWeekPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("days.read.all");
  const { id } = await params;
  const file = await prisma.weekFile.findUnique({ where: { id }, include: { user: true } });
  if (!file) notFound();
  const line = file.passed
    ? `The stop time you set was passed on ${file.lateCount} days.`
    : `Late days this week: ${file.lateCount}.`;
  return (
    <div className="stack">
      <p className="kicker">{file.user.email}</p>
      <h1>Week of {isoDate(file.weekStart)}</h1>
      <div className="grid-3">
        <article className="stat">
          <strong>{formatAverage(file.averageScore)}</strong>
          <span>Average workload</span>
        </article>
        <article className="stat">
          <strong>{file.lateCount}</strong>
          <span>Late days</span>
        </article>
        <article className="stat">
          <strong>{file.stopTime}</strong>
          <span>Stop time filed</span>
        </article>
      </div>
      <p className="filed">
        <strong>{line}</strong>
      </p>
      <p>{file.detail}</p>
      <Link href={`/week?week=${isoDate(file.weekStart)}&person=${file.userId}`}>Open on the week page</Link>
    </div>
  );
}
