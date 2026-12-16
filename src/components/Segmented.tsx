export interface SegmentedOption<T extends string | number> {
  label: string;
  value: T;
}

interface SegmentedProps<T extends string | number> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
}: SegmentedProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex flex-wrap gap-1.5"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`border px-2.5 py-1.5 font-mono text-xs transition-colors ${
              active
                ? 'border-ink bg-ink font-semibold text-surface'
                : 'border-line-soft bg-surface text-ink hover:border-ink'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
