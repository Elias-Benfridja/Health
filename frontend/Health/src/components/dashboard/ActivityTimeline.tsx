import { Link } from "react-router-dom";
import type { ContextLog, SeizureLog } from "../../types";
import { SEIZURE_TYPE_LABELS } from "../../types";
import { ChevronRightIcon } from "../ui/Icons";

interface ActivityTimelineProps {
  seizureLogs: SeizureLog[];
  contextLogs: ContextLog[];
  limit?: number;
}

type Entry =
  | { kind: "seizure"; date: Date; log: SeizureLog }
  | { kind: "context"; date: Date; log: ContextLog };

export function ActivityTimeline({
  seizureLogs,
  contextLogs,
  limit = 3,
}: ActivityTimelineProps) {
  const entries: Entry[] = [
    ...seizureLogs.map((log) => ({
      kind: "seizure" as const,
      date: new Date(log.timestamp),
      log,
    })),
    ...contextLogs.map((log) => ({
      kind: "context" as const,
      date: new Date(`${log.date}T00:00:00`),
      log,
    })),
  ]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, limit);

  return (
    <section className="bg-card rounded-xl p-6 border border-card-border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-on-surface">
          Recent Activity
        </h2>
        <Link
          to="/activity"
          className="text-primary text-sm font-medium flex items-center gap-1"
        >
          View All <ChevronRightIcon width={16} height={16} />
        </Link>
      </div>

      {entries.length === 0 ? (
        <p className="text-on-surface-variant text-sm">
          Nothing logged yet — your entries will show up here.
        </p>
      ) : (
        <div className="relative pl-6 border-l-2 border-card-border space-y-6">
          {entries.map((entry) => (
            <div className="relative" key={`${entry.kind}-${entry.log.id}`}>
              <div className="absolute -left-7.75 w-4 h-4 bg-primary-dim border-2 border-card rounded-full" />
              <div className="bg-surface-container-high rounded-lg p-4 border border-input-border">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-bold text-on-surface">
                    {entry.kind === "seizure"
                      ? "Seizure Logged"
                      : "Context Logged"}
                  </span>
                  <span className="text-on-surface-variant text-xs">
                    {entry.date.toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">
                  {entry.kind === "seizure"
                    ? `${SEIZURE_TYPE_LABELS[entry.log.seizure_type]}${
                        entry.log.duration
                          ? `, lasting approx. ${entry.log.duration}s`
                          : ""
                      }`
                    : `Sleep ${entry.log.sleep_hours ?? "—"}h · Stress ${
                        entry.log.stress_level
                      }/5${
                        entry.log.missed_medication ? " · Missed dose" : ""
                      }`}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
