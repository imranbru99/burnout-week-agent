import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import type { Query } from "@/lib/types";
import { deleteUser, saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Query> }) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const person = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!person) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const admin = isAdmin(actor);
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>{person.name}</h1>
      <p>
        {person.email} · {person.role.name} · stop {person.stopTime}
      </p>
      <UserForm
        action={saveUser}
        roles={roles}
        admin={admin}
        defaults={{
          id: person.id,
          name: person.name,
          email: person.email,
          phone: person.phone,
          address: person.address,
          stopTime: person.stopTime,
          roleId: person.roleId,
          active: person.active,
          notifyOnWeek: person.notifyOnWeek,
        }}
      />
      {admin ? (
        <form className="card stack" action={deleteUser}>
          <input type="hidden" name="id" value={person.id} />
          <p>Deleting an account removes their workdays and week files. Staff cannot do this.</p>
          <label className="check">
            <input type="checkbox" name="confirm" />
            Delete this account
          </label>
          <button className="btn btn-bad" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="banner">Staff accounts cannot edit roles or delete users.</p>
      )}
    </div>
  );
}
