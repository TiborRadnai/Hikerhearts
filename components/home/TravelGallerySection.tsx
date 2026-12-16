"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useTransform,
} from "framer-motion";
import type { Post } from "@/types/sanity";
import { urlFor } from "@/sanity/lib/image";

interface TravelGallerySectionProps {
  posts: Post[];
}

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  altText: string;
  thumbUrl: string;
  fullUrl: string;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function TravelGallerySection({ posts }: TravelGallerySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [stripOffset, setStripOffset] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const watermarkShiftX = useTransform(scrollYProgress, [0, 1], [-48, 48]);

  const allItems: GalleryItem[] = useMemo(() => {
    return posts
      .filter((p) => p.mainImage?.asset)
      .map((p) => ({
        id: p._id,
        title: p.title,
        caption:
          p.destination?.title ||
          (p.category === "city-walks" ? "City Walk" : "Hiking"),
        altText: p.mainImage?.alt?.trim() || p.title,
        thumbUrl: urlFor(p.mainImage!).width(1000).height(800).fit("crop").url(),
        fullUrl: urlFor(p.mainImage!).width(2400).quality(92).url(),
      }));
  }, [posts]);

  const visibleFour = useMemo(() => {
    if (!allItems.length) return [];
    const count = 4;
    const result: { item: GalleryItem; lightboxIdx: number }[] = [];

    for (let i = 0; i < count; i++) {
      const idx = (stripOffset + i) % allItems.length;
      result.push({
        item: allItems[idx],
        lightboxIdx: idx,
      });
    }

    return result;
  }, [allItems, stripOffset]);

  const handleStripPrev = () => {
    if (!allItems.length) return;
    setStripOffset((prev) => (prev - 1 + allItems.length) % allItems.length);
  };

  const handleStripNext = () => {
    if (!allItems.length) return;
    setStripOffset((prev) => (prev + 1) % allItems.length);
  };

  const openLightbox = (index: number) => {
    setIsZoomed(false);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setIsZoomed(false);
    setLightboxIndex(null);
  }, []);

  const handleLightboxPrev = useCallback(() => {
    if (!allItems.length) return;
    setIsZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + allItems.length) % allItems.length
    );
  }, [allItems.length]);

  const handleLightboxNext = useCallback(() => {
    if (!allItems.length) return;
    setIsZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % allItems.length
    );
  }, [allItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") handleLightboxPrev();
      if (e.key === "ArrowRight") handleLightboxNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, handleLightboxPrev, handleLightboxNext]);

  if (!allItems.length) return null;

  const activeLightboxItem =
    lightboxIndex !== null ? allItems[lightboxIndex] : null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative w-full overflow-x-clip bg-sand/25 border-t border-ink/[0.06] px-4 sm:px-8 lg:px-12 xl:px-16 py-24 sm:py-32"
      >
        {/* Hatalmas háttér shadow / secondary vízjel + óriás főcím */}
        <div className="relative text-center mb-14 sm:mb-16">
          <motion.span
            style={{ x: watermarkShiftX }}
            aria-hidden="true"
            className="pointer-events-none select-none font-editorial italic text-7xl sm:text-9xl lg:text-[150px] xl:text-[184px] leading-[0.88] text-ink/[0.05] whitespace-nowrap block -mb-9 sm:-mb-14 lg:-mb-20 xl:-mb-24"
          >
            World&apos;s discover
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: easeEditorial }}
            className="relative z-10 font-editorial italic text-5xl sm:text-7xl lg:text-8xl xl:text-[104px] leading-[0.98] text-ink font-normal tracking-tight"
          >
            Travel Gallery
          </motion.h2>

          <p className="relative z-10 mt-3 text-[11px] uppercase tracking-[0.28em] text-sage-dark font-medium">
            Join The Highlights
          </p>
        </div>

        {/* 4 nagyobb, összeérő (gap-0) kép */}
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden shadow-xs">
            {visibleFour.map(({ item, lightboxIdx }, idx) => (
              <button
                key={`${item.id}-${stripOffset}-${idx}`}
                type="button"
                onClick={() => openLightbox(lightboxIdx)}
                aria-label={`Open photo: ${item.altText}`}
                className="group relative block aspect-[5/4] lg:aspect-[4/3.6] w-full overflow-hidden bg-cream-dark text-left cursor-zoom-in focus:outline-none"
              >
                <Image
                  src={item.thumbUrl}
                  alt={item.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-300"
                />

                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="bg-cream/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ink truncate">
                    {item.caption}
                  </span>
                  <span className="w-7 h-7 bg-cream/95 text-ink text-xs flex items-center justify-center shrink-0">
                    +
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Lapozó vezérlők */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
              Click any photo to enlarge · {allItems.length} photos in archive
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleStripPrev}
                aria-label="Previous gallery photos"
                className="w-10 h-10 border border-ink/20 bg-cream text-ink text-sm flex items-center justify-center hover:border-ink hover:bg-sand/50 transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleStripNext}
                aria-label="Next gallery photos"
                className="w-10 h-10 border border-ink/20 bg-cream text-ink text-sm flex items-center justify-center hover:border-ink hover:bg-sand/50 transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Lightbox: az összes kép végiglapozható, alt szöveg alatta, full méretű nagyítás, félrekattintásra zár */}
        <AnimatePresence>
          {activeLightboxItem && lightboxIndex !== null && (
            <motion.div
              key="gallery-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeLightbox}
              role="dialog"
              aria-modal="true"
              aria-label={activeLightboxItem.altText}
              className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-xs flex flex-col justify-between p-4 sm:p-8"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative z-20 flex items-center justify-between gap-4 text-cream"
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-cream/80">
                  {lightboxIndex + 1} / {allItems.length} ·{" "}
                  {activeLightboxItem.caption}
                </span>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsZoomed((z) => !z)}
                    className="px-3.5 py-2 border border-cream/30 bg-ink/60 text-cream text-[10px] sm:text-[11px] uppercase tracking-[0.2em] hover:border-cream hover:bg-cream hover:text-ink transition-colors cursor-pointer"
                  >
                    {isZoomed ? "Fit to Screen" : "Full Size 100%"}
                  </button>

                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="w-10 h-10 border border-cream/30 bg-ink/60 text-cream text-base flex items-center justify-center hover:border-cream hover:bg-cream hover:text-ink transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div
                onClick={closeLightbox}
                className={`relative flex-1 my-4 flex items-center justify-center ${
                  isZoomed ? "overflow-auto items-start" : "overflow-hidden"
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLightboxPrev();
                  }}
                  aria-label="Previous photo"
                  className="fixed left-3 sm:left-7 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 border border-cream/30 bg-ink/70 text-cream text-base flex items-center justify-center hover:border-cream hover:bg-cream hover:text-ink transition-colors cursor-pointer"
                >
                  ←
                </button>

                <motion.div
                  key={`${activeLightboxItem.id}-${lightboxIndex}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: easeEditorial }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed((z) => !z);
                  }}
                  className={
                    isZoomed
                      ? "relative cursor-zoom-out my-auto mx-auto"
                      : "relative flex items-center justify-center max-w-[90vw] max-h-[72vh] cursor-zoom-in"
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeLightboxItem.fullUrl}
                    alt={activeLightboxItem.altText}
                    className={
                      isZoomed
                        ? "w-auto h-auto max-w-none max-h-none shadow-2xl select-none"
                        : "max-w-[90vw] max-h-[72vh] w-auto h-auto object-contain shadow-2xl select-none"
                    }
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLightboxNext();
                  }}
                  aria-label="Next photo"
                  className="fixed right-3 sm:right-7 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 border border-cream/30 bg-ink/70 text-cream text-base flex items-center justify-center hover:border-cream hover:bg-cream hover:text-ink transition-colors cursor-pointer"
                >
                  →
                </button>
              </div>

              <div
                onClick={(e) => e.stopPropagation()}
                className="relative z-20 text-center max-w-2xl mx-auto pt-2"
              >
                <p className="font-editorial italic text-lg sm:text-2xl text-cream leading-snug">
                  {activeLightboxItem.altText}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-cream/55">
                  Click image to toggle full size · Click outside or press ESC to close
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}