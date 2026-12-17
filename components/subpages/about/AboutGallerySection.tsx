"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { AboutPage } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface AboutGallerySectionProps {
  data: AboutPage;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function AboutGallerySection({ data }: AboutGallerySectionProps) {
  const images = (data.gallery ?? []).filter((img) => Boolean(img?.asset));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons, images.length]);

  const scrollTrackBy = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || e.button !== 0) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    if (Math.abs(x - startXRef.current) > 6) {
      hasDraggedRef.current = true;
    }
    const walk = (x - startXRef.current) * 1.15;
    el.scrollLeft = startScrollLeftRef.current - walk;
    updateScrollButtons();
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
    window.setTimeout(() => {
      hasDraggedRef.current = false;
    }, 0);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) {
      el.scrollLeft += e.deltaY;
      updateScrollButtons();
    }
  };

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    document.body.dataset.lightboxOpen = "true";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.lightboxOpen;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  if (images.length === 0) return null;

  const activeImage = selectedIndex !== null ? images[selectedIndex] : null;
  const activeUrl = activeImage
    ? urlFor(activeImage as never)
        .width(1900)
        .fit("max")
        .url()
    : null;

  const galleryLabel = data.galleryTitle || "Trail Gallery";

  return (
    <section className="relative w-full max-w-7xl mx-auto pt-16 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: easeEditorial }}
      >
        <p className="text-[10px] uppercase tracking-[0.26em] text-muted mb-4">
          {galleryLabel}
        </p>

        {/* Horizontal filmstrip track */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onWheel={handleWheel}
          className="flex overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing border-y border-ink/10 bg-cream-dark/40"
        >
          {images.map((img, idx) => {
            const thumbUrl = urlFor(img as never)
              .width(900)
              .height(640)
              .fit("crop")
              .url();

            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!hasDraggedRef.current) {
                    setSelectedIndex(idx);
                  }
                }}
                draggable={false}
                className="group relative shrink-0 w-[72vw] sm:w-[44vw] md:w-[31vw] lg:w-[25%] aspect-[4/3] overflow-hidden border-r border-ink/10 last:border-r-0 bg-cream-dark cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sage-dark"
                aria-label={`Open gallery image ${idx + 1}`}
              >
                <Image
                  src={thumbUrl}
                  alt={img.alt || `${galleryLabel} photo ${idx + 1}`}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 72vw, (max-width: 768px) 44vw, (max-width: 1024px) 31vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            );
          })}
        </div>

        {/* Bottom archive bar + square arrow buttons */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
            DRAG, SCROLL, OR CLICK ANY PHOTO TO ENLARGE · {images.length}{" "}
            {images.length === 1 ? "PHOTO" : "PHOTOS"} IN ARCHIVE
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrackBy(-1)}
              disabled={!canScrollPrev}
              aria-label="Scroll gallery left"
              className="h-9 w-9 flex items-center justify-center border border-ink/15 bg-cream text-ink/80 hover:text-ink hover:border-ink/35 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy(1)}
              disabled={!canScrollNext}
              aria-label="Scroll gallery right"
              className="h-9 w-9 flex items-center justify-center border border-ink/15 bg-cream text-ink/80 hover:text-ink hover:border-ink/35 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </motion.div>

      {/* Editorial Lightbox */}
      <AnimatePresence>
        {activeUrl && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-ink/88 backdrop-blur-[2px] p-4 sm:p-7"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            {/* Top bar: index + close */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between text-cream/85"
            >
              <span className="text-[11px] uppercase tracking-[0.24em] text-cream/75">
                {selectedIndex + 1} / {images.length} · {galleryLabel}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                className="h-9 w-9 flex items-center justify-center border border-cream/25 text-cream/85 hover:text-cream hover:border-cream/50 text-xl leading-none transition-colors cursor-pointer"
                aria-label="Close gallery"
              >
                ×
              </button>
            </div>

            {/* Center stage + left/right buttons */}
            <div className="relative my-auto flex items-center justify-center py-4">
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  className="hidden sm:flex h-10 w-10 items-center justify-center border border-cream/25 text-cream/80 hover:text-cream hover:border-cream/50 text-lg leading-none transition-colors cursor-pointer mr-4 shrink-0"
                  aria-label="Previous image"
                >
                  ←
                </button>
              )}

              <div
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col items-center max-w-5xl max-h-[78vh]"
              >
                <img
                  src={activeUrl}
                  alt={
                    activeImage?.alt ||
                    `${galleryLabel} photo ${selectedIndex + 1}`
                  }
                  className="max-h-[70vh] w-auto max-w-full object-contain shadow-2xl"
                />
                {activeImage?.alt && (
                  <p className="mt-4 text-center font-editorial italic text-base sm:text-lg text-cream/90">
                    {activeImage.alt}
                  </p>
                )}
              </div>

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  className="hidden sm:flex h-10 w-10 items-center justify-center border border-cream/25 text-cream/80 hover:text-cream hover:border-cream/50 text-lg leading-none transition-colors cursor-pointer ml-4 shrink-0"
                  aria-label="Next image"
                >
                  →
                </button>
              )}
            </div>

            {/* Bottom hint */}
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.24em] text-cream/50">
                CLICK OUTSIDE OR PRESS ESC TO CLOSE
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}