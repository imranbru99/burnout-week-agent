import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { requirePermission } from "@/server/session";

export default async function JobPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Query> }) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>{job.type}</h1>
      <p>
        Status {job.status}. Attempts {job.attempts}. {job.createdBy ? `Queued by ${job.createdBy.email}.` : ""}
      </p>
      <pre className="card">{job.payload}</pre>
      {job.result ? <p className="card">{job.result}</p> : null}
      {job.lastError ? <p className="banner bad">{job.lastError}</p> : null}
    </div>
  );
}
