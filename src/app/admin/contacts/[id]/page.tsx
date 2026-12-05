import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { longDate } from "@/lib/format";
import { deleteMessage } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function ContactPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <article className="stack">
      <p className="kicker">{longDate(message.createdAt)}</p>
      <h1>{message.subject}</h1>
      <p>
        {message.name} · {message.email}
      </p>
      <p className="card">{message.message}</p>
      <form action={deleteMessage}>
        <input type="hidden" name="id" value={message.id} />
        <button className="btn btn-bad" type="submit">
          Remove message
        </button>
      </form>
    </article>
  );
}
