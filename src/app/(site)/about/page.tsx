import type { Metadata } from "next";
import { BOUNDARY } from "@/lib/late";

export const metadata: Metadata = {
  title: "About",
  description: "Late Desk is a local weekday log for a stop time, a workload score, and a yes or no. It is kept by Imran Ahmed.",
};

export default function AboutPage() {
  return (
    <article className="stack prose">
      <p className="kicker">About</p>
      <h1>A desk that stops at the clock you chose.</h1>
      <p>
        Late Desk started as a paper row on a charcoal blotter: five boxes, Monday to Friday, an amber tick when the evening ran long. The software keeps that row. It does not add a diagnosis, a ranking of people, or a message that says you should feel a certain way about the week.
      </p>
      <p>
        Mira Solano runs the Amber Quay install. Owen Briggs watches the job queue. Leah Okonkwo keeps the demonstration week: stop time 18:00, scores 8, 7, 6, 9 and 5, and late marks of yes, yes, no, yes, no. The filed line names 3 days. The average is 7.0.
      </p>
      <p>
        The product is a local Next.js app with a SQLite file. Accounts are ADMIN, STAFF, and USER. Staff can keep the desk tidy. They cannot change roles or delete people. That split is enforced in the server actions, not only in the buttons you see.
      </p>
      <p>{BOUNDARY}</p>
      <p>
        Late Desk is published by Imran Ahmed. Questions about this install can go to me@imrandev.bd. The in-app contact form stores a message for the desk. It does not send mail.
      </p>
    </article>
  );
}
