import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boundaries",
  description: "What Late Desk will not do: no diagnosis, email, checkout, upload, or live model.",
};

export default function BoundariesPage() {
  return (
    <article className="stack prose">
      <p className="kicker">Boundaries</p>
      <h1>What this desk leaves out.</h1>
      <p>It does not diagnose burnout. The only time that word belongs here is to say the product will not make that call.</p>
      <p>It does not send email, take payment, accept uploads, call a live model, or use Redis. Media entries are paths already on this site, such as an SVG in the public folder. Jobs are rows in SQLite, processed by npm run jobs or the admin button.</p>
      <p>It does not score weekends, invent a zero for a blank day, or turn a high workload score into a late mark. Late is the yes or no you saved.</p>
      <p>Staff cannot edit roles and cannot delete users. Those refusals happen in the server actions even if someone crafts a form post. A member cannot open the admin desk.</p>
      <p>When lateEnabled is off, the queue will not quietly rewrite history. It records the skip and stops.</p>
    </article>
  );
}
