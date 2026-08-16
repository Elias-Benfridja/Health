const LEVELS = [1, 2, 3, 4, 5];
const LABELS: Record<number, string> = {
  1: "Very calm",
  2: "Calm",
  3: "Neutral",
  4: "Stressed",
  5: "Very stressed",
};

interface StressSelectorProps {
  value: number;
  onChange: (value: number) => void;
}


export function StressSelector({ value, onChange }: StressSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center w-full px-2">
        {LEVELS.map((level) => {
          const active = level === value;
          return (
            <button
              key={level}
              type="button"
              aria-label={LABELS[level]}
              onClick={() => onChange(level)}
              className={`w-8 h-8 rounded-full transition-all duration-200 ${
                active
                  ? "bg-primary-container scale-125"
                  : "bg-surface-variant hover:bg-surface-container-high"
              }`}
            />
          );
        })}
      </div>
      <div className="w-full flex justify-between text-sm text-on-surface-variant px-1">
        <span>Calm</span>
        <span>High</span>
      </div>
    </div>
  );
}
