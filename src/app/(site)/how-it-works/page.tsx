import type { Metadata } from "next";
import Link from "next/link";
import { BOUNDARY, lateLine, summarizeDays, WORKED_EXAMPLE } from "@/lib/late";

export const metadata: Metadata = {
  title: "How it works",
  description: "How Late Desk turns five weekday scores and yes or no marks into an average and a filed sentence.",
};

export default function HowPage() {
  const summary = summarizeDays(WORKED_EXAMPLE.map((day) => ({ score: day.score, late: day.late })))!;
  return (
    <article className="stack prose">
      <p className="kicker">How it works</p>
      <h1>One score, one yes or no, then the week.</h1>
      <p>You set a stop time on your profile. The seeded desk uses 18:00. That clock is yours. Changing it later does not rewrite old yes or no marks. Those marks are what you recorded on the day.</p>
      <p>On a weekday you save a workload score from 1 to 10 and answer whether you worked past the stop time. Saturday and Sunday are not stored. A future date is refused.</p>
      <p>
        LATE_DAYS reads the workdays in that Monday-to-Sunday span and counts the yes marks. The worked example is yes, yes, no, yes, no. The count is {summary.lateCount}. Because the count is 3 or more, the file says: {lateLine(summary.lateCount)}
      </p>
      <p>
        The average is the scores added together, divided by the number of weekdays logged, then rounded to one decimal. 8 + 7 + 6 + 9 + 5 is {summary.scoreTotal}. Divided by {summary.dayCount} that is {summary.average.toFixed(1)}. A missing weekday is left blank. It is not stored as zero, and it is not a late day.
      </p>
      <p>If the count is 0, 1, or 2, the file says “Late days this week:” and the number. The wording changes at 3. The arithmetic does not.</p>
      <p>{BOUNDARY} The week page shows the average and the filed sentence beside the amber week row.</p>
      <p>
        <Link href="/week-row">Look at the week row</Link> or <Link href="/login">sign in to the seeded week</Link>.
      </p>
    </article>
  );
}
