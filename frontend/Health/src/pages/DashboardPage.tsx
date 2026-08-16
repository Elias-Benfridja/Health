import { useEffect, useState } from "react";
import { AppShell } from "../components/layout/AppShell";
import { TopAppBar } from "../components/layout/TopAppBar";
import { RiskStatusCard } from "../components/dashboard/RiskStatusCard";
import { QuickLogActions } from "../components/dashboard/QuickLogActions";
import { ActivityTimeline } from "../components/dashboard/ActivityTimeline";
import { SettingsIcon } from "../components/ui/Icons";
import { getRisk, listContextLogs, listSeizureLogs } from "../lib/api";
import type { ContextLog, RiskResult, SeizureLog } from "../types";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [risk, setRisk] = useState<RiskResult | null>(null);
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
        const [riskResult, seizures, contexts] = await Promise.all([
          getRisk(),
          listSeizureLogs(),
          listContextLogs(),
        ]);
        if (cancelled) return;
        setRisk(riskResult);
        setSeizureLogs(seizures);
        setContextLogs(contexts);
      } catch {
        if (!cancelled) setError("Couldn't load your dashboard. Pull to retry.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppShell>
      <TopAppBar
        title="SeizureLogs"
        leading="avatar"
        trailing={
          <button
            aria-label="Settings"
            onClick={() => navigate("/profile")}
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-95"
          >
            <SettingsIcon width={20} height={20} />
          </button>
        }
      />

      <main className="px-5 py-6 pb-32 max-w-300 mx-auto w-full flex flex-col gap-6">
        {isLoading && (
          <p className="text-on-surface-variant text-sm">Loading…</p>
        )}
        {error && <p className="text-error text-sm">{error}</p>}

        {!isLoading && !error && risk && <RiskStatusCard risk={risk} />}

        <QuickLogActions />

        {!isLoading && !error && (
          <ActivityTimeline
            seizureLogs={seizureLogs}
            contextLogs={contextLogs}
          />
        )}
      </main>
    </AppShell>
  );
}
