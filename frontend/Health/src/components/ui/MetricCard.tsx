import type { ReactNode } from "react";

interface MetricCardProps {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  accentClass?: string;
}


export function MetricCard({
  icon,
  label,
  value,
  accentClass = "from-primary",
}: MetricCardProps) {
  return (
    <div className="bg-surface-container rounded-xl p-5 border border-surface-container-highest flex flex-col gap-2 relative overflow-hidden hover:border-primary-container transition-colors">
      <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center mb-1">
        {icon}
      </div>
      <span className="text-on-surface-variant text-sm">{label}</span>
      <span className="text-3xl font-bold text-on-surface">{value}</span>
      <div
        className={`absolute bottom-0 left-0 w-full h-1 bg-linear-to-r ${accentClass} to-transparent opacity-50`}
      />
    </div>
  );
}
