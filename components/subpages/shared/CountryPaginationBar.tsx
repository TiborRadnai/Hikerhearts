"use client";

interface CountryFilterBarProps {
  countries: string[];
  selectedCountry: string;
  onCountryChange: (country: string) => void;
  totalItems: number;
  currentPage: number;
  totalPages: number;
  accentSelectFocus: string;
}

export function CountryFilterBar({
  countries,
  selectedCountry,
  onCountryChange,
  totalItems,
  currentPage,
  totalPages,
  accentSelectFocus,
}: CountryFilterBarProps) {
  return (
    <div className="w-full max-w-7xl mx-auto mt-10 pb-6 border-b border-ink/8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="country-filter"
          className="text-[10px] uppercase tracking-[0.24em] text-muted"
        >
          Filter by Country
        </label>
        <select
          id="country-filter"
          value={selectedCountry}
          onChange={(e) => onCountryChange(e.target.value)}
          className={`pl-3.5 pr-8 py-2 text-[11px] uppercase tracking-[0.18em] text-ink bg-cream border border-ink/15 focus:outline-none ${accentSelectFocus} cursor-pointer min-w-52`}
        >
          {countries.map((country) => (
            <option key={country} value={country}>
              {country === "All" ? "All Countries" : country}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>
          {totalItems} {totalItems === 1 ? "place" : "places"}
        </span>
        {totalPages > 1 && (
          <>
            <span aria-hidden="true">·</span>
            <span>
              Page {currentPage} of {totalPages}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  activePageClass: string;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  activePageClass,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className="w-full max-w-7xl mx-auto mt-16 pt-8 border-t border-ink/8 flex flex-wrap items-center justify-between gap-4"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 text-[10px] uppercase tracking-[0.22em] border border-ink/15 bg-cream text-ink disabled:opacity-35 disabled:pointer-events-none hover:border-ink/40 transition-colors cursor-pointer"
      >
        ← Previous
      </button>

      <div className="flex flex-wrap items-center gap-2">
        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onPageChange(page)}
              className={`w-9 h-9 text-[11px] uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                isCurrent
                  ? activePageClass
                  : "border-ink/15 bg-cream text-ink/75 hover:text-ink hover:border-ink/40"
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 text-[10px] uppercase tracking-[0.22em] border border-ink/15 bg-cream text-ink disabled:opacity-35 disabled:pointer-events-none hover:border-ink/40 transition-colors cursor-pointer"
      >
        Next →
      </button>
    </nav>
  );
}