import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function AdminSettingsPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>Install settings</h1>
      <form className="card stack" action={saveSettings}>
        <label className="field">
          <span>Company name</span>
          <input name="companyName" defaultValue={map.get("companyName") || "Late Desk"} />
        </label>
        <label className="field">
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={map.get("supportEmail") || "hello@latedesk.test"} />
        </label>
        <label className="field">
          <span>Desk name</span>
          <input name="deskName" defaultValue={map.get("deskName") || "Stop desk"} />
        </label>
        <label className="check">
          <input type="checkbox" name="lateEnabled" defaultChecked={(map.get("lateEnabled") || "true") === "true"} />
          lateEnabled — allow LATE_DAYS to write week files
        </label>
        <button className="btn btn-amber" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
