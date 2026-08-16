interface SleepSliderProps {
  value: number;
  onChange: (value: number) => void;
}


export function SleepSlider({ value, onChange }: SleepSliderProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-4xl font-bold text-primary">{value}h</span>
      <input
        type="range"
        min={0}
        max={12}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary-dim"
      />
      <div className="w-full flex justify-between text-sm text-on-surface-variant">
        <span>0h</span>
        <span>12h+</span>
      </div>
    </div>
  );
}
