import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { shortDate } from "@/lib/format";
import type { Query } from "@/lib/types";
import { requirePermission } from "@/server/session";

export default async function ContactsPage({ searchParams }: { searchParams: Promise<Query> }) {
  await requirePermission("messages.read");
  const query = await searchParams;
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <Flash query={query} />
      <h1>Messages</h1>
      <p>Stored from the contact form. Nothing here was emailed.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>From</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>{shortDate(message.createdAt)}</td>
                <td>{message.name}</td>
                <td>
                  <Link href={`/admin/contacts/${message.id}`}>{message.subject}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
