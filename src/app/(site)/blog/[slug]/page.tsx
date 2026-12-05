import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Article } from "@/components/bits";
import { prisma } from "@/lib/db";
import { longDate } from "@/lib/format";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <article className="stack">
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <p className="muted">
        {post.authorName} · {longDate(post.publishedAt)}
      </p>
      <Article content={post.content} />
      <p>
        <Link href="/blog">All notes</Link>
      </p>
    </article>
  );
}
