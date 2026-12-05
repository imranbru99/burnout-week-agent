import Link from "next/link";

export type WeekCell = {
  key: string;
  label: string;
  dateLabel: string;
  score: number | null;
  late: boolean | null;
  href?: string;
};

export function WeekRow({ cells, caption }: { cells: WeekCell[]; caption: string }) {
  return (
    <figure className="week-card">
      <figcaption>
        <span>{caption}</span>
        <span>Amber marks a day past the stop time</span>
      </figcaption>
      <ol className="week-row">
        {cells.map((cell) => {
          const className = cell.score == null ? "is-empty" : cell.late ? "is-late" : "is-clear";
          const inner = (
            <>
              <span className="day-name">{cell.label}</span>
              <span className="muted">{cell.dateLabel}</span>
              <span className="score">{cell.score ?? "–"}</span>
              <span className="mark">{cell.score == null ? "Open" : cell.late ? "Late · yes" : "Late · no"}</span>
            </>
          );
          return (
            <li key={cell.key} className={className}>
              {cell.href ? <Link href={cell.href}>{inner}</Link> : inner}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
