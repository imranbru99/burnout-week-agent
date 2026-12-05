import Link from "next/link";
import { Flash } from "@/components/bits";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { enqueueWeek, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, people] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 50, include: { createdBy: { select: { email: true } } } }),
    prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
  ]);
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>LATE_DAYS queue</h1>
      <form action={processJobs}>
        <button className="btn btn-amber" type="submit">
          Run the job queue
        </button>
      </form>
      <form className="card grid-2" action={enqueueWeek}>
        <label className="field">
          <span>Person</span>
          <select name="userId" required>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Any day in the week</span>
          <input name="weekOf" type="date" required />
        </label>
        <button className="btn" type="submit">
          Enqueue LATE_DAYS
        </button>
      </form>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Status</th>
              <th>When</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{job.type}</Link>
                </td>
                <td>{job.status}</td>
                <td>{isoDate(job.createdAt)}</td>
                <td>{job.createdBy?.email || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
