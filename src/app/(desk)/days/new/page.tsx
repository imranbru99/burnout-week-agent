import { DayForm } from "@/components/forms";
import { activePeople, canWriteAll } from "@/lib/access";
import { isoDate, parseDay } from "@/lib/dates";
import { one } from "@/lib/format";
import type { Query } from "@/lib/types";
import { saveDay } from "@/server/day-actions";
import { requireUser } from "@/server/session";

export default async function NewDayPage({ searchParams }: { searchParams: Promise<Query> }) {
  const user = await requireUser();
  const query = await searchParams;
  const requested = parseDay(one(query.date));
  const people = canWriteAll(user) ? await activePeople() : null;
  return (
    <div className="stack">
      <p className="kicker">New workday</p>
      <h1>Log a score and a yes or no.</h1>
      <p>Monday to Friday only. The score is 1 to 10. Yes means you worked past the stop time on your profile, which is currently {user.stopTime}.</p>
      <DayForm
        action={saveDay}
        surface="desk"
        people={people}
        defaults={{
          loggedOn: requested ? isoDate(requested) : "",
          score: "5",
          late: "no",
          note: "",
          ownerId: user.id,
        }}
      />
    </div>
  );
}
