import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forbidden",
  description: "That Late Desk action is outside your role.",
};

export default function ForbiddenPage() {
  return (
    <article className="stack">
      <p className="kicker">403</p>
      <h1>That action is outside your role.</h1>
      <p className="lede">Staff cannot edit roles or delete accounts. Members cannot open the admin desk. If you reached this page from a button, the server action refused the change as well.</p>
      <div className="row">
        <Link className="btn btn-amber" href="/dashboard">
          Back to the desk
        </Link>
        <Link className="btn" href="/">
          Home
        </Link>
      </div>
    </article>
  );
}
