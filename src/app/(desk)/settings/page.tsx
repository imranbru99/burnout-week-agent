import { publicBrand, lateEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export default async function SettingsPage() {
  const user = await requireUser();
  const [brand, enabled] = await Promise.all([publicBrand(), lateEnabled()]);
  return (
    <div className="stack">
      <p className="kicker">Settings</p>
      <h1>This install</h1>
      <div className="grid-2">
        <article className="card">
          <h2>Your stop time</h2>
          <p>
            {user.stopTime}. Change it on your profile. Old yes and no marks stay as you saved them.
          </p>
        </article>
        <article className="card">
          <h2>lateEnabled</h2>
          <p>{enabled ? "On. LATE_DAYS may write week files." : "Off. LATE_DAYS will skip filing."}</p>
          <p className="muted">
            {brand.companyName} · {brand.deskName} · {brand.supportEmail}
          </p>
        </article>
      </div>
      <p className="muted">Members read the flag here. Admins and staff with settings permission change it on the admin desk.</p>
    </div>
  );
}
