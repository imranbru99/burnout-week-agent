"use client";

import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap stack">
      <p className="kicker">Something failed</p>
      <h1>The desk could not finish that request.</h1>
      <p className="lede">The page hit an unexpected error. Your workdays are still in the local database. Try the action again, or return to the week row.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <div className="row">
        <button className="btn btn-amber" type="button" onClick={() => reset()}>
          Try again
        </button>
        <Link className="btn" href="/">
          Home
        </Link>
        <Link className="btn" href="/server-error">
          What a server error means
        </Link>
      </div>
    </main>
  );
}
