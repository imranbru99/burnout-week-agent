import Link from "next/link";
import { Flash } from "@/components/bits";
import { DayFilters, DayTable } from "@/components/day-table";
import { dayWhere, readFilters } from "@/lib/access";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { requireUser } from "@/server/session";

export default async function DaysPage({ searchParams }: { searchParams: Promise<Query> }) {
  const user = await requireUser();
  const query = await searchParams;
  const filters = readFilters(query);
  const rows = await prisma.workDay.findMany({
    where: dayWhere(user, filters),
    include: { user: { select: { name: true, email: true, stopTime: true } } },
    orderBy: { loggedOn: "desc" },
    take: 200,
  });
  return (
    <div className="stack">
      <Flash query={query} />
      <div className="row">
        <div>
          <p className="kicker">Days</p>
          <h1>Workdays</h1>
        </div>
        <Link className="btn btn-amber" href="/days/new">
          Log a workday
        </Link>
      </div>
      <DayFilters base="/days" filters={filters} />
      <DayTable rows={rows} base="/days" />
    </div>
  );
}
