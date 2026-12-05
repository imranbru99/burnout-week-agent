import type { Metadata } from "next";
import { WeekRow } from "@/components/week-row";
import { summarizeDays, WORKED_EXAMPLE } from "@/lib/late";

export const metadata: Metadata = {
  title: "Week row",
  description: "The Late Desk week row shows five workdays, a score in each cell, and amber when the stop time was passed.",
};

export default function WeekRowPage() {
  const summary = summarizeDays(WORKED_EXAMPLE.map((day) => ({ score: day.score, late: day.late })))!;
  return (
    <article className="stack">
      <p className="kicker">Week row</p>
      <h1>Five cells. Amber means yes.</h1>
      <p className="lede">The row is the whole product in one glance. Monday through Friday, the score you saved, and whether that day passed the stop time.</p>
      <WeekRow
        caption={`Worked example · average ${summary.average.toFixed(1)} · ${summary.line}`}
        cells={WORKED_EXAMPLE.map((day) => ({
          key: day.label,
          label: day.label,
          dateLabel: day.late ? "Past the stop" : "Before the stop",
          score: day.score,
          late: day.late,
        }))}
      />
      <div className="prose">
        <p>An empty cell is a weekday you have not logged. It does not count as late and it does not enter the average. The seeded week fills all five cells, so the average uses five scores and the late count uses three yes marks.</p>
        <p>On the signed-in week page the cells link to the day. The large figure is the average, shown to one decimal. For the seed that figure is 7.0, and the sentence underneath names 3 days.</p>
      </div>
    </article>
  );
}
