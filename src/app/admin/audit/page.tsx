import { prisma } from "@/lib/db";
import { longDate } from "@/lib/format";
import { requirePermission } from "@/server/session";

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({
    include: { actor: { select: { email: true } } },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return (
    <div className="stack">
      <h1>Audit</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Action</th>
              <th>Actor</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{longDate(row.createdAt)}</td>
                <td>{row.action}</td>
                <td>{row.actor?.email || "System"}</td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
