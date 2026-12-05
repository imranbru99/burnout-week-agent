import { writeAudit } from "@/lib/audit";
import { isoDate, isWorkday, parseDay, weekSpan } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { BOUNDARY, summarizeDays, weekDetail } from "@/lib/late";
import { lateEnabled } from "@/lib/settings";

export function parseWeekPayload(payload: string) {
  let parsed: { userId?: string; weekStart?: string };
  try {
    parsed = JSON.parse(payload) as { userId?: string; weekStart?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.userId || typeof parsed.userId !== "string") {
    throw new Error("Job payload is missing userId.");
  }
  const weekStart = parsed.weekStart ? parseDay(parsed.weekStart) : null;
  if (!weekStart) throw new Error("Job payload is missing a weekStart date.");
  if (weekStart.getDay() !== 1) throw new Error("weekStart must be a Monday.");
  return { userId: parsed.userId, weekStart };
}

export async function applyLateDays(userId: string, weekStart: Date, actorId: string | null) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("That account is no longer on the desk.");

  const { start, end } = weekSpan(weekStart);
  const when = isoDate(start);

  if (!(await lateEnabled())) {
    const detail = `Skipped the week of ${when} for ${user.email} because lateEnabled is off. No week file was written or removed.`;
    await writeAudit(actorId, "week.skip", "WeekFile", null, detail);
    return detail;
  }

  const stored = await prisma.workDay.findMany({
    where: { userId, loggedOn: { gte: start, lt: end } },
    orderBy: { loggedOn: "asc" },
  });
  const days = stored.filter((day) => isWorkday(day.loggedOn));

  const existing = await prisma.weekFile.findUnique({
    where: { userId_weekStart: { userId, weekStart: start } },
  });

  if (!days.length) {
    if (existing) await prisma.weekFile.delete({ where: { id: existing.id } });
    const detail = `LATE_DAYS for ${user.email} on ${when} removed the week file because the week has no workdays.`;
    await writeAudit(actorId, "week.clear", "WeekFile", existing?.id ?? null, detail);
    return detail;
  }

  const summary = summarizeDays(days);
  if (!summary) throw new Error("The week had workdays but no summary could be built.");

  const detail = weekDetail({
    email: user.email,
    weekStart: when,
    average: summary.average,
    dayCount: summary.dayCount,
    scoreTotal: summary.scoreTotal,
    stopTime: user.stopTime,
    line: summary.line,
  });

  const saved = await prisma.weekFile.upsert({
    where: { userId_weekStart: { userId, weekStart: start } },
    create: {
      userId,
      weekStart: start,
      averageScore: summary.average,
      scoreTotal: summary.scoreTotal,
      lateCount: summary.lateCount,
      dayCount: summary.dayCount,
      passed: summary.passed,
      stopTime: user.stopTime,
      detail,
    },
    update: {
      averageScore: summary.average,
      scoreTotal: summary.scoreTotal,
      lateCount: summary.lateCount,
      dayCount: summary.dayCount,
      passed: summary.passed,
      stopTime: user.stopTime,
      detail,
    },
  });

  await writeAudit(actorId, "week.write", "WeekFile", saved.id, detail);

  const changed =
    !existing ||
    existing.lateCount !== summary.lateCount ||
    existing.passed !== summary.passed ||
    existing.dayCount !== summary.dayCount ||
    existing.stopTime !== user.stopTime ||
    existing.averageScore.toFixed(1) !== summary.average.toFixed(1);

  if (changed && user.notifyOnWeek && user.active) {
    await prisma.notification.create({
      data: {
        userId,
        title: "Week filed",
        body: `Week of ${when}: average ${summary.average.toFixed(1)}. Stop time ${user.stopTime}. ${summary.line} ${BOUNDARY}`,
      },
    });
  }

  return detail;
}
