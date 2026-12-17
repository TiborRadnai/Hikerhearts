"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";
import type { RouteCardVariant } from "../RouteGuideCard";

interface RouteGalleryProps {
  post: Post;
  variant: RouteCardVariant;
}

type GalleryItem = NonNullable<Post["gallery"]>[number] & {
  _key?: string;
  alt?: string;
};

const easeEditorial = [0.22, 1, 0.36, 1] as const;
const VISIBLE_COUNT = 4;

export function RouteGallery({ post, variant }: RouteGalleryProps) {
  const rawGallery = (post.gallery ?? []) as GalleryItem[];
  const gallery = rawGallery.filter((img) => Boolean(img?.asset));
  const total = gallery.length;

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const [maxOffset, setMaxOffset] = useState(0);
  const [stepWidth, setStepWidth] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const rawX = useMotionValue(0);
  const smoothX = useSpring(rawX, {
    stiffness: 135,
    damping: 26,
    mass: 1.15,
  });

  const canScroll = total > VISIBLE_COUNT && maxOffset > 0;

  const clampX = useCallback(
    (val: number) => Math.max(-maxOffset, Math.min(0, val)),
    [maxOffset]
  );

  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      if (!vp || total <= VISIBLE_COUNT) {
        setMaxOffset(0);
        setStepWidth(0);
        rawX.set(0);
        return;
      }

      const width = vp.clientWidth;
      const singleTileWidth = width / VISIBLE_COUNT;
      const fullTrackWidth = singleTileWidth * total;
      const overflow = Math.max(0, fullTrackWidth - width);

      setStepWidth(singleTileWidth);
      setMaxOffset(overflow);

      const clamped = Math.max(-overflow, Math.min(0, rawX.get()));
      rawX.set(clamped);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [total, rawX]);

  const handlePrevStrip = () => {
    if (!canScroll) return;
    const step = stepWidth || 260;
    rawX.set(clampX(rawX.get() + step));
  };

  const handleNextStrip = () => {
    if (!canScroll) return;
    const step = stepWidth || 260;
    rawX.set(clampX(rawX.get() - step));
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!canScroll) return;

    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta === 0) return;

    const current = rawX.get();
    const next = clampX(current - delta * 0.85);

    if (next !== current) {
      e.preventDefault();
      rawX.set(next);
    }
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
      if (e.key === "ArrowRight") nextLightbox();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, prevLightbox, nextLightbox]);

  if (total === 0) {
    return null;
  }

  const isHiking = variant === "hiking";
  const labelClass = isHiking ? "text-sage-dark/90" : "text-ink/60";
  const label = isHiking ? "Trail Gallery" : "Walk Gallery";
  const locationLabel =
    post.destination?.title || post.destination?.country || post.title;

  const activeItem = lightboxIndex !== null ? gallery[lightboxIndex] : null;
  const activeCaption =
    activeItem?.alt || `${post.title} — Photo ${(lightboxIndex ?? 0) + 1}`;
  const activeImageUrl = activeItem?.asset
    ? urlFor(activeItem).width(1800).fit("max").url()
    : null;

  const tileBasisClass =
    total === 1
      ? "w-full"
      : total === 2
        ? "w-1/2"
        : total === 3
          ? "w-1/2 sm:w-1/3"
          : "w-1/2 lg:w-1/4";

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: easeEditorial }}
        aria-label={label}
        className="w-full max-w-7xl mx-auto mt-14"
      >
        <p
          className={`text-[10px] uppercase tracking-[0.24em] font-medium mb-4 ${labelClass}`}
        >
          {label}
        </p>

        {/* 4 darabos nézetablak, húzható és görgethető sávval */}
        <div
          ref={viewportRef}
          onWheel={handleWheel}
          className="relative w-full overflow-hidden border border-ink/8 bg-cream-dark select-none"
        >
          <motion.div
            ref={trackRef}
            style={{ x: smoothX }}
            drag={canScroll ? "x" : false}
            dragConstraints={{ left: -maxOffset, right: 0 }}
            dragElastic={0.12}
            dragTransition={{ power: 0.25, timeConstant: 260 }}
            onDragStart={() => {
              isDraggingRef.current = true;
            }}
            onDragEnd={() => {
              rawX.set(clampX(rawX.get()));
              window.setTimeout(() => {
                isDraggingRef.current = false;
              }, 60);
            }}
            className={`flex w-full ${
              canScroll
                ? "cursor-grab active:cursor-grabbing"
                : "cursor-default"
            }`}
          >
            {gallery.map((image, idx) => {
              const thumbUrl = urlFor(image)
                .width(800)
                .height(600)
                .fit("crop")
                .url();

              return (
                <div
                  key={`${image._key ?? "img"}-${idx}`}
                  className={`shrink-0 ${tileBasisClass}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isDraggingRef.current) return;
                      setLightboxIndex(idx);
                    }}
                    className="group relative aspect-4/3 w-full block overflow-hidden focus:outline-none cursor-pointer"
                    aria-label={`Enlarge ${
                      image.alt || `${post.title} photo ${idx + 1}`
                    }`}
                  >
                    <Image
                      src={thumbUrl}
                      alt={image.alt || `${post.title} — photo ${idx + 1}`}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </button>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Alsó információs és lapozó sor */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
            Drag, scroll, or click any photo to enlarge · {total}{" "}
            {total === 1 ? "photo" : "photos"} in archive
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevStrip}
              disabled={!canScroll}
              aria-label="Previous gallery photos"
              className="w-8 h-8 border border-ink/20 bg-cream/60 text-ink/80 flex items-center justify-center text-xs hover:border-ink hover:text-ink transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNextStrip}
              disabled={!canScroll}
              aria-label="Next gallery photos"
              className="w-8 h-8 border border-ink/20 bg-cream/60 text-ink/80 flex items-center justify-center text-xs hover:border-ink hover:text-ink transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
            >
              →
            </button>
          </div>
        </div>
      </motion.section>

      {/* Lightbox — fix méretű, le nem vágott képnézet */}
      <AnimatePresence>
        {lightboxIndex !== null && activeImageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeCaption}
            data-lightbox-open="true"
            className="fixed inset-0 z-50 bg-[#2b2a29]/95 flex flex-col justify-between p-5 sm:p-8 select-none"
          >
            {/* Felső sáv */}
            <div
              className="flex items-center justify-between gap-4 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-cream/80">
                {lightboxIndex + 1} / {total} · {locationLabel}
              </p>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-8 h-8 border border-cream/30 text-cream/85 flex items-center justify-center text-sm hover:border-cream hover:text-cream transition-colors"
              >
                ×
              </button>
            </div>

            {/* Középső kép + oldalsó nyilak */}
            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0 px-10 sm:px-14">
              {total > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevLightbox();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-0 sm:left-2 z-10 w-9 h-9 border border-cream/25 bg-[#2b2a29]/70 text-cream/85 flex items-center justify-center text-sm hover:border-cream hover:text-cream transition-colors"
                >
                  ←
                </button>
              )}

              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex items-center justify-center w-full h-full max-w-5xl max-h-[76vh]"
              >
                <img
                  src={activeImageUrl}
                  alt={activeCaption}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="max-w-full max-h-full w-auto h-auto object-contain shadow-2xl"
                />
              </div>

              {total > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextLightbox();
                  }}
                  aria-label="Next photo"
                  className="absolute right-0 sm:right-2 z-10 w-9 h-9 border border-cream/25 bg-[#2b2a29]/70 text-cream/85 flex items-center justify-center text-sm hover:border-cream hover:text-cream transition-colors"
                >
                  →
                </button>
              )}
            </div>

            {/* Alsó felirat */}
            <div
              className="text-center z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-editorial italic text-xl sm:text-2xl text-cream">
                {activeCaption}
              </p>
              <p className="mt-1.5 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-cream/55">
                Click outside or press ESC to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}