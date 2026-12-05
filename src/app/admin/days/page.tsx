import Link from "next/link";
import { Flash } from "@/components/bits";
import { DayFilters, DayTable } from "@/components/day-table";
import { readFilters } from "@/lib/access";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { requirePermission } from "@/server/session";

export default async function AdminDaysPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("days.read.all");
  const query = await searchParams;
  const filters = readFilters(query);
  const where: { score?: { gte: number }; late?: boolean; OR?: object[] } = {};
  if (filters.minScore) where.score = { gte: filters.minScore };
  if (filters.late === "yes") where.late = true;
  if (filters.late === "no") where.late = false;
  if (filters.q) {
    where.OR = [
      { note: { contains: filters.q } },
      { user: { name: { contains: filters.q } } },
      { user: { email: { contains: filters.q } } },
    ];
  }
  const rows = await prisma.workDay.findMany({
    where,
    include: { user: { select: { name: true, email: true, stopTime: true } } },
    orderBy: { loggedOn: "desc" },
    take: 300,
  });
  return (
    <div className="stack">
      <Flash query={query} />
      <div className="row">
        <h1>Every workday</h1>
        <Link className="btn btn-amber" href="/admin/days/new">
          Add a workday
        </Link>
      </div>
      <DayFilters base="/admin/days" filters={filters} />
      <DayTable rows={rows} base="/admin/days" />
    </div>
  );
}
