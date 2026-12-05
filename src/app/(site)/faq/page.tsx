import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about stop times, late counts, roles, and what Late Desk refuses to conclude.",
};

const items = [
  ["What does a workday store?", "A date from Monday to Friday, a workload score from 1 to 10, a yes or no for working past your stop time, and an optional note."],
  ["What is the stop time?", "The clock you set, in 24-hour HH:MM. The seed uses 18:00. The yes or no is your record of whether that clock was passed."],
  ["When does the sentence change?", "LATE_DAYS counts yes days in the week. At 3 or more it files “The stop time you set was passed on <n> days.” Otherwise it files “Late days this week: <n>.”"],
  ["Does three late days mean burnout?", "No. The desk counts days. It does not diagnose burnout, name a condition, or tell you to seek a particular kind of care."],
  ["What is the average?", "Scores added, divided by the number of logged weekdays, rounded to one decimal. The seed is 8, 7, 6, 9, 5, which is 7.0."],
  ["Who can delete an account?", "Only an admin, and only through the server action that checks the admin role and the users.delete permission. Staff cannot delete users."],
  ["Who can edit roles?", "Only an admin. If a staff account posts a different role, the action refuses with “Staff accounts cannot edit roles.”"],
  ["Does the app send email?", "No. Notices stay inside the desk. The contact form writes a row in SQLite."],
  ["What is lateEnabled?", "A setting. When it is false, LATE_DAYS writes an audit line and does not create, update, or delete the week file."],
  ["Can I log a weekend?", "No. The form rejects Saturday and Sunday. The job also ignores a non-workday if one were present."],
];

export default function FaqPage() {
  return (
    <article className="stack">
      <p className="kicker">FAQ</p>
      <h1>Straight answers.</h1>
      {items.map(([question, answer]) => (
        <section className="card" key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
    </article>
  );
}
