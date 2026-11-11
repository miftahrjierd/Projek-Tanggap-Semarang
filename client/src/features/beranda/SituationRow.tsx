import { Link } from "react-router-dom";
import Icon from "@/components/icons/Icon";
import StatusBadge from "@/components/ui/StatusBadge";
import { hazardOf } from "@/lib/constants";
import { formatAgo, formatWhen } from "@/lib/format";
import type { DisasterEvent } from "@/lib/types";
import SampleTag from "./SampleTag";
import SituationFigure from "./SituationFigure";

export default function SituationRow({ e }: { e: DisasterEvent }) {
  const when = e.time ? new Date(e.time) : null;
  return (
    <li className="border-b border-line last:border-b-0">
      <Link
        to={`/pantau?id=${encodeURIComponent(e.id)}`}
        className="grid grid-cols-[32px_minmax(0,1fr)] items-start gap-x-3 px-4 py-3 hover:bg-bg focus-visible:-outline-offset-3 sm:grid-cols-[32px_104px_minmax(0,1fr)_auto] sm:px-5"
      >
        <span className="grid h-7 w-8 place-items-center text-ink-2">
          <Icon name={hazardOf(e.hazard).icon} size={22} />
        </span>
        <span className="hidden flex-col sm:flex">
          <SituationFigure e={e} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="flex items-start justify-between gap-2 sm:hidden">
            <span className="flex flex-wrap items-baseline gap-x-2">
              <SituationFigure e={e} />
            </span>
            <StatusBadge status={e.status} />
          </span>
          <span className="sm:font-bold">{e.region ? `${e.place}, ${e.region}` : e.place}</span>
          <span className="flex flex-wrap items-center gap-x-1.5 text-ink-2">
            {when ? (
              <time dateTime={e.time} className="tabular-nums">
                {formatWhen(when)}
              </time>
            ) : null}
            <span aria-hidden>·</span>
            <span>{formatAgo(e.minutesAgo)}</span>
            <span aria-hidden>·</span>
            <span>{e.source}</span>
            {e.sample && <SampleTag />}
            {e.isNew && (
              <span className="inline-flex items-center gap-1 text-primary">
                <span className="size-2 rounded-full bg-primary" aria-hidden />
                Baru
              </span>
            )}
          </span>
        </span>
        <span className="hidden pt-0.5 sm:block">
          <StatusBadge status={e.status} />
        </span>
      </Link>
    </li>
  );
}
