"use client";

import { motion, MotionConfig, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-3.5 inset-x-4 sm:inset-x-8 lg:inset-x-12 z-100 rounded-xs border border-ink/9 bg-cream/35 p-0.5 backdrop-blur-[1px]"
      >
        <div className="h-0.75 w-full overflow-hidden rounded-[1px] bg-ink/5">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
            className="h-full w-full bg-sage-dark"
          />
        </div>
      </div>
    </MotionConfig>
  );
}