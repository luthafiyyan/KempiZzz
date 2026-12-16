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
      className="grid gap-1 rounded-lg bg-subtle p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={String(option.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded-md px-2 py-1.5 text-center text-xs transition-all duration-150 whitespace-nowrap truncate focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
              active
                ? 'bg-surface font-semibold text-ink shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                : 'font-medium text-muted hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
