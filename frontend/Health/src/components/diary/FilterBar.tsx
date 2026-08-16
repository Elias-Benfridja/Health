export type DiaryFilter = "all" | "seizures" | "context";

const OPTIONS: { value: DiaryFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "seizures", label: "Seizures" },
  { value: "context", label: "Daily Logs" },
];

interface FilterBarProps {
  value: DiaryFilter;
  onChange: (value: DiaryFilter) => void;
}

export function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {OPTIONS.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`px-4 h-touch rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              active
                ? "bg-primary-container text-on-primary-container"
                : "bg-surface-container border border-input-border text-on-surface-variant hover:bg-surface-container-high"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
