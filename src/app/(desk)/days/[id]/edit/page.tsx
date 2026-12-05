import { notFound } from "next/navigation";
import { DayForm } from "@/components/forms";
import { activePeople, canEditDay, canWriteAll } from "@/lib/access";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { saveDay } from "@/server/day-actions";
import { requireUser } from "@/server/session";

export default async function EditDayPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const day = await prisma.workDay.findUnique({ where: { id } });
  if (!day || !canEditDay(user, day.userId)) notFound();
  const people = canWriteAll(user) ? await activePeople() : null;
  return (
    <div className="stack">
      <p className="kicker">Edit</p>
      <h1>Update this workday</h1>
      <DayForm
        action={saveDay}
        surface="desk"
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
