import Link from "next/link";
import { ScoreMeter } from "@/components/bits";
import { isoDate } from "@/lib/dates";
import { lateLabel } from "@/lib/late";
import { longDate } from "@/lib/format";

export type DayRow = {
  id: string;
  loggedOn: Date;
  score: number;
  late: boolean;
  note: string;
  user: { name: string; email: string; stopTime: string };
};

export function DayTable({ rows, base }: { rows: DayRow[]; base: string }) {
  if (!rows.length) {
    return <p className="card muted">No workdays match this view.</p>;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Score</th>
            <th>Past stop</th>
            <th>Person</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link href={`${base}/${row.id}`}>{longDate(row.loggedOn)}</Link>
                <div className="muted">{isoDate(row.loggedOn)}</div>
              </td>
              <td>
                <ScoreMeter score={row.score} late={row.late} />
                <div>{row.score}</div>
              </td>
              <td>{row.late ? <span className="chip late">{lateLabel(true)}</span> : <span className="chip">{lateLabel(false)}</span>}</td>
              <td>
                {row.user.name}
                <div className="muted">Stop {row.user.stopTime}</div>
              </td>
              <td>{row.note || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DayFilters({ base, filters }: { base: string; filters: { minScore: number | null; late: string; q: string } }) {
  return (
    <form className="card grid-3" action={base}>
      <label className="field">
        <span>Minimum score</span>
        <input name="minScore" type="number" min={1} max={10} defaultValue={filters.minScore ?? ""} />
      </label>
      <label className="field">
        <span>Past the stop time</span>
        <select name="late" defaultValue={filters.late}>
          <option value="">Either</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </label>
      <label className="field">
        <span>Search</span>
        <input name="q" defaultValue={filters.q} />
      </label>
      <button className="btn" type="submit">
        Filter
      </button>
    </form>
  );
}
