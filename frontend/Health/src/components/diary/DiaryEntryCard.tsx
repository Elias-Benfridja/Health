import { useNavigate } from "react-router-dom";
import type { ContextLog, SeizureLog } from "../../types";
import { SEIZURE_TYPE_LABELS } from "../../types";
import { BoltIcon, MoonIcon } from "../ui/Icons";

interface SeizureEntryProps {
  kind: "seizure";
  log: SeizureLog;
}
interface ContextEntryProps {
  kind: "context";
  log: ContextLog;
}


export function DiaryEntryCard(props: SeizureEntryProps | ContextEntryProps) {
  const navigate = useNavigate();

  if (props.kind === "seizure") {
    const { log } = props;
    const time = new Date(log.timestamp);
    return (
      <button
        onClick={() => navigate(`/log/seizure/${log.id}`)}
        className="relative bg-card rounded-xl overflow-hidden border border-card-border w-full text-left active:scale-[0.98] transition-transform"
      >
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
        <div className="p-5 pl-7">
          <div className="flex items-center gap-2 mb-1">
            <BoltIcon className="text-primary" width={18} height={18} />
            <span className="font-semibold text-on-surface">
              {SEIZURE_TYPE_LABELS[log.seizure_type]} Seizure
            </span>
          </div>
          <span className="text-on-surface-variant text-sm">
            {time.toLocaleString(undefined, {
              hour: "numeric",
              minute: "2-digit",
            })}
            {log.duration ? ` · ${log.duration}s` : ""}
          </span>
          {log.notes && (
            <p className="text-on-surface-variant text-sm mt-2">
              {log.notes}
            </p>
          )}
        </div>
      </button>
    );
  }

  const { log } = props;
  const date = new Date(`${log.date}T00:00:00`);
  return (
    <button
      onClick={() => navigate(`/log/context/${log.id}`)}
      className="bg-card rounded-xl p-5 border border-card-border w-full text-left active:scale-[0.98] transition-transform"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <MoonIcon className="text-on-surface-variant" width={18} height={18} />
          <span className="font-semibold text-on-surface">Daily Context</span>
        </div>
        <span className="text-on-surface-variant text-sm">
          {date.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-surface-container rounded-lg p-3 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-on-surface">
            {log.sleep_hours ?? "—"}h
          </span>
          <span className="text-xs text-on-surface-variant mt-1">Sleep</span>
        </div>
        <div className="bg-surface-container rounded-lg p-3 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-on-surface">
            {log.stress_level}/5
          </span>
          <span className="text-xs text-on-surface-variant mt-1">Stress</span>
        </div>
        <div className="bg-surface-container rounded-lg p-3 flex flex-col items-center justify-center">
          <span
            className={`text-xl font-bold ${
              log.missed_medication ? "text-error" : "text-primary"
            }`}
          >
            {log.missed_medication ? "Missed" : "Taken"}
          </span>
          <span className="text-xs text-on-surface-variant mt-1">Meds</span>
        </div>
      </div>
    </button>
  );
}
