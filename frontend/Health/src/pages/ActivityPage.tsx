import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { TopAppBar } from "../components/layout/TopAppBar";
import { FilterBar, type DiaryFilter } from "../components/diary/FilterBar";
import { DiaryEntryCard } from "../components/diary/DiaryEntryCard";
import { PlusIcon } from "../components/ui/Icons";
import { listContextLogs, listSeizureLogs } from "../lib/api";
import type { ContextLog, SeizureLog } from "../types";

type Entry =
  | { kind: "seizure"; date: Date; log: SeizureLog }
  | { kind: "context"; date: Date; log: ContextLog };

function groupLabel(date: Date): string {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const sameDay = (a: Date, b: Date) =>
    a.toDateString() === b.toDateString();

  if (sameDay(date, today)) return "Today";
  if (sameDay(date, yesterday)) return "Yesterday";
  return date.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
  });
}

export default function ActivityPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<DiaryFilter>("all");
  const [seizureLogs, setSeizureLogs] = useState<SeizureLog[]>([]);
  const [contextLogs, setContextLogs] = useState<ContextLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const [seizures, contexts] = await Promise.all([
          listSeizureLogs(),
          listContextLogs(),
        ]);
        if (cancelled) return;
        setSeizureLogs(seizures);
        setContextLogs(contexts);
      } catch {
        if (!cancelled) setError("Couldn't load your activity.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const groups = useMemo(() => {
    const entries: Entry[] = [
      ...(filter !== "context"
        ? seizureLogs.map((log) => ({
            kind: "seizure" as const,
            date: new Date(log.timestamp),
            log,
          }))
        : []),
      ...(filter !== "seizures"
        ? contextLogs.map((log) => ({
            kind: "context" as const,
            date: new Date(`${log.date}T00:00:00`),
            log,
          }))
        : []),
    ].sort((a, b) => b.date.getTime() - a.date.getTime());

    const byLabel = new Map<string, Entry[]>();
    for (const entry of entries) {
      const label = groupLabel(entry.date);
      if (!byLabel.has(label)) byLabel.set(label, []);
      byLabel.get(label)!.push(entry);
    }
    return Array.from(byLabel.entries());
  }, [seizureLogs, contextLogs, filter]);

  return (
    <AppShell>
      <TopAppBar title="Activity Diary" leading="avatar" />

      <main className="max-w-3xl mx-auto md:px-5 pb-32">
        <section className="px-5 py-4 sticky top-12 bg-surface/95 backdrop-blur-sm z-30">
          <FilterBar value={filter} onChange={setFilter} />
        </section>

        <div className="px-5 py-2 space-y-8">
          {isLoading && (
            <p className="text-on-surface-variant text-sm">Loading…</p>
          )}
          {error && <p className="text-error text-sm">{error}</p>}
          {!isLoading && !error && groups.length === 0 && (
            <p className="text-on-surface-variant text-sm">
              Nothing logged yet. Tap the + button to add your first entry.
            </p>
          )}

          {groups.map(([label, entries]) => (
            <div className="space-y-4" key={label}>
              <h2 className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">
                {label}
              </h2>
              {entries.map((entry) =>
                entry.kind === "seizure" ? (
                  <DiaryEntryCard
                    key={`seizure-${entry.log.id}`}
                    kind="seizure"
                    log={entry.log}
                  />
                ) : (
                  <DiaryEntryCard
                    key={`context-${entry.log.id}`}
                    kind="context"
                    log={entry.log}
                  />
                )
              )}
            </div>
          ))}
        </div>
      </main>

      <button
        onClick={() => navigate("/log/seizure")}
        aria-label="Log a new entry"
        className="fixed md:hidden bottom-22 right-5 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-transform z-40"
      >
        <PlusIcon width={26} height={26} />
      </button>
    </AppShell>
  );
}
