import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { publicBrand } from "@/lib/settings";
import type { Query } from "@/lib/types";
import { sendMessage } from "@/server/contact-actions";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Late Desk install. Messages are stored locally and are not emailed.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const [brand, user] = await Promise.all([publicBrand(), getSessionUser()]);
  return (
    <article className="stack">
      <p className="kicker">Contact</p>
      <h1>Write to the desk.</h1>
      <p className="lede">The form keeps your note for an admin to read. It does not send email and it does not leave this machine.</p>
      <Flash query={query} />
      <p>
        Desk mail as configured: {brand.supportEmail}. Publisher: Imran Ahmed, me@imrandev.bd, github.com/imranbru99.
      </p>
      <ContactForm action={sendMessage} defaults={{ name: user?.name, email: user?.email }} />
    </article>
  );
}
