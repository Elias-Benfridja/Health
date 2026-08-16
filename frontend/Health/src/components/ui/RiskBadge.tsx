import type { RiskBand } from "../../types";

const BAND_STYLES: Record<RiskBand, { bg: string; dot: string; text: string }> = {
  Low: { bg: "bg-risk-low-bg", dot: "bg-risk-low", text: "text-risk-low" },
  Elevated: {
    bg: "bg-risk-elevated-bg",
    dot: "bg-risk-elevated",
    text: "text-risk-elevated",
  },
  High: { bg: "bg-risk-high-bg", dot: "bg-risk-high", text: "text-risk-high" },
};

export function RiskBadge({ band }: { band: RiskBand }) {
  const styles = BAND_STYLES[band];
  return (
    <div
      className={`${styles.bg} ${styles.text} px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2`}
    >
      <span className={`w-2 h-2 rounded-full ${styles.dot}`} />
      {band}
    </div>
  );
}
