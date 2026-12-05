import { SiteFooter, SiteHeader } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let company = "Late Desk";
  try {
    company = (await publicBrand()).companyName;
  } catch {
    company = "Late Desk";
  }
  const user = await getSessionUser();
  return (
    <>
      <SiteHeader company={company} user={user} />
      <main id="main" className="wrap">
        {children}
      </main>
      <SiteFooter company={company} />
    </>
  );
}
