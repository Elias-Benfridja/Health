import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { TopAppBar } from "../components/layout/TopAppBar";
import { ChipGroup } from "../components/ui/Chip";
import { Button } from "../components/ui/Button";
import { CalendarIcon, ClockIcon, CheckCircleIcon, SaveIcon } from "../components/ui/Icons";
import { createSeizureLog } from "../lib/api";
import type { SeizureType } from "../types";

const SEIZURE_TYPE_OPTIONS: { value: SeizureType; label: string }[] = [
  { value: "F", label: "Focal" },
  { value: "G", label: "Generalized tonic-clonic" },
  { value: "A", label: "Absence" },
  { value: "M", label: "Myoclonic" },
  { value: "U", label: "Unknown" },
];

function nowDateAndTime() {
  const now = new Date();
  const date = now.toISOString().split("T")[0];
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return { date, time: `${hours}:${minutes}` };
}

export default function LogSeizurePage() {
  const navigate = useNavigate();
  const { date: initialDate, time: initialTime } = nowDateAndTime();

  const [date, setDate] = useState(initialDate);
  const [time, setTime] = useState(initialTime);
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [seizureType, setSeizureType] = useState<SeizureType>("U");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const totalSeconds =
      minutes || seconds
        ? (Number(minutes) || 0) * 60 + (Number(seconds) || 0)
        : null;

    try {
      await createSeizureLog({
        timestamp: `${date}T${time}:00`,
        duration: totalSeconds,
        seizure_type: seizureType,
        notes,
      });
      setSaved(true);
    } catch {
      setError("Couldn't save this entry. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (saved) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <TopAppBar title="Log a Seizure" leading="close" />
        <div className="grow flex flex-col items-center justify-center text-center py-12 px-6">
          <div className="w-20 h-20 bg-primary-container/20 rounded-full flex items-center justify-center mb-8 text-primary">
            <CheckCircleIcon width={48} height={48} />
          </div>
          <h2 className="text-3xl font-semibold text-on-surface mb-4">
            Entry saved.
          </h2>
          <p className="text-on-surface-variant max-w-xs mb-12">
            Take a breath. Your data has been recorded securely, and your
            risk status on the dashboard has been updated.
          </p>
          <Button
            variant="primary"
            className="max-w-xs"
            onClick={() => navigate("/")}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopAppBar title="Log a Seizure" leading="close" />

      <main className="grow px-5 pb-24 md:max-w-3xl md:mx-auto md:w-full">
        <form className="space-y-6 pt-4" onSubmit={handleSubmit}>
          <section className="bg-card rounded-xl p-6 border border-card-border">
            <h2 className="text-xl font-semibold text-on-surface mb-4">
              When did it happen?
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="date"
                  className="block text-sm font-medium text-on-surface-variant mb-2"
                >
                  Date
                </label>
                <div className="relative flex items-center">
                  <CalendarIcon className="absolute left-3 text-on-surface-variant pointer-events-none" width={18} height={18} />
                  <input
                    id="date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-touch bg-surface border border-input-border rounded-lg pl-10 pr-3 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-colors"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="time"
                  className="block text-sm font-medium text-on-surface-variant mb-2"
                >
                  Time
                </label>
                <div className="relative flex items-center">
                  <ClockIcon className="absolute left-3 text-on-surface-variant pointer-events-none" width={18} height={18} />
                  <input
                    id="time"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-touch bg-surface border border-input-border rounded-lg pl-10 pr-3 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-card rounded-xl p-6 border border-card-border">
            <h2 className="text-xl font-semibold text-on-surface mb-4">
              Duration{" "}
              <span className="text-on-surface-variant text-base font-normal">
                (optional)
              </span>
            </h2>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min={0}
                placeholder="0"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="grow h-touch bg-surface border border-input-border rounded-lg px-4 text-center text-2xl font-bold text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none"
              />
              <span className="text-sm text-on-surface-variant">min</span>
              <input
                type="number"
                min={0}
                max={59}
                placeholder="00"
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
                className="grow h-touch bg-surface border border-input-border rounded-lg px-4 text-center text-2xl font-bold text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none"
              />
              <span className="text-sm text-on-surface-variant">sec</span>
            </div>
          </section>

          <section className="bg-card rounded-xl p-6 border border-card-border">
            <h2 className="text-xl font-semibold text-on-surface mb-4">
              Seizure Type
            </h2>
            <ChipGroup
              name="seizure-type"
              options={SEIZURE_TYPE_OPTIONS}
              value={seizureType}
              onChange={setSeizureType}
            />
          </section>

          <section className="bg-card rounded-xl p-6 border border-card-border">
            <label
              htmlFor="notes"
              className="block text-xl font-semibold text-on-surface mb-4"
            >
              Add notes{" "}
              <span className="text-on-surface-variant text-base font-normal">
                (optional)
              </span>
            </label>
            <textarea
              id="notes"
              rows={4}
              placeholder="How were you feeling before? Any known triggers?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-surface border border-input-border rounded-lg p-4 text-on-surface resize-none focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-colors"
            />
          </section>

          {error && <p className="text-error text-sm">{error}</p>}

          <div className="fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur-md p-5 md:static md:bg-transparent md:p-0 md:pt-4">
            <Button
              type="submit"
              icon={<SaveIcon width={18} height={18} />}
              disabled={saving}
              className="max-w-none md:max-w-3xl md:mx-auto"
            >
              {saving ? "Saving…" : "Save Entry"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
