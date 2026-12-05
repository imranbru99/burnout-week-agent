import { prisma } from "@/lib/db";
import { longDate } from "@/lib/format";
import { requirePermission } from "@/server/session";

export default async function AdminNotificationsPage() {
  await requirePermission("notifications.read");
  const notes = await prisma.notification.findMany({
    include: { user: { select: { email: true } } },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return (
    <div className="stack">
      <h1>All notices</h1>
      {notes.map((note) => (
        <article className="card" key={note.id}>
          <h2>{note.title}</h2>
          <p>{note.body}</p>
          <p className="muted">
            {note.user.email} · {longDate(note.createdAt)} · {note.read ? "Read" : "Unread"}
          </p>
        </article>
      ))}
    </div>
  );
}
