import { headers } from "next/headers";
import { DeskFrame } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const company = (await publicBrand()).companyName;
  const path = (await headers()).get("x-pathname") || "";
  return (
    <DeskFrame user={user} company={company} path={path}>
      <main id="main">{children}</main>
    </DeskFrame>
  );
}
