import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { TopAppBar } from "../components/layout/TopAppBar";
import { SleepSlider } from "../components/ui/SleepSlider";
import { StressSelector } from "../components/ui/StressSelector";
import { ToggleRow } from "../components/ui/ToggleRow";
import { Button } from "../components/ui/Button";
import { MoonIcon, BrainIcon, PillIcon, SaveIcon } from "../components/ui/Icons";
import { createContextLog, listContextLogs } from "../lib/api";
import { localToday } from "../lib/date";

function today() {
  return localToday();
}

export default function LogContextPage() {
  const navigate = useNavigate();
  const [sleepHours, setSleepHours] = useState(7.5);
  const [stressLevel, setStressLevel] = useState(3);
  const [missedMedication, setMissedMedication] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkingExisting, setCheckingExisting] = useState(true);


  useEffect(() => {
    let cancelled = false;
    async function checkExisting() {
      try {
        const logs = await listContextLogs();
        const existing = logs.find((log) => log.date === today());
        if (!cancelled && existing) {
          navigate(`/log/context/${existing.id}`, { replace: true });
          return;
        }
      } catch {

      } finally {
        if (!cancelled) setCheckingExisting(false);
      }
    }
    checkExisting();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await createContextLog({
        date: today(),
        sleep_hours: sleepHours,
        stress_level: stressLevel,
        missed_medication: missedMedication,
      });
      navigate("/");
    } catch {
      setError(
        "Couldn't save today's log — you may already have an entry for today."
      );
    } finally {
      setSaving(false);
    }
  }

  if (checkingExisting) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <TopAppBar title="Log Daily Context" leading="back" />
        <p className="text-on-surface-variant text-sm px-5 py-6">Loading…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background pb-24 md:pb-0">
      <TopAppBar title="Log Daily Context" leading="back" />

      <main className="flex-1 px-5 py-4 flex flex-col gap-6 max-w-2xl mx-auto w-full">
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <MoonIcon className="text-primary" width={22} height={22} />
              <h2 className="text-xl font-semibold text-on-surface">Sleep</h2>
            </div>
            <p className="text-on-surface-variant text-sm">
              Hours of sleep last night
            </p>
            <SleepSlider value={sleepHours} onChange={setSleepHours} />
          </section>

          <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <BrainIcon className="text-primary" width={22} height={22} />
              <h2 className="text-xl font-semibold text-on-surface">
                Stress Level
              </h2>
            </div>
            <p className="text-on-surface-variant text-sm">
              How stressed are you feeling today?
            </p>
            <StressSelector value={stressLevel} onChange={setStressLevel} />
          </section>

          <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <PillIcon className="text-primary" width={22} height={22} />
              <h2 className="text-xl font-semibold text-on-surface">
                Medication
              </h2>
            </div>
            <ToggleRow
              label="Missed any doses?"
              value={missedMedication}
              onChange={setMissedMedication}
              warning="Noted — this is factored into your risk status."
            />
          </section>

          {error && <p className="text-error text-sm">{error}</p>}

          <Button
            type="submit"
            icon={<SaveIcon width={18} height={18} />}
            disabled={saving}
          >
            {saving ? "Saving…" : "Save Daily Log"}
          </Button>
        </form>
      </main>
    </div>
  );
}