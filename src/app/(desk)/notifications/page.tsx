import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { longDate } from "@/lib/format";
import type { Query } from "@/lib/types";
import { markAllNotifications, markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function NotificationsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const user = await requireUser();
  const query = await searchParams;
  const notes = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 50 });
  return (
    <div className="stack">
      <Flash query={query} />
      <div className="row">
        <div>
          <p className="kicker">Notices</p>
          <h1>In-app notices</h1>
        </div>
        <form action={markAllNotifications}>
          <button className="btn" type="submit">
            Mark all read
          </button>
        </form>
      </div>
      {notes.length ? (
        notes.map((note) => (
          <article className="card stack" key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            <p className="muted">
              {longDate(note.createdAt)} · {note.read ? "Read" : "Unread"}
            </p>
            {note.read ? null : (
              <form action={markNotification}>
                <input type="hidden" name="id" value={note.id} />
                <button className="btn" type="submit">
                  Mark read
                </button>
              </form>
            )}
          </article>
        ))
      ) : (
        <p className="card">No notices yet. A filed week creates one when you have notices turned on.</p>
      )}
    </div>
  );
}
