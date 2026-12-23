type RangeFieldProps = {
  id: string;
  label: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

export default function RangeField({ id, label, display, value, min, max, step, onChange }: RangeFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">{label}</label>
        <output htmlFor={id} className="text-xl font-bold tabular-nums">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-6 w-full cursor-pointer accent-indigo-500"
      />
    </div>
  );
}
