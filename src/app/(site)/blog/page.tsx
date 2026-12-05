import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { longDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on stop times, the late-day sentence, and the lateEnabled flag.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <article className="stack">
      <p className="kicker">Journal</p>
      <h1>How the numbers are filed.</h1>
      <p className="lede">Short essays from the Amber Quay desk. They explain the arithmetic. They do not offer a diagnosis.</p>
      <div className="stack">
        {posts.map((post) => (
          <article className="card" key={post.id}>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
            <p className="muted">
              {post.authorName} · {longDate(post.publishedAt)}
            </p>
          </article>
        ))}
      </div>
    </article>
  );
}
