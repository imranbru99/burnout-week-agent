import { NextResponse } from "next/server";
import { canViewDay } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const scope = new URL(request.url).searchParams.get("scope") || "own";
  const where: { userId?: string } = {};
  if (scope === "all") {
    if (!can(user, "export.days") && !can(user, "days.read.all")) {
      return new NextResponse("Not allowed", { status: 403 });
    }
  } else {
    where.userId = user.id;
  }
  const rows = await prisma.weekFile.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: { weekStart: "desc" },
  });
  const visible = rows.filter((row) => canViewDay(user, row.userId));
  const csv = toCsv([
    ["week_start", "average", "late_count", "day_count", "passed", "stop_time", "detail", "person", "email"],
    ...visible.map((row) => [
      isoDate(row.weekStart),
      row.averageScore.toFixed(1),
      row.lateCount,
      row.dayCount,
      row.passed ? "yes" : "no",
      row.stopTime,
      row.detail,
      row.user.name,
      row.user.email,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="late-desk-weeks.csv"',
    },
  });
}
