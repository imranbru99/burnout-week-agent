import { notFound } from "next/navigation";
import { DayForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { saveDay } from "@/server/day-actions";
import { requirePermission } from "@/server/session";

export default async function AdminEditDay({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("days.write.all");
  const { id } = await params;
  const day = await prisma.workDay.findUnique({ where: { id } });
  if (!day) notFound();
  const people = await activePeople();
  return (
    <div className="stack">
      <h1>Edit workday</h1>
      <DayForm
        action={saveDay}
        surface="admin"
        people={people}
        defaults={{
          id: day.id,
          loggedOn: isoDate(day.loggedOn),
          score: String(day.score),
          late: day.late ? "yes" : "no",
          note: day.note,
          ownerId: day.userId,
        }}
      />
    </div>
  );
}
