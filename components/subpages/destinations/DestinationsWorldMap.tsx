"use client";

import { useMemo, useState, useRef, useCallback, useEffect } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import worldAtlas from "world-atlas/countries-110m.json";
import type { DestinationPin, TransformState, ViewPreset } from "@/types/sanity";
import { MapControls } from "./MapControls";
import { DestinationInspector } from "./DestinationInspector";

interface DestinationsWorldMapProps {
  destinations: DestinationPin[];
}

const MAP_WIDTH = 960;
const MAP_HEIGHT = 540;
const MIN_ZOOM = 1;
const MAX_ZOOM = 8;
const DEFAULT_TRANSFORM: TransformState = { x: 0, y: 0, k: 1 };

export function DestinationsWorldMap({
  destinations,
}: DestinationsWorldMapProps) {
  const [selectedId, setSelectedId] = useState<string>(
    destinations[0]?.id ?? ""
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<ViewPreset>("world");
  const [transform, setTransform] = useState<TransformState>(DEFAULT_TRANSFORM);

  const mapFrameRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number; tx: number; ty: number }>({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
  });

  const { landPaths, projection } = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const countriesGeo = feature(
      topology,
      topology.objects.countries
    ) as FeatureCollection<Geometry>;

    const filteredFeatures = countriesGeo.features.filter(
      (f) => String(f.id) !== "010"
    );

    const proj = geoNaturalEarth1().fitExtent(
      [
        [8, 8],
        [MAP_WIDTH - 8, MAP_HEIGHT - 8],
      ],
      {
        type: "FeatureCollection",
        features: filteredFeatures,
      }
    );

    const pathGenerator = geoPath(proj);

    return {
      landPaths: filteredFeatures.map((f, idx) => ({
        key: f.id ?? idx,
        d: pathGenerator(f) ?? "",
      })),
      projection: proj,
    };
  }, []);

  const focusOnCoords = useCallback(
    (lonLat: [number, number], zoom: number) => {
      const point = projection(lonLat);
      if (!point) return;
      const [px, py] = point;
      setTransform({
        k: zoom,
        x: MAP_WIDTH / 2 - px * zoom,
        y: MAP_HEIGHT / 2 - py * zoom,
      });
    },
    [projection]
  );

  const handlePresetChange = useCallback(
    (preset: ViewPreset) => {
      setActivePreset(preset);
      if (preset === "world") {
        setTransform(DEFAULT_TRANSFORM);
      } else {
        focusOnCoords([5, 44], 3.3);
      }
    },
    [focusOnCoords]
  );

  const applyZoom = useCallback((factor: number) => {
    setTransform((prev) => {
      const nextK = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev.k * factor));
      if (nextK === prev.k) return prev;
      const cx = MAP_WIDTH / 2;
      const cy = MAP_HEIGHT / 2;
      const ratio = nextK / prev.k;
      return {
        k: nextK,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      };
    });
  }, []);

  const handleReset = useCallback(() => {
    setActivePreset("world");
    setTransform(DEFAULT_TRANSFORM);
  }, []);

  const handleSelectDestination = useCallback(
    (dest: DestinationPin) => {
      setSelectedId(dest.id);
    },
    []
  );

  // Nem-passzív wheel listener: blokkolja az oldal görgetését, amíg a kurzor a térképen van
  useEffect(() => {
    const el = mapFrameRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const factor = e.deltaY < 0 ? 1.25 : 0.8;
      applyZoom(factor);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
    };
  }, [applyZoom]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest("[data-pin='true']")) return;
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      tx: transform.x,
      ty: transform.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDraggingRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = MAP_WIDTH / rect.width;
    const scaleY = MAP_HEIGHT / rect.height;

    const dx = (e.clientX - dragStartRef.current.x) * scaleX;
    const dy = (e.clientY - dragStartRef.current.y) * scaleY;

    setTransform((prev) => ({
      ...prev,
      x: dragStartRef.current.tx + dx,
      y: dragStartRef.current.ty + dy,
    }));
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const activeDestination =
    destinations.find((d) => d.id === selectedId) ?? destinations[0];

  if (!activeDestination) return null;

  const invK = 1 / transform.k;

  return (
    <section className="w-full max-w-7xl mx-auto space-y-8">
      <MapControls
        activePreset={activePreset}
        onPresetChange={handlePresetChange}
        onZoomIn={() => applyZoom(1.4)}
        onZoomOut={() => applyZoom(0.72)}
        onReset={handleReset}
      />

      <div
        ref={mapFrameRef}
        className="relative w-full border-y border-ink/12 bg-cream overflow-hidden overscroll-contain"
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full min-h-105 lg:min-h-140 h-auto block cursor-grab active:cursor-grabbing touch-none select-none"
          role="img"
          aria-label="Interactive world map of HikerHearts destinations"
        >
          <g
            transform={`translate(${transform.x}, ${transform.y}) scale(${transform.k})`}
            style={{
              transition: isDraggingRef.current
                ? "none"
                : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <g>
              {landPaths.map((country) => (
                <path
                  key={country.key}
                  d={country.d}
                  className="fill-sage/28 hover:fill-sage/42 stroke-sage-dark/22 transition-colors duration-200"
                  strokeWidth={0.55 * invK}
                />
              ))}
            </g>

            <g>
              {destinations.map((dest) => {
                const projected = projection(dest.coordinates);
                if (!projected) return null;
                const [x, y] = projected;
                const isActive = dest.id === activeDestination.id;
                const isHovered = dest.id === hoveredId;

                return (
                  <g
                    key={dest.id}
                    data-pin="true"
                    transform={`translate(${x}, ${y}) scale(${invK})`}
                    onClick={() => handleSelectDestination(dest)}
                    onMouseEnter={() => setHoveredId(dest.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Select destination: ${dest.name}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectDestination(dest);
                      }
                    }}
                  >
                    {isActive && (
                      <circle
                        r={12}
                        className="fill-sage-dark/15 stroke-sage-dark/50"
                        strokeWidth={1}
                      />
                    )}
                    <circle r={16} fill="transparent" />
                    <circle
                      r={isActive ? 5 : isHovered ? 4.5 : 3.8}
                      className={
                        isActive || isHovered
                          ? "fill-sage-dark transition-colors duration-200"
                          : "fill-ink/70 transition-colors duration-200"
                      }
                    />
                    {(isHovered || isActive) && (
                      <g
                        transform="translate(10, 4)"
                        className="pointer-events-none"
                      >
                        <text
                          className="fill-ink font-editorial italic text-[13px]"
                          style={{
                            paintOrder: "stroke",
                            stroke: "var(--color-cream, #f6f4ef)",
                            strokeWidth: "3.5px",
                          }}
                        >
                          {dest.name}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-1">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
            Scroll or use + / − to zoom · Drag to pan · Click any marker to explore
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/12 pt-4">
            {destinations.map((dest) => {
              const isActive = dest.id === activeDestination.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleSelectDestination(dest)}
                  className={`font-editorial italic text-xl transition-colors cursor-pointer ${
                    isActive
                      ? "text-sage-dark underline underline-offset-4"
                      : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {dest.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <DestinationInspector destination={activeDestination} />
        </div>
      </div>
    </section>
  );
}