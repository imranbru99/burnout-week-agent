import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function MediaPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>Media register</h1>
      <p>Paths only. This desk does not upload files.</p>
      <form className="card grid-2" action={saveMedia}>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Path</span>
          <input name="path" required placeholder="/brand/stop-mark.svg" />
        </label>
        <label className="field">
          <span>MIME</span>
          <input name="mime" required defaultValue="image/svg+xml" />
        </label>
        <label className="field">
          <span>Note</span>
          <input name="note" />
        </label>
        <button className="btn" type="submit">
          Register path
        </button>
      </form>
      {assets.map((asset) => (
        <article className="card row" key={asset.id}>
          <div>
            <strong>{asset.name}</strong>
            <div className="muted">
              {asset.path} · {asset.mime}
            </div>
            <p>{asset.note}</p>
          </div>
          <form action={deleteMedia}>
            <input type="hidden" name="id" value={asset.id} />
            <button className="btn btn-bad" type="submit">
              Remove
            </button>
          </form>
        </article>
      ))}
    </div>
  );
}
