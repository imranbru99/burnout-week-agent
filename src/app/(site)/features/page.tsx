import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Week row, stop time, LATE_DAYS, CSV export, roles, and a dark or light charcoal desk.",
};

const features = [
  ["Week row", "Monday to Friday in one strip. Amber when the day was past the stop time. Charcoal when it was not."],
  ["Workload score", "A whole number from 1 to 10. The week average is kept to one decimal."],
  ["Stop time", "A 24-hour clock you set, seeded at 18:00. Each day stores yes or no against that clock."],
  ["LATE_DAYS", "A queue job. Run it with npm run jobs or the button on the admin desk."],
  ["lateEnabled", "An install flag. Off means the job skips filing and leaves the stored week file where it is."],
  ["CSV", "Download your workdays or, with permission, every desk. Weeks export as their own file."],
  ["Roles", "ADMIN, STAFF, and USER. Staff cannot edit roles or delete accounts."],
  ["Dark and light", "The same amber marks on charcoal or on warm paper. The choice stays in this browser."],
];

export default function FeaturesPage() {
  return (
    <article className="stack">
      <p className="kicker">Features</p>
      <h1>What the desk actually does.</h1>
      <p className="lede">No checkout, no email delivery, no file upload, no live model, and no Redis. The database is a SQLite file on the machine that runs the app.</p>
      <div className="grid-2">
        {features.map(([title, body]) => (
          <section className="card" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
