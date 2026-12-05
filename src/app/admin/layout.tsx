import { headers } from "next/headers";
import { AdminFrame } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireDesk();
  const company = (await publicBrand()).companyName;
  const path = (await headers()).get("x-pathname") || "";
  return (
    <AdminFrame user={user} company={company} path={path}>
      <main id="main">{children}</main>
    </AdminFrame>
  );
}
