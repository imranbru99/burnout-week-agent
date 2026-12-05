import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import type { Query } from "@/lib/types";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export default async function RolePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Query> }) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>{role.name}</h1>
      {admin ? (
        <form className="card stack" action={saveRole}>
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={role.description} required />
          </label>
          <fieldset className="stack">
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label className="check" key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  {permission.name} · {permission.key}
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn btn-amber" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="stack">
          <p className="banner">Staff accounts cannot edit roles.</p>
          <p>{role.description}</p>
          <ul>
            {permissions
              .filter((permission) => selected.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>{permission.name}</li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
