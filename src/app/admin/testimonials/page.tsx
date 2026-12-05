import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>Quotes</h1>
      {quotes.map((quote) => (
        <form className="card stack" action={saveTestimonial} key={quote.id}>
          <input type="hidden" name="id" value={quote.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={quote.name} />
          </label>
          <label className="field">
            <span>Role</span>
            <input name="role" defaultValue={quote.role} />
          </label>
          <label className="field">
            <span>Quote</span>
            <textarea name="quote" defaultValue={quote.quote} />
          </label>
          <label className="field">
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={quote.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={quote.published} />
            Published
          </label>
          <button className="btn" type="submit">
            Save quote
          </button>
        </form>
      ))}
      <form className="card stack" action={saveTestimonial}>
        <h2>New quote</h2>
        <input name="name" required placeholder="Name" />
        <input name="role" required placeholder="Role" />
        <textarea name="quote" required placeholder="Quote" />
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        <button className="btn btn-amber" type="submit">
          Add quote
        </button>
      </form>
      {quotes.map((quote) => (
        <form key={`del-${quote.id}`} action={deleteTestimonial}>
          <input type="hidden" name="id" value={quote.id} />
          <button className="btn btn-bad" type="submit">
            Delete {quote.name}
          </button>
        </form>
      ))}
    </div>
  );
}
