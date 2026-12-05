import type { Metadata } from "next";
import { BOUNDARY } from "@/lib/late";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Late Desk does not diagnose burnout or any other condition.",
};

export default function DisclaimerPage() {
  return (
    <article className="stack prose">
      <p className="kicker">Disclaimer</p>
      <h1>A count is not a diagnosis.</h1>
      <p>{BOUNDARY}</p>
      <p>The workload score is a number you picked from 1 to 10. The late mark is a yes or no about a clock you set. Three late days produce a sentence that names three days. That sentence is a filing rule, not a conclusion about your health, your job, or your stamina.</p>
      <p>Late Desk is not a medical device, not a clinician, and not an employer record unless you decide, outside this app, to treat an export that way. If you are worried about your health or your safety, talk to a person who can help. The desk will not tell you that you must.</p>
      <p>The worked example on the public site uses the same numbers as the seed so you can see the rule before you sign in. Those numbers belong to the demonstration account Leah Okonkwo. They are not a portrait of a reader.</p>
    </article>
  );
}
