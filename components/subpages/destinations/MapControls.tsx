import type { ViewPreset } from "@/types/sanity";

interface MapControlsProps {
  activePreset: ViewPreset;
  onPresetChange: (preset: ViewPreset) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

export function MapControls({
  activePreset,
  onPresetChange,
  onZoomIn,
  onZoomOut,
  onReset,
}: MapControlsProps) {
  return (
    <div className="flex items-center justify-between gap-4 mb-3">
      <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.24em]">
        <button
          type="button"
          onClick={() => onPresetChange("world")}
          className={`pb-0.5 transition-colors cursor-pointer ${
            activePreset === "world"
              ? "text-ink border-b border-ink"
              : "text-muted hover:text-ink"
          }`}
        >
          World
        </button>
        <button
          type="button"
          onClick={() => onPresetChange("europe")}
          className={`pb-0.5 transition-colors cursor-pointer ${
            activePreset === "europe"
              ? "text-ink border-b border-ink"
              : "text-muted hover:text-ink"
          }`}
        >
          Europe
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoom in"
          className="h-8 w-8 flex items-center justify-center border border-ink/15 bg-cream text-ink/80 hover:text-ink hover:border-ink/35 text-sm leading-none transition-colors cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Zoom out"
          className="h-8 w-8 flex items-center justify-center border border-ink/15 bg-cream text-ink/80 hover:text-ink hover:border-ink/35 text-sm leading-none transition-colors cursor-pointer"
        >
          −
        </button>
        <button
          type="button"
          onClick={onReset}
          className="h-8 px-2.5 flex items-center justify-center border border-ink/15 bg-cream text-[10px] uppercase tracking-[0.2em] text-muted hover:text-ink hover:border-ink/35 transition-colors cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}