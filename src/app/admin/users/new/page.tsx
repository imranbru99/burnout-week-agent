import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const member = roles.find((role) => role.name === "USER");
  return (
    <div className="stack">
      <h1>Add a person</h1>
      <UserForm
        action={saveUser}
        roles={roles}
        admin={isAdmin(actor)}
        defaults={{
          name: "",
          email: "",
          phone: "",
          address: "",
          stopTime: "18:00",
          roleId: member?.id || "",
          active: true,
          notifyOnWeek: true,
        }}
      />
    </div>
  );
}
