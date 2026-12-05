"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#1c1b19", color: "#f4efe6", fontFamily: "Segoe UI, sans-serif" }}>
        <main id="main" style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1rem" }}>
          <p style={{ letterSpacing: "0.12em", textTransform: "uppercase", color: "#e8a317" }}>Late Desk</p>
          <h1 style={{ fontFamily: "Georgia, serif" }}>The app shell failed to render.</h1>
          <p>This is the last-resort error screen. Reload the page. If it keeps happening, the local database or session secret needs a look from whoever runs this install.</p>
          {error.digest ? <p>Reference {error.digest}</p> : null}
          <button
            type="button"
            onClick={() => reset()}
            style={{ background: "#e8a317", color: "#2a2110", border: 0, padding: "0.6rem 0.9rem", font: "inherit" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
