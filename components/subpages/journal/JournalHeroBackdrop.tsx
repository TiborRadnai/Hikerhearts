"use client";

import { motion } from "framer-motion";

const drawEase = [0.22, 1, 0.36, 1] as const;

export function JournalHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-105 overflow-hidden -z-10"
    >
      {/* Statikus, finom háttér-fényfolt */}
      <div className="absolute -top-24 right-[-6%] w-105 h-105 rounded-full blur-3xl opacity-35 bg-sage/20" />

      {/* Jobb oldali napló / füzet + ceruza vonalas SVG ikon kirajzolással */}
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
            {/* Nyitott napló / útikönyv oldalak */}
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
            {/* Gerinc vonal */}
            <motion.path
              d="M110 74V174"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.25, ease: drawEase }}
            />
            {/* Szövegsorok a bal és jobb oldalon */}
            <motion.path
              d="M48 92H88M48 110H82M48 128H88M132 92H172M132 110H166M132 128H172"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: drawEase }}
            />
            {/* Finom ív / tollvonás a lapok alatt */}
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
      </div>
    </div>
  );
}