"use client";

import { motion } from "framer-motion";

interface DestinationsHeaderProps {
  eyebrow?: string;
  title?: string;
  watermark?: string;
  description?: string;
  accent?: "default" | "sage" | "sand";
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;
const drawEase = [0.22, 1, 0.36, 1] as const;

export function DestinationsHeader({
  eyebrow = "World Atlas & Routes",
  title = "Destinations",
  watermark = "Atlas",
  description = "Quiet ridges, coastal trails, and city walks mapped by place — select a marker to jump into stories, routes, or galleries.",
  accent = "default",
}: DestinationsHeaderProps) {
  const accentClasses =
    accent === "sage"
      ? {
          box: "bg-sage/20 border-sage-dark/15",
          line: "bg-sage-dark/60",
          eyebrow: "text-sage-dark",
        }
      : accent === "sand"
        ? {
            box: "bg-sand/45 border-ink/8",
            line: "bg-ink/35",
            eyebrow: "text-ink/70",
          }
        : {
            box: "bg-sand/30 border-ink/8",
            line: "bg-sage-dark/50",
            eyebrow: "text-sage-dark",
          };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: easeEditorial }}
      className={`relative w-full max-w-7xl mx-auto overflow-hidden border px-7 sm:px-12 lg:px-16 py-14 sm:py-20 ${accentClasses.box}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-editorial italic text-7xl sm:text-9xl lg:text-[140px] leading-none text-ink/4 absolute -bottom-4 right-6 whitespace-nowrap"
      >
        {watermark}
      </span>

      {/* Destinations hero ikon kirajzolással (csak az alap nézeten) */}
      {accent === "default" && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:flex items-center justify-center absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 z-0"
        >
          <svg
            width="196"
            height="196"
            viewBox="0 0 220 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-ink/15"
          >
            <motion.circle
              cx="110"
              cy="112"
              r="62"
              stroke="currentColor"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: drawEase }}
            />
            <motion.ellipse
              cx="110"
              cy="112"
              rx="29"
              ry="62"
              stroke="currentColor"
              strokeWidth="1.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.2, ease: drawEase }}
            />
            <motion.path
              d="M48 112H172"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, delay: 0.3, ease: drawEase }}
            />
            <motion.path
              d="M58 82C88 92 132 92 162 82M58 142C88 132 132 132 162 142"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.4, ease: drawEase }}
            />
            <motion.path
              d="M32 178C78 170 142 184 190 174"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.9, delay: 0.35, ease: drawEase }}
            />
          </svg>
        </div>
      )}

      <div className="relative z-10 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className={`h-px w-8 ${accentClasses.line}`} />
          <p
            className={`text-[11px] uppercase tracking-[0.26em] font-medium ${accentClasses.eyebrow}`}
          >
            {eyebrow}
          </p>
        </div>

        <h1 className="mt-4 font-editorial italic text-5xl sm:text-6xl lg:text-[72px] leading-[0.98] text-ink font-normal tracking-tight">
          {title}
        </h1>

        <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ink/75 max-w-xl">
          {description}
        </p>
      </div>
    </motion.section>
  );
}