import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>Pricing copy</h1>
      <p>Shown on the public pricing page. No payment is taken.</p>
      {plans.map((plan) => (
        <form className="card stack" key={plan.id} action={savePlan}>
          <input type="hidden" name="id" value={plan.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={plan.name} />
          </label>
          <label className="field">
            <span>Price</span>
            <input name="price" defaultValue={plan.price} />
          </label>
          <label className="field">
            <span>Period</span>
            <input name="period" defaultValue={plan.period} />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label className="field">
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label className="field">
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            Highlight
          </label>
          <button className="btn" type="submit">
            Save plan
          </button>
        </form>
      ))}
      <form className="card stack" action={savePlan}>
        <h2>New plan</h2>
        <input name="name" required placeholder="Name" />
        <input name="price" required placeholder="£0" />
        <input name="period" placeholder="local install" />
        <textarea name="description" required placeholder="Description" />
        <textarea name="features" placeholder="One feature per line" />
        <button className="btn btn-amber" type="submit">
          Add plan
        </button>
      </form>
      {plans.map((plan) => (
        <form key={`del-${plan.id}`} action={deletePlan}>
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-bad" type="submit">
            Delete {plan.name}
          </button>
        </form>
      ))}
    </div>
  );
}
