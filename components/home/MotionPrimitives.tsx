"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  className = "",
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FloatingBlobProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  offsetY?: number;
}

export function FloatingBlob({
  children,
  className = "",
  duration = 11,
  offsetY = 12,
}: FloatingBlobProps) {
  return (
    <motion.div
      animate={{
        y: [-offsetY, offsetY, -offsetY],
        rotate: [-1.5, 2, -1.5],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}