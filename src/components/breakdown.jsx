/* eslint-disable react/prop-types */
import {countBy} from "@/lib/links";

export default function Breakdown({title, rows, field, limit = 6}) {
  const counts = countBy(rows, field);
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="flex flex-col gap-3">
        {counts.slice(0, limit).map(([name, count]) => (
          <li key={name}>
            <div className="flex justify-between text-sm mb-1">
              <span className="capitalize">{name}</span>
              <span className="tabular-nums text-muted-foreground">
                {count} · {Math.round((count / rows.length) * 100)}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div className="h-2 rounded-full bg-blue-500" style={{width: `${(count / counts[0][1]) * 100}%`}} />
            </div>
          </li>
        ))}
      </ul>
      {counts.length > limit && <p className="text-sm text-muted-foreground">and {counts.length - limit} more</p>}
    </section>
  );
}
