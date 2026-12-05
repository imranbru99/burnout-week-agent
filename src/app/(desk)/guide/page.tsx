import { BOUNDARY, lateLine, WORKED_EXAMPLE } from "@/lib/late";

export default function GuidePage() {
  return (
    <article className="stack prose">
      <p className="kicker">Guide</p>
      <h1>How to keep the week honest.</h1>
      <p>Set the stop time on your profile before you rely on the yes or no. The seed uses 18:00. The question on each workday is whether you worked past that clock, not whether the score felt high.</p>
      <p>Log Monday to Friday. Pick a score from 1 to 10. Choose yes or no. Saving the day queues LATE_DAYS for that Monday. An admin or a staff member can also run the queue from the admin button, or from npm run jobs on the machine.</p>
      <p>
        The worked example is {WORKED_EXAMPLE.map((day) => `${day.label} ${day.score} ${day.late ? "yes" : "no"}`).join(", ")}. The filed line is: {lateLine(3)}
      </p>
      <p>A count under 3 uses the other sentence: {lateLine(2)} Open the week page to see the average to one decimal and the amber row.</p>
      <p>{BOUNDARY}</p>
      <p>If lateEnabled is off, the live row still adds up, and the job writes a skip instead of a new file. Turn the flag on from admin settings when you want filing to resume.</p>
    </article>
  );
}
