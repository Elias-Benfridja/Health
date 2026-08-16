import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TopAppBar } from "../components/layout/TopAppBar";
import { SleepSlider } from "../components/ui/SleepSlider";
import { StressSelector } from "../components/ui/StressSelector";
import { ToggleRow } from "../components/ui/ToggleRow";
import { Button } from "../components/ui/Button";
import { MoonIcon, BrainIcon, PillIcon, SaveIcon } from "../components/ui/Icons";
import {
  deleteContextLog,
  getContextLog,
  updateContextLog,
} from "../lib/api";

export default function EditContextPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const logId = Number(id);

  const [date, setDate] = useState("");
  const [sleepHours, setSleepHours] = useState(7.5);
  const [stressLevel, setStressLevel] = useState(3);
  const [missedMedication, setMissedMedication] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const log = await getContextLog(logId);
        if (cancelled) return;
        setDate(log.date);
        setSleepHours(log.sleep_hours ?? 0);
        setStressLevel(log.stress_level);
        setMissedMedication(log.missed_medication);
      } catch {
        if (!cancelled) setError("Couldn't load this entry.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [logId]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await updateContextLog(logId, {
        sleep_hours: sleepHours,
        stress_level: stressLevel,
        missed_medication: missedMedication,
      });
      navigate("/activity");
    } catch {
      setError("Couldn't save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this daily log? This can't be undone.")) {
      return;
    }
    setDeleting(true);
    setError(null);
    try {
      await deleteContextLog(logId);
      navigate("/activity");
    } catch {
      setError("Couldn't delete this entry. Please try again.");
      setDeleting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <TopAppBar title="Edit Daily Context" leading="back" />
        <p className="text-on-surface-variant text-sm px-5 py-6">Loading…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background pb-24 md:pb-0">
      <TopAppBar title="Edit Daily Context" leading="back" />

      <main className="flex-1 px-5 py-4 flex flex-col gap-6 max-w-2xl mx-auto w-full">
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <p className="text-on-surface-variant text-sm">
            {new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>

          <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <MoonIcon className="text-primary" width={22} height={22} />
              <h2 className="text-xl font-semibold text-on-surface">Sleep</h2>
            </div>
            <SleepSlider value={sleepHours} onChange={setSleepHours} />
          </section>

          <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <BrainIcon className="text-primary" width={22} height={22} />
              <h2 className="text-xl font-semibold text-on-surface">
                Stress Level
              </h2>
            </div>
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
            />
          </section>

          {error && <p className="text-error text-sm">{error}</p>}

          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              icon={<SaveIcon width={18} height={18} />}
              disabled={saving || deleting}
            >
              {saving ? "Saving…" : "Save Changes"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="border-error text-error hover:bg-error/10"
              onClick={handleDelete}
              disabled={saving || deleting}
            >
              {deleting ? "Deleting…" : "Delete Entry"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
