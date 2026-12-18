"use client";

import { motion } from "framer-motion";

const drawEase = [0.22, 1, 0.36, 1] as const;

export function DestinationsHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-105 overflow-hidden -z-10"
    >
      {/* Statikus, finom háttér-fényfolt */}
      <div className="absolute -top-24 right-[-6%] w-105 h-105 rounded-full blur-3xl opacity-35 bg-sand/45" />

      {/* Jobb oldali atlasz / földgömb vonalas SVG ikon kirajzolással */}
      <div className="max-w-7xl mx-auto relative h-full px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="hidden md:block absolute right-8 lg:right-16 top-6">
          <svg
            width="220"
            height="220"
            viewBox="0 0 220 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-ink/15"
          >
            {/* Földgömb kör */}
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
            {/* Hosszúsági ellipszis */}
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
            {/* Egyenlítő */}
            <motion.path
              d="M48 112H172"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, delay: 0.3, ease: drawEase }}
            />
            {/* Szélességi ívek */}
            <motion.path
              d="M58 82C88 92 132 92 162 82M58 142C88 132 132 132 162 142"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.4, ease: drawEase }}
            />
            {/* Szaggatott útvonal */}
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
      </div>
    </div>
  );
}