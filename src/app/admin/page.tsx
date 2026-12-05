import Link from "next/link";
import { prisma } from "@/lib/db";
import { lateEnabled } from "@/lib/settings";
import { processJobs } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export default async function AdminHome() {
  await requireDesk();
  const [people, days, weeks, pending, enabled] = await Promise.all([
    prisma.user.count(),
    prisma.workDay.count(),
    prisma.weekFile.count(),
    prisma.job.count({ where: { status: "pending" } }),
    lateEnabled(),
  ]);
  return (
    <div className="stack">
      <p className="kicker">Admin</p>
      <h1>Stop desk</h1>
      <p>LATE_DAYS counts yes days and files the sentence. lateEnabled is {enabled ? "on" : "off"}.</p>
      <div className="grid-3">
        <article className="stat">
          <strong>{people}</strong>
          <span>Accounts</span>
        </article>
        <article className="stat">
          <strong>{days}</strong>
          <span>Workdays</span>
        </article>
        <article className="stat">
          <strong>{weeks}</strong>
          <span>Week files</span>
        </article>
        <article className="stat">
          <strong>{pending}</strong>
          <span>Pending jobs</span>
        </article>
      </div>
      <form action={processJobs}>
        <button className="btn btn-amber" type="submit">
          Run the job queue
        </button>
      </form>
      <div className="row">
        <Link href="/admin/jobs">Queue</Link>
        <Link href="/admin/weeks">Week files</Link>
        <Link href="/admin/settings">lateEnabled</Link>
      </div>
    </div>
  );
}
