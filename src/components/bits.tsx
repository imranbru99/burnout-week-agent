import { explainQueryError, one } from "@/lib/format";
import type { Query } from "@/lib/types";

export function Flash({ query }: { query: Query }) {
  const error = explainQueryError(one(query.error));
  const saved = one(query.saved) === "1";
  const processed = one(query.processed);
  if (!error && !saved) return null;
  return (
    <p className={error ? "banner bad" : "banner ok"} role={error ? "alert" : "status"}>
      {error ||
        (processed
          ? `Queue finished. Processed ${processed}, completed ${one(query.completed) || "0"}, failed ${one(query.failed) || "0"}.`
          : "Saved.")}
    </p>
  );
}

export function Article({ content }: { content: string }) {
  return (
    <div className="prose">
      {content.split(/\n\n+/).map((block) => (
        <p key={block.slice(0, 48)}>{block}</p>
      ))}
    </div>
  );
}

export function ScoreMeter({ score, late }: { score: number; late?: boolean }) {
  return (
    <span className={late ? "meter late" : "meter"} aria-label={`Workload ${score} of 10`}>
      {Array.from({ length: 10 }, (_, index) => (
        <i key={index} className={index < score ? "on" : ""} />
      ))}
    </span>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="card muted">{children}</p>;
}
