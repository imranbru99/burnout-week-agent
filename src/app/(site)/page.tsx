import Link from "next/link";
import { WeekRow } from "@/components/week-row";
import { prisma } from "@/lib/db";
import { BOUNDARY, summarizeDays, WORKED_EXAMPLE } from "@/lib/late";

export default async function HomePage() {
  const summary = summarizeDays(WORKED_EXAMPLE.map((day) => ({ score: day.score, late: day.late })));
  const quotes = await prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });
  const cells = WORKED_EXAMPLE.map((day) => ({
    key: day.label,
    label: day.label,
    dateLabel: "Worked example",
    score: day.score,
    late: day.late,
    href: "/week-row",
  }));

  return (
    <div className="stack">
      <section className="hero">
        <p className="kicker">Charcoal desk · amber stop</p>
        <h1>Leave at the time you set. Count the days you did not.</h1>
        <p className="lede">
          Late Desk is a weekday log. Each workday holds a workload score from 1 to 10 and a yes or no: did you work past the stop time you chose? LATE_DAYS counts the yes marks in the week. At three or more, it files one sentence that names the count.
        </p>
        <div className="row">
          <Link className="btn btn-amber" href="/register">
            Open a desk
          </Link>
          <Link className="btn" href="/how-it-works">
            See the rule
          </Link>
        </div>
      </section>

      <WeekRow cells={cells} caption="Five weekdays. Stop time 18:00. Scores 8, 7, 6, 9, 5." />

      <section className="grid-3">
        <article className="stat">
          <strong>{summary ? summary.average.toFixed(1) : "0.0"}</strong>
          <span>Average workload in the worked example</span>
        </article>
        <article className="stat">
          <strong>{summary?.lateCount ?? 0}</strong>
          <span>Days marked yes, past 18:00</span>
        </article>
        <article className="filed">
          <strong>{summary?.line}</strong>
          <p>That is the filed line. It names the count. It does not name a condition.</p>
        </article>
      </section>

      <section className="grid-2">
        <article className="card stack">
          <h2>What you store</h2>
          <p>A stop time, such as 18:00. One score per weekday. A yes if you were still working after that clock, or a no if you were not. A short note if you want one.</p>
          <p className="muted">{BOUNDARY}</p>
        </article>
        <article className="card stack">
          <h2>What the week file keeps</h2>
          <p>The average to one decimal, the number of yes days, the stop time that was set, and the sentence LATE_DAYS writes. When lateEnabled is off, the job records a skip and leaves the file alone.</p>
          <Link href="/stop-time">Read how the stop time works</Link>
        </article>
      </section>

      {quotes.length ? (
        <section className="stack">
          <h2>From people who keep a stop</h2>
          <div className="grid-3">
            {quotes.map((quote) => (
              <blockquote className="card" key={quote.id}>
                <p>{quote.quote}</p>
                <footer className="muted">
                  {quote.name}, {quote.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Late Desk",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "A local weekday desk that records a workload score and whether work passed a personal stop time. It does not diagnose burnout.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
          }),
        }}
      />
    </div>
  );
}
