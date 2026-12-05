import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Late Desk stores accounts, workdays, and the session cookie on a local SQLite file.",
};

export default function PrivacyPage() {
  return (
    <article className="stack prose">
      <p className="kicker">Privacy</p>
      <h1>The file stays on this machine.</h1>
      <p>Late Desk stores accounts, workdays, week files, notices, audit lines, journal posts, and contact messages in a SQLite database named prisma/dev.db. There is no separate analytics vendor and no Redis cache.</p>
      <p>Passwords are hashed with bcrypt before they are saved. The session is a JSON Web Token signed with HS256 and stored in an httpOnly cookie named latedesk_session. The cookie is not available to browser scripts. It lasts seven days.</p>
      <p>A workday contains the date, the score, the yes or no, and the note you typed. The week file contains the average, the late count, the stop time, and the filed sentence. Staff with permission can read every desk. A member reads only their own rows.</p>
      <p>The contact form stores the name, email, subject, and message you submit. It is visible to people who hold messages.read. You can ask the admin of this install to delete it. This app does not email that request anywhere.</p>
      <p>Theme choice is kept in localStorage under latedesk-theme so the charcoal or paper background returns on the next visit. That value never goes to the database.</p>
    </article>
  );
}
