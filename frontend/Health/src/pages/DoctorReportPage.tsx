import { useEffect, useState } from "react";
import { AppShell } from "../components/layout/AppShell";
import { TopAppBar } from "../components/layout/TopAppBar";
import { MetricCard } from "../components/ui/MetricCard";
import { Button } from "../components/ui/Button";
import {
  CalendarIcon,
  FileTextIcon,
  HeartIcon,
  MoonIcon,
  BrainIcon,
  PillIcon,
} from "../components/ui/Icons";
import { downloadDoctorReport, getReportSummary } from "../lib/api";
import type { DoctorReportSummary } from "../types";

type RangePreset = "30d" | "90d" | "custom";

function isoDate(d: Date) {
  return d.toISOString().split("T")[0];
}

function rangeForPreset(preset: RangePreset): { start: string; end: string } {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (preset === "90d" ? 90 : 30));
  return { start: isoDate(start), end: isoDate(end) };
}

export default function DoctorReportPage() {
  const [preset, setPreset] = useState<RangePreset>("30d");
  const [customStart, setCustomStart] = useState(isoDate(new Date()));
  const [customEnd, setCustomEnd] = useState(isoDate(new Date()));
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<DoctorReportSummary | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(true);

  const { start, end } =
    preset === "custom"
      ? { start: customStart, end: customEnd }
      : rangeForPreset(preset);

  useEffect(() => {
    let cancelled = false;
    async function loadSummary() {
      setSummaryLoading(true);
      try {
        const result = await getReportSummary(start, end);
        if (!cancelled) setSummary(result);
      } catch {
        if (!cancelled) setSummary(null);
      } finally {
        if (!cancelled) setSummaryLoading(false);
      }
    }
    loadSummary();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, end]);

  async function handleDownload() {
    setError(null);
    setDownloading(true);
    try {
      await downloadDoctorReport(start, end);
    } catch {
      setError("Couldn't generate the report. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <AppShell>
      <TopAppBar title="Export Report" leading="back" />

      <main className="flex-1 px-5 pt-4 pb-24 md:pb-8 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <section className="bg-surface-container-low rounded-xl p-6 border border-surface-container-highest">
          <div className="flex items-start gap-4">
            <HeartIcon className="text-primary shrink-0" width={28} height={28} />
            <div>
              <h2 className="text-xl font-semibold text-on-surface mb-2">
                Clinical Conversations
              </h2>
              <p className="text-on-surface-variant text-sm">
                This report summarizes your logged seizures, medication
                adherence, sleep, and stress over the period you choose —
                formatted to help your healthcare provider quickly review
                trends. It downloads as a CSV file you can open, print, or
                share.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">
            Report Period
          </h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setPreset("30d")}
              className={`h-touch px-6 rounded-full text-sm font-medium transition-transform active:scale-95 ${
                preset === "30d"
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container border border-input-border text-on-surface hover:bg-surface-container-high"
              }`}
            >
              Last 30 Days
            </button>
            <button
              onClick={() => setPreset("90d")}
              className={`h-touch px-6 rounded-full text-sm font-medium transition-transform active:scale-95 ${
                preset === "90d"
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container border border-input-border text-on-surface hover:bg-surface-container-high"
              }`}
            >
              Last 3 Months
            </button>
            <button
              onClick={() => setPreset("custom")}
              className={`h-touch px-6 rounded-full text-sm font-medium flex items-center gap-2 transition-transform active:scale-95 ${
                preset === "custom"
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container border border-input-border text-on-surface hover:bg-surface-container-high"
              }`}
            >
              <CalendarIcon width={16} height={16} />
              Custom Range
            </button>
          </div>

          {preset === "custom" && (
            <div className="grid grid-cols-2 gap-4 mt-2 max-w-sm">
              <div>
                <label className="block text-sm text-on-surface-variant mb-1">
                  Start
                </label>
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="w-full h-touch bg-surface-container border border-input-border rounded-lg px-3 text-on-surface outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-on-surface-variant mb-1">
                  End
                </label>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="w-full h-touch bg-surface-container border border-input-border rounded-lg px-3 text-on-surface outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                />
              </div>
            </div>
          )}
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">
            What's included
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              icon={<HeartIcon className="text-error" width={18} height={18} />}
              label="Seizure count"
              value={
                summaryLoading
                  ? "…"
                  : summary
                    ? String(summary.total_seizures)
                    : "—"
              }
            />
            <MetricCard
              icon={<PillIcon className="text-primary" width={18} height={18} />}
              label="Medication adherence"
              value={
                summaryLoading
                  ? "…"
                  : summary?.missed_medication_percentage != null
                    ? `${Math.round(100 - summary.missed_medication_percentage)}%`
                    : "—"
              }
            />
            <MetricCard
              icon={<MoonIcon className="text-primary" width={18} height={18} />}
              label="Average sleep"
              value={
                summaryLoading
                  ? "…"
                  : summary?.average_sleep_hours != null
                    ? `${summary.average_sleep_hours}h`
                    : "—"
              }
            />
            <MetricCard
              icon={<BrainIcon className="text-primary" width={18} height={18} />}
              label="Average stress"
              value={
                summaryLoading
                  ? "…"
                  : summary?.average_stress_level != null
                    ? `${summary.average_stress_level}/5`
                    : "—"
              }
            />
          </div>
          <p className="text-on-surface-variant text-xs">
            {summary && summary.days_logged === 0
              ? "No context logged for this period yet — log a few days to see stats here."
              : "These stats update as you change the report period above, and the full detail is included in your downloaded report."}
          </p>
        </section>

        {error && <p className="text-error text-sm">{error}</p>}

        <Button
          icon={<FileTextIcon width={18} height={18} />}
          onClick={handleDownload}
          disabled={downloading}
          className="max-w-sm"
        >
          {downloading ? "Preparing…" : "Download CSV Report"}
        </Button>
      </main>
    </AppShell>
  );
}