import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/forms";
import { register } from "@/server/auth-actions";

export const metadata: Metadata = {
  title: "Register",
  description: "Open a Late Desk member account. The stop time starts at 18:00.",
};

export default function RegisterPage() {
  return (
    <article className="stack" style={{ maxWidth: 460 }}>
      <p className="kicker">Register</p>
      <h1>Open a member desk.</h1>
      <p>You can log your own weekdays and read your own week file. Role changes and account deletion stay with an admin.</p>
      <RegisterForm action={register} />
      <p>
        Already registered? <Link href="/login">Sign in</Link>.
      </p>
    </article>
  );
}
