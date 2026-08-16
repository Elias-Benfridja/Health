import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TopAppBar } from "../components/layout/TopAppBar";
import { ChipGroup } from "../components/ui/Chip";
import { Button } from "../components/ui/Button";
import { SaveIcon } from "../components/ui/Icons";
import {
  deleteSeizureLog,
  getSeizureLog,
  updateSeizureLog,
} from "../lib/api";
import type { SeizureType } from "../types";

const SEIZURE_TYPE_OPTIONS: { value: SeizureType; label: string }[] = [
  { value: "F", label: "Focal" },
  { value: "G", label: "Generalized tonic-clonic" },
  { value: "A", label: "Absence" },
  { value: "M", label: "Myoclonic" },
  { value: "U", label: "Unknown" },
];

function splitTimestamp(timestamp: string) {
  const d = new Date(timestamp);
  const date = d.toISOString().split("T")[0];
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");
  return { date, time: `${hours}:${minutes}` };
}

export default function EditSeizurePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const logId = Number(id);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [seizureType, setSeizureType] = useState<SeizureType>("U");
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const log = await getSeizureLog(logId);
        if (cancelled) return;
        const { date: d, time: t } = splitTimestamp(log.timestamp);
        setDate(d);
        setTime(t);
        if (log.duration != null) {
          setMinutes(String(Math.floor(log.duration / 60)));
          setSeconds(String(log.duration % 60));
        }
        setSeizureType(log.seizure_type);
        setNotes(log.notes);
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

    const totalSeconds =
      minutes || seconds
        ? (Number(minutes) || 0) * 60 + (Number(seconds) || 0)
        : null;

    try {
      await updateSeizureLog(logId, {
        timestamp: `${date}T${time}:00`,
        duration: totalSeconds,
        seizure_type: seizureType,
        notes,
      });
      navigate("/activity");
    } catch {
      setError("Couldn't save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this seizure entry? This can't be undone.")) {
      return;
    }
    setDeleting(true);
    setError(null);
    try {
      await deleteSeizureLog(logId);
      navigate("/activity");
    } catch {
      setError("Couldn't delete this entry. Please try again.");
      setDeleting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <TopAppBar title="Edit Seizure Entry" leading="close" />
        <p className="text-on-surface-variant text-sm px-5 py-6">Loading…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopAppBar title="Edit Seizure Entry" leading="close" />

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
                <input
                  id="date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-touch bg-surface border border-input-border rounded-lg px-3 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="time"
                  className="block text-sm font-medium text-on-surface-variant mb-2"
                >
                  Time
                </label>
                <input
                  id="time"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full h-touch bg-surface border border-input-border rounded-lg px-3 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-colors"
                />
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
              Notes{" "}
              <span className="text-on-surface-variant text-base font-normal">
                (optional)
              </span>
            </label>
            <textarea
              id="notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-surface border border-input-border rounded-lg p-4 text-on-surface resize-none focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-colors"
            />
          </section>

          {error && <p className="text-error text-sm">{error}</p>}

          <div className="flex flex-col gap-3 pb-4">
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
