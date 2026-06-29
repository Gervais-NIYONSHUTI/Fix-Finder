interface FilterChipsProps {
  options: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
}

export function FilterChips({ options, selected, onSelect }: FilterChipsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 -mb-1 scrollbar-none">
      <button
        onClick={() => onSelect(null)}
        className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
          ${selected === null
            ? "bg-ink text-white border-ink"
            : "bg-white text-ink-soft border-border hover:border-ink-faint"}`}
      >
        All
      </button>
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onSelect(opt)}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border whitespace-nowrap
            ${selected === opt
              ? "bg-primary text-white border-primary shadow-glow-primary"
              : "bg-white text-ink-soft border-border hover:border-primary/40 hover:text-primary"}`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
