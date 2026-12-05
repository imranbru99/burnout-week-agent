import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({ include: { permissions: true, users: true }, orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <h1>Roles</h1>
      <p>ADMIN, STAFF, and USER are fixed names. An admin can change the description and the permission set. Staff cannot.</p>
      <div className="grid-3">
        {roles.map((role) => (
          <article className="card" key={role.id}>
            <h2>
              <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
            </h2>
            <p>{role.description}</p>
            <p className="muted">
              {role.users.length} people · {role.permissions.length} permissions
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
