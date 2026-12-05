import type { Metadata } from "next";
import { BOUNDARY } from "@/lib/late";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using a local Late Desk install.",
};

export default function TermsPage() {
  return (
    <article className="stack prose">
      <p className="kicker">Terms</p>
      <h1>Use the desk as a log.</h1>
      <p>Late Desk is provided as a local application. You are responsible for the machine, the backups of prisma/dev.db, and the people you invite onto ADMIN, STAFF, or USER roles.</p>
      <p>You agree to enter scores and late marks that you are willing to store. The week file repeats those numbers. It does not create a duty of care and it does not replace a conversation with a person you trust.</p>
      <p>{BOUNDARY} Do not treat the filed sentence as a medical, employment, or legal finding.</p>
      <p>Pricing pages describe install options. They are not an offer that this software can accept. There is no checkout.</p>
      <p>If you run the admin job button or npm run jobs, you are asking this install to file or skip weeks according to lateEnabled. Keep at least one active admin so the desk can still be governed.</p>
    </article>
  );
}
