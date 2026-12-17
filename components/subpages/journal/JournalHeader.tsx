"use client";

import { motion } from "framer-motion";

interface JournalHeaderProps {
  eyebrow: string;
  title: string;
  watermark: string;
  description: string;
  accent?: "default" | "sage" | "sand";
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;
const drawEase = [0.22, 1, 0.36, 1] as const;

export function JournalHeader({
  eyebrow,
  title,
  watermark,
  description,
  accent = "default",
}: JournalHeaderProps) {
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

      {/* Journal hero ikon kirajzolással (csak az alap/journal nézeten) */}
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
            <motion.path
              d="M110 74C88 60 56 58 30 66V166C56 158 88 160 110 174C132 160 164 158 190 166V66C164 58 132 60 110 74Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.9, ease: drawEase }}
            />
            <motion.path
              d="M110 74V174"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.25, ease: drawEase }}
            />
            <motion.path
              d="M48 92H88M48 110H82M48 128H88M132 92H172M132 110H166M132 128H172"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: drawEase }}
            />
            <motion.path
              d="M24 186C72 178 148 190 196 182"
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