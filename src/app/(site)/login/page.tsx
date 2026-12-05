import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";
import type { Query } from "@/lib/types";
import { login } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to Late Desk with your desk email and password.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const nextPath = one(query.next) || "/dashboard";
  return (
    <article className="stack" style={{ maxWidth: 460 }}>
      <p className="kicker">Sign in</p>
      <h1>Back to the week row.</h1>
      <p>Use the account on this install. The session is an httpOnly HS256 cookie. It is not readable by page scripts.</p>
      <LoginForm action={login} nextPath={nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/dashboard"} />
      <p>
        Need a desk? <Link href="/register">Register as a member</Link>.
      </p>
    </article>
  );
}
