import { DayTable } from "@/components/day-table";
import { dayWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function OnTimePage() {
  const user = await requireUser();
  const rows = await prisma.workDay.findMany({
    where: { ...dayWhere(user), late: false },
    include: { user: { select: { name: true, email: true, stopTime: true } } },
    orderBy: { loggedOn: "desc" },
    take: 200,
  });
  return (
    <div className="stack">
      <p className="kicker">On time</p>
      <h1>Days marked no</h1>
      <p>These workdays were saved as finished at or before the stop time. They still count in the average. They do not count as late days.</p>
      <DayTable rows={rows} base="/days" />
    </div>
  );
}
