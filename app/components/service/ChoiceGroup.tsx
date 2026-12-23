type ChoiceGroupProps<T extends string> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
  dark?: boolean;
};

/** A row of buttons where one option is active. */
export default function ChoiceGroup<T extends string>({ label, options, value, onChange, dark = false }: ChoiceGroupProps<T>) {
  const idle = dark ? "bg-white/10 text-indigo-100 hover:bg-white/20" : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300";
  const active = dark ? "bg-white text-indigo-950" : "border border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200";

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`min-h-11 rounded-xl px-4 py-2.5 text-sm sm:px-5 font-semibold transition-colors ${option.value === value ? active : idle}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
