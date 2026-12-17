"use client";

export type CategoryFilter = "all" | "hiking" | "city-walks";

interface JournalFiltersProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  destinations: string[];
  activeDestination: string;
  onDestinationChange: (destination: string) => void;
  totalCount: number;
}

const categoryOptions: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All Stories" },
  { value: "hiking", label: "Hiking" },
  { value: "city-walks", label: "City Walks" },
];

export function JournalFilters({
  activeCategory,
  onCategoryChange,
  destinations,
  activeDestination,
  onDestinationChange,
  totalCount,
}: JournalFiltersProps) {
  return (
    <div className="w-full max-w-7xl mx-auto mt-10 pb-6 border-b border-ink/8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2.5">
        <span className="text-[10px] uppercase tracking-[0.24em] text-muted">
          Category
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {categoryOptions.map((option) => {
            const isActive = activeCategory === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onCategoryChange(option.value)}
                className={`px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-ink text-cream border-ink"
                    : "border-ink/15 text-muted hover:text-ink hover:border-ink/35 bg-cream"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:justify-end">
        {destinations.length > 2 && (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="destination-filter"
              className="text-[10px] uppercase tracking-[0.24em] text-muted"
            >
              Destination
            </label>
            <select
              id="destination-filter"
              value={activeDestination}
              onChange={(e) => onDestinationChange(e.target.value)}
              className="pl-3.5 pr-8 py-1.5 text-[11px] uppercase tracking-[0.16em] text-ink bg-cream border border-ink/15 focus:outline-none focus:border-sage-dark cursor-pointer"
            >
              {destinations.map((dest) => (
                <option key={dest} value={dest}>
                  {dest === "All" ? "All Destinations" : dest}
                </option>
              ))}
            </select>
          </div>
        )}

        <p className="text-[11px] uppercase tracking-[0.2em] text-muted pb-1.5">
          {totalCount} {totalCount === 1 ? "entry" : "entries"}
        </p>
      </div>
    </div>
  );
}