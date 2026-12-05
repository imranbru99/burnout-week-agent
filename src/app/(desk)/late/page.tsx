import { DayTable } from "@/components/day-table";
import { dayWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function LatePage() {
  const user = await requireUser();
  const rows = await prisma.workDay.findMany({
    where: { ...dayWhere(user), late: true },
    include: { user: { select: { name: true, email: true, stopTime: true } } },
    orderBy: { loggedOn: "desc" },
    take: 200,
  });
  return (
    <div className="stack">
      <p className="kicker">Late</p>
      <h1>Days marked yes</h1>
      <p>These workdays were saved as past the stop time. The amber chip is the yes. The score is separate.</p>
      <DayTable rows={rows} base="/days" />
    </div>
  );
}
