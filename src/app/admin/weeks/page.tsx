import Link from "next/link";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatAverage } from "@/lib/format";
import { requirePermission } from "@/server/session";

export default async function AdminWeeksPage() {
  await requirePermission("days.read.all");
  const files = await prisma.weekFile.findMany({
    include: { user: { select: { name: true, email: true } } },
    orderBy: { weekStart: "desc" },
  });
  return (
    <div className="stack">
      <h1>Week files</h1>
      <p>Each file is what LATE_DAYS wrote while lateEnabled was on.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Week</th>
              <th>Person</th>
              <th>Average</th>
              <th>Late</th>
              <th>Stop</th>
            </tr>
          </thead>
          <tbody>
            {files.map((file) => (
              <tr key={file.id}>
                <td>
                  <Link href={`/admin/weeks/${file.id}`}>{isoDate(file.weekStart)}</Link>
                </td>
                <td>{file.user.name}</td>
                <td>{formatAverage(file.averageScore)}</td>
                <td>{file.lateCount}</td>
                <td>{file.stopTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
