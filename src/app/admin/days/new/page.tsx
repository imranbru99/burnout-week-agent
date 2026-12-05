import { DayForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { saveDay } from "@/server/day-actions";
import { requirePermission } from "@/server/session";

export default async function AdminNewDayPage() {
  const user = await requirePermission("days.write.all");
  const people = await activePeople();
  return (
    <div className="stack">
      <h1>Add a workday</h1>
      <DayForm
        action={saveDay}
        surface="admin"
        people={people}
        defaults={{ loggedOn: "", score: "5", late: "no", note: "", ownerId: user.id }}
      />
    </div>
  );
}
