import Link from "next/link";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export default async function ExportPage() {
  const user = await requireUser();
  const all = can(user, "export.days") || can(user, "days.read.all");
  return (
    <div className="stack">
      <p className="kicker">Export</p>
      <h1>CSV of the desk</h1>
      <p>The files are plain text. A cell that begins with =, +, -, or @ is prefixed so a spreadsheet does not treat it as a formula.</p>
      <div className="row">
        <Link className="btn btn-amber" href="/api/days/export">
          My workdays
        </Link>
        <Link className="btn" href="/api/weeks/export">
          My weeks
        </Link>
        {all ? (
          <>
            <Link className="btn" href="/api/days/export?scope=all">
              Every workday
            </Link>
            <Link className="btn" href="/api/weeks/export?scope=all">
              Every week file
            </Link>
          </>
        ) : null}
      </div>
    </div>
  );
}
