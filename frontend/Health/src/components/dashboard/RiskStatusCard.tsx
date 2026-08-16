import type { RiskResult } from "../../types";
import { RiskBadge } from "../ui/RiskBadge";
import { BrainIcon, MoonIcon, PillIcon } from "../ui/Icons";

const FACTOR_DISPLAY: Record<string, { label: string; Icon: typeof MoonIcon }> = {
  sleep_deprivation: { label: "Sleep has been below average", Icon: MoonIcon },
  high_stress: { label: "Stress has been elevated", Icon: BrainIcon },
  missed_medication: { label: "A dose was missed recently", Icon: PillIcon },
};

export function RiskStatusCard({ risk }: { risk: RiskResult }) {
  if (!risk.has_data) {
    return (
      <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-on-surface">
          Not enough data yet
        </h2>
        <p className="text-on-surface-variant">
          Log a few days of sleep, stress, and medication to see your risk
          status here.
        </p>
      </section>
    );
  }

  return (
    <section className="bg-card rounded-xl p-6 border border-card-border flex flex-col gap-4">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h2 className="text-xl font-semibold text-on-surface mb-1">
            Current Risk Status
          </h2>
          <p className="text-on-surface-variant text-sm">
            Based on your logged data — not a medical diagnosis.
          </p>
        </div>
        {risk.risk_band && <RiskBadge band={risk.risk_band} />}
      </div>

      {(risk.risk_band === "Elevated" || risk.risk_band === "High") &&
        risk.top_factors.length > 0 && (
          <div className="mt-2 border-t border-card-border pt-4">
            <h3 className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-3">
              Why
            </h3>
            <div className="flex flex-wrap gap-2">
              {risk.top_factors.map((factor) => {
                const display = FACTOR_DISPLAY[factor];
                if (!display) return null;
                const { label, Icon } = display;
                return (
                  <div
                    key={factor}
                    className="bg-surface-container-high px-3 py-1.5 rounded-lg flex items-center gap-2 border border-input-border"
                  >
                    <Icon className="text-primary" width={16} height={16} />
                    <span className="text-sm text-on-surface">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
    </section>
  );
}