"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import Link from "next/link";

interface FooterProps {
  youtubeUrl?: string;
  instagramUrl?: string;
}

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function Footer({ youtubeUrl, instagramUrl }: FooterProps) {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <footer className="mt-auto border-t border-ink/12 bg-cream-dark/55 px-6 sm:px-10 lg:px-16 xl:px-24 pt-14 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: "some" }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="max-w-6xl mx-auto"
        >
          {/* Felső szerkesztői zóna */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ink/10 items-start">
            {/* Bal oldal: név + csendes magazin-sor */}
            <div className="md:col-span-6">
              <Link
                href="/"
                className="font-editorial italic text-4xl sm:text-[42px] leading-none text-ink tracking-tight inline-block"
              >
                HikerHearts
              </Link>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted max-w-md">
                Slow trail notes, city walks, and unhurried travel stories—kept
                in one quiet corner beyond the feed.
              </p>
            </div>

            {/* Jobb oldal: áttekinthető szerkesztői navigáció */}
            <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 md:justify-items-end text-left">
              <div className="w-full">
                <p className="text-[10px] uppercase tracking-[0.26em] text-sage-dark font-medium">
                  Journal
                </p>
                <ul className="mt-3.5 space-y-2.5 text-xs uppercase tracking-[0.18em] text-ink/80">
                  <li>
                    <Link href="/journal" className="hover:text-ink transition-colors">
                      All Stories
                    </Link>
                  </li>
                  <li>
                    <Link href="/hiking" className="hover:text-ink transition-colors">
                      Hiking
                    </Link>
                  </li>
                  <li>
                    <Link href="/city-walks" className="hover:text-ink transition-colors">
                      City Walks
                    </Link>
                  </li>
                  <li>
                    <Link href="/destinations" className="hover:text-ink transition-colors">
                      Destinations
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="w-full">
                <p className="text-[10px] uppercase tracking-[0.26em] text-sage-dark font-medium">
                  Notes
                </p>
                <ul className="mt-3.5 space-y-2.5 text-xs uppercase tracking-[0.18em] text-ink/80">
                  <li>
                    <Link
                      href="/about"
                      className="hover:text-ink transition-colors"
                    >
                      About
                    </Link>
                  </li>
                </ul>
              </div>

              {(youtubeUrl || instagramUrl) && (
                <div className="w-full">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-sage-dark font-medium">
                    Elsewhere
                  </p>
                  <ul className="mt-3.5 space-y-2.5 text-xs uppercase tracking-[0.18em] text-ink/80">
                    {instagramUrl && (
                      <li>
                        <a
                          href={instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-ink transition-colors"
                        >
                          Instagram ↗
                        </a>
                      </li>
                    )}
                    {youtubeUrl && (
                      <li>
                        <a
                          href={youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-ink transition-colors"
                        >
                          YouTube ↗
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Alsó lezáró sor */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
            <p>
              © {year} HikerHearts. Trails, city walks &amp; travel stories.
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted/80">
              Field Journal Edition
            </p>
          </div>
        </motion.div>
      </footer>
    </MotionConfig>
  );
}