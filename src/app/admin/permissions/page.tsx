import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function PermissionsPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({
    include: { permissions: { include: { permission: true } } },
    orderBy: { name: "asc" },
  });
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  return (
    <div className="stack">
      <h1>Permission matrix</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Permission</th>
              {roles.map((role) => (
                <th key={role.id}>{role.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>
                  {permission.name}
                  <div className="muted">{permission.key}</div>
                </td>
                {roles.map((role) => (
                  <td key={role.id}>{role.permissions.some((row) => row.permissionId === permission.id) ? "Yes" : "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
