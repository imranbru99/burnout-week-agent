import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Server error",
  description: "What to do when Late Desk hits an unexpected server error.",
};

export default function ServerErrorPage() {
  return (
    <article className="stack prose">
      <p className="kicker">Server error</p>
      <h1>When the desk cannot complete a request.</h1>
      <p>This page explains a server-side failure. It is not itself an error. If a page throws, Late Desk shows the error screen with a way to try again. A failure of the root shell shows the charcoal fallback instead.</p>
      <p>Check that prisma/dev.db is present, that JWT_SECRET is at least 32 characters, and that the dev server was started from this app folder. The job runner is separate: npm run jobs prints how many LATE_DAYS rows it completed.</p>
      <p>Your scores are not deleted by a failed page render. If a save told you it could not finish, open the day again and confirm the line before you retype the note.</p>
      <p>
        <Link href="/">Return home</Link>
      </p>
    </article>
  );
}
