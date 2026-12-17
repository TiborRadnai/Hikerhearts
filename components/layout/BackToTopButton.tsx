"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

// Lendületes gyorsulás az elején, hosszan elnyújtott, puha lassulás a végén
function easeInOutDecel(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;

  if (t < 0.42) {
    // Gyorsulás az első ~42%-ban
    const p = t / 0.42;
    return 0.42 * (p * p * p);
  }

  // Hosszan elnyújtott lassulás a fennmaradó ~58%-ban
  const p = (t - 0.42) / 0.58;
  const decel = 1 - Math.pow(1 - p, 4);
  return 0.42 + 0.58 * decel;
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const rafIdRef = useRef<number | null>(null);

  const stopAnimation = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 450);
    };

    const syncLightboxState = () => {
      setLightboxOpen(
        Boolean(document.querySelector('[data-lightbox-open="true"]'))
      );
    };

    handleScroll();
    syncLightboxState();

    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new MutationObserver(syncLightboxState);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      stopAnimation();
    };
  }, []);

  useEffect(() => {
    if (lightboxOpen) {
      stopAnimation();
    }
  }, [lightboxOpen]);

  const scrollToTop = () => {
    stopAnimation();

    const startY = window.scrollY;
    if (startY <= 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    // Kicsit több időt hagyunk a finom kifutásra
    const duration = Math.min(1850, Math.max(950, startY * 0.62));
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / duration);
      const easedProgress = easeInOutDecel(rawProgress);

      const nextY = startY * (1 - easedProgress);
      window.scrollTo({ top: Math.max(0, nextY), behavior: "auto" });

      if (rawProgress < 1) {
        rafIdRef.current = requestAnimationFrame(step);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = requestAnimationFrame(step);
  };

  const shouldShow = visible && !lightboxOpen;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {shouldShow && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4, ease: easeEditorial }}
            className="fixed bottom-12 right-5 sm:right-8 lg:right-12 z-95 px-3.5 py-2 rounded-xs border border-ink/15 bg-cream/85 backdrop-blur-sm text-[10px] uppercase tracking-[0.22em] text-ink/80 hover:text-ink hover:border-sage-dark/45 hover:bg-sage/20 transition-colors cursor-pointer"
          >
            ↑ Top
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}