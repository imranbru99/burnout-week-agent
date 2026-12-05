import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function ChartsPage() {
  await requirePermission("days.read.all");
  const days = await prisma.workDay.findMany({ select: { score: true, late: true } });
  const buckets = Array.from({ length: 10 }, (_, index) => ({
    score: index + 1,
    count: days.filter((day) => day.score === index + 1).length,
  }));
  const max = Math.max(1, ...buckets.map((bucket) => bucket.count));
  const late = days.filter((day) => day.late).length;
  const clear = days.length - late;
  return (
    <div className="stack">
      <h1>Scores and late marks</h1>
      <p>
        {days.length} workdays. {late} marked yes. {clear} marked no.
      </p>
      <div className="card bars">
        {buckets.map((bucket) => (
          <div className="bar" key={bucket.score}>
            <span>Score {bucket.score}</span>
            <span className="track">
              <i style={{ width: `${(bucket.count / max) * 100}%` }} />
            </span>
            <span>{bucket.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
