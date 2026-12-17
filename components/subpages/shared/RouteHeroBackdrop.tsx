"use client";

import { motion } from "framer-motion";
import type { RouteCardVariant } from "./RouteGuideCard";

interface RouteHeroBackdropProps {
  variant: RouteCardVariant;
}

const drawEase = [0.22, 1, 0.36, 1] as const;

export function RouteHeroBackdrop({ variant }: RouteHeroBackdropProps) {
  const isHiking = variant === "hiking";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-105 overflow-hidden -z-10"
    >
      {/* Statikus, finom háttér-fényfolt (nincs végtelen animáció) */}
      <div
        className={`absolute -top-24 right-[-6%] w-105 h-105 rounded-full blur-3xl opacity-35 ${
          isHiking ? "bg-sage/25" : "bg-sand/55"
        }`}
      />

      {/* Jobb oldali témához illő vonalas SVG ikon kirajzolással */}
      <div className="max-w-7xl mx-auto relative h-full px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="hidden md:block absolute right-8 lg:right-16 top-6">
          {isHiking ? (
            <svg
              width="220"
              height="220"
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-sage-dark/20"
            >
              {/* Hegyvonalak */}
              <motion.path
                d="M24 166L78 82L116 134L146 98L196 166H24Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: drawEase }}
              />
              {/* Nap / irányjelző kör */}
              <motion.circle
                cx="162"
                cy="58"
                r="14"
                stroke="currentColor"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.35, ease: drawEase }}
              />
              {/* Kis túrázó sziluett */}
              <motion.g
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7, ease: drawEase }}
              >
                <circle cx="98" cy="144" r="3.5" />
                <path d="M98 148L95 162" />
                <path d="M97 152L104 156L106 166" />
                <path d="M96 156L90 165" />
              </motion.g>
              {/* Ösvény vonal */}
              <motion.path
                d="M14 184C56 176 92 192 134 180C162 172 188 182 206 178"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.3, ease: drawEase }}
              />
            </svg>
          ) : (
            <svg
              width="220"
              height="220"
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-ink/15"
            >
              {/* Városi épületek */}
              <motion.path
                d="M32 168V98H68V168M68 168V72H112V168M112 168V112H144V168M144 168V84H188V168M20 168H200"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.9, ease: drawEase }}
              />
              {/* Apró ablakok */}
              <motion.path
                d="M44 114H56M44 130H56M82 88H98M82 104H98M82 120H98M156 100H176M156 116H176M156 132H176"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.6, ease: drawEase }}
              />
              {/* Térkép jelölő (pin) */}
              <motion.g
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.75, ease: drawEase }}
              >
                <path
                  d="M128 58C128 49.7157 121.284 43 113 43C104.716 43 98 49.7157 98 58C98 69.25 113 84 113 84C113 84 128 69.25 128 58Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle cx="113" cy="58" r="4" stroke="currentColor" strokeWidth="1.5" />
              </motion.g>
              {/* Utca vonal */}
              <motion.path
                d="M14 184C64 180 120 188 206 180"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.9, delay: 0.35, ease: drawEase }}
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}