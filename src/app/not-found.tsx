import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap stack">
      <p className="kicker">404</p>
      <h1>That page is not on the desk.</h1>
      <p className="lede">The address does not match a public page, a week, or an admin screen.</p>
      <div className="row">
        <Link className="btn btn-amber" href="/">
          Home
        </Link>
        <Link className="btn" href="/week-row">
          Week row
        </Link>
        <Link className="btn" href="/contact">
          Contact
        </Link>
      </div>
    </main>
  );
}
