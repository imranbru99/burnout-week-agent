import type { Metadata } from "next";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Local install prices for Late Desk. The app does not take payment.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="stack">
      <p className="kicker">Pricing</p>
      <h1>Prices for a machine you already have.</h1>
      <p className="lede">These figures describe a local install. Late Desk does not run a checkout, store a card, or start a subscription.</p>
      <div className="grid-3">
        {plans.map((plan) => (
          <section className="card stack" key={plan.id} style={plan.highlighted ? { outline: "3px solid var(--amber)" } : undefined}>
            <h2>{plan.name}</h2>
            <p>
              <strong>{plan.price}</strong> <span className="muted">{plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
