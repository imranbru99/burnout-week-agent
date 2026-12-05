import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { requirePermission } from "@/server/session";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="stack">
      <Flash query={query} />
      <div className="row">
        <h1>Journal</h1>
        <Link className="btn btn-amber" href="/admin/blog/new">
          New post
        </Link>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Published</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
                </td>
                <td>{post.slug}</td>
                <td>{post.published ? "Yes" : "Draft"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
