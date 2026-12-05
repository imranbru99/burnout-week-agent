import { NextResponse } from "next/server";
import { canViewDay } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { isoDate, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where: { userId?: string } = {};
  if (scope === "all") {
    if (!can(user, "export.days") && !can(user, "days.read.all")) {
      return new NextResponse("Not allowed", { status: 403 });
    }
  } else {
    where.userId = user.id;
  }
  const rows = await prisma.workDay.findMany({
    where,
    include: { user: { select: { name: true, email: true, stopTime: true } } },
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
  });
  const visible = rows.filter((row) => canViewDay(user, row.userId));
  const csv = toCsv([
    ["date", "score", "late", "note", "week_start", "stop_time", "person", "email"],
    ...visible.map((row) => [
      isoDate(row.loggedOn),
      row.score,
      row.late ? "yes" : "no",
      row.note,
      isoDate(weekStartOf(row.loggedOn)),
      row.user.stopTime,
      row.user.name,
      row.user.email,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="late-desk-days.csv"',
    },
  });
}
