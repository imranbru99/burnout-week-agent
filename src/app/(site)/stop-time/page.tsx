import type { Metadata } from "next";
import { DEFAULT_STOP } from "@/lib/late";

export const metadata: Metadata = {
  title: "Stop time",
  description: "A stop time is the clock you chose to leave. Late Desk records whether each workday passed it.",
};

export default function StopTimePage() {
  return (
    <article className="stack prose">
      <p className="kicker">Stop time</p>
      <h1>The clock is yours. The mark is yes or no.</h1>
      <p>
        A stop time is a 24-hour time, written HH:MM. The demonstration account uses {DEFAULT_STOP}. New accounts start there too. You can move it earlier or later from your profile. Staff who edit accounts can set it as well. They still cannot change your role.
      </p>
      <p>
        The workday does not store a calculated clock-out. You answer the question: did you work past the stop time you set? Yes is a late day. No is an on-time day. The week row paints yes in amber.
      </p>
      <p>
        LATE_DAYS counts yes answers in the current week, meaning the Monday-start week you are filing. It does not compare notes or guess from the score. A score of 9 with a no is on time. A score of 5 with a yes is late.
      </p>
      <p>Three yes days file “The stop time you set was passed on 3 days.” Two yes days file “Late days this week: 2.” The first sentence is what the seeded week stores, because that week has three yes marks.</p>
    </article>
  );
}
