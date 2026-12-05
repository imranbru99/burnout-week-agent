import type { WeekCell } from "@/components/week-row";
import { isoDate, weekStartOf, weekdayShort, workdaysOf } from "@/lib/dates";
import { shortDate } from "@/lib/format";

export function buildWeekCells(
  monday: Date,
  days: { id: string; loggedOn: Date; score: number; late: boolean }[],
  hrefBase = "/days",
): WeekCell[] {
  const start = weekStartOf(monday);
  return workdaysOf(start).map((date) => {
    const stamp = isoDate(date);
    const day = days.find((item) => isoDate(item.loggedOn) === stamp);
    return {
      key: stamp,
      label: weekdayShort(date),
      dateLabel: shortDate(date),
      score: day?.score ?? null,
      late: day ? day.late : null,
      href: day ? `${hrefBase}/${day.id}` : `${hrefBase}/new?date=${stamp}`,
    };
  });
}
