interface ToggleRowProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  warning?: string;
}


export function ToggleRow({ label, value, onChange, warning }: ToggleRowProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        className={`w-full min-h-16 rounded-lg border-2 flex items-center gap-4 px-6 cursor-pointer transition-colors duration-200 ${
          value
            ? "border-error bg-error-container/10"
            : "border-outline-variant bg-surface"
        }`}
      >
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="w-5 h-5 shrink-0 accent-error cursor-pointer"
        />
        <span className="text-lg text-on-surface">{label}</span>
      </label>
      {value && warning && <p className="text-sm text-error">{warning}</p>}
    </div>
  );
}