export const DEFAULT_STOP = "18:00";
export const LATE_THRESHOLD = 3;
export const BOUNDARY = "Late Desk counts late days. It does not diagnose burnout.";

export const WORKED_EXAMPLE = [
  { label: "Mon", score: 8, late: true, note: "The edit ran past 18:00. I stayed for the last chapter notes." },
  { label: "Tue", score: 7, late: true, note: "A client call started at 17:40 and ended at 18:25." },
  { label: "Wed", score: 6, late: false, note: "The laptop closed at 17:50, before the stop time." },
  { label: "Thu", score: 9, late: true, note: "Press proofs arrived at 17:10. I was still at the desk at 19:05." },
  { label: "Fri", score: 5, late: false, note: "A short list. I logged off at 16:40." },
] as const;

export function lateLine(count: number) {
  if (count >= LATE_THRESHOLD) {
    return `The stop time you set was passed on ${count} days.`;
  }
  return `Late days this week: ${count}.`;
}

export function toTenth(value: number) {
  return Math.round(value * 10) / 10;
}

export function isStopTime(value: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function summarizeDays(days: { score: number; late: boolean }[]) {
  if (!days.length) return null;
  const scoreTotal = days.reduce((sum, day) => sum + day.score, 0);
  const lateCount = days.filter((day) => day.late).length;
  const average = toTenth(scoreTotal / days.length);
  return {
    scoreTotal,
    lateCount,
    dayCount: days.length,
    average,
    passed: lateCount >= LATE_THRESHOLD,
    line: lateLine(lateCount),
  };
}

export function weekDetail(input: {
  email: string;
  weekStart: string;
  average: number;
  dayCount: number;
  scoreTotal: number;
  stopTime: string;
  line: string;
}) {
  return `Week of ${input.weekStart} for ${input.email}: workload average ${input.average.toFixed(1)} across ${input.dayCount} weekdays (score total ${input.scoreTotal}). Stop time ${input.stopTime}. ${input.line} ${BOUNDARY}`;
}

export function lateLabel(late: boolean) {
  return late ? "Yes" : "No";
}
