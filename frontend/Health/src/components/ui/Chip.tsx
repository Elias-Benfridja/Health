interface ChipOption<T extends string> {
  value: T;
  label: string;
}

interface ChipGroupProps<T extends string> {
  name: string;
  options: ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
}


export function ChipGroup<T extends string>({
  name,
  options,
  value,
  onChange,
}: ChipGroupProps<T>) {
  return (
    <div className="flex flex-wrap gap-3" role="radiogroup" aria-label={name}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            className={`min-h-touch px-5 py-2 rounded-full text-sm font-medium border transition-all active:scale-95 select-none ${
              selected
                ? "bg-primary-container text-on-primary-container border-primary-container"
                : "bg-surface border-input-border text-on-surface hover:bg-surface-container-high"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
