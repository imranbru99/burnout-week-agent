import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { shortDate } from "@/lib/format";
import type { Query } from "@/lib/types";
import { deleteNote, saveNote } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function NotesPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("notes.write");
  const query = await searchParams;
  const notes = await prisma.deskNote.findMany({ include: { author: true }, orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>Desk notes</h1>
      <form className="card stack" action={saveNote}>
        <label className="field">
          <span>Title</span>
          <input name="title" required />
        </label>
        <label className="field">
          <span>Note</span>
          <textarea name="body" required />
        </label>
        <button className="btn btn-amber" type="submit">
          Save note
        </button>
      </form>
      {notes.map((note) => (
        <article className="card stack" key={note.id}>
          <h2>{note.title}</h2>
          <p>{note.body}</p>
          <p className="muted">
            {note.author?.name || "Former account"} · {shortDate(note.createdAt)}
          </p>
          <form action={deleteNote}>
            <input type="hidden" name="id" value={note.id} />
            <button className="btn btn-bad" type="submit">
              Remove
            </button>
          </form>
        </article>
      ))}
    </div>
  );
}
