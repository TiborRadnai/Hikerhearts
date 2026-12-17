"use client";

import { motion } from "framer-motion";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function AboutContactNote() {
  return (
    <section className="w-full max-w-6xl mx-auto py-16 lg:py-24 border-t border-ink/12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7, ease: easeEditorial }}
        className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end"
      >
        <div className="md:col-span-7">
          <p className="text-[10px] uppercase tracking-[0.28em] text-muted">
            Get in touch
          </p>
          <h2 className="mt-3 font-editorial italic text-3xl sm:text-4xl leading-[1.1] text-ink font-normal">
            Questions about a trail, a route, or just want to say hello?
          </h2>
        </div>

        <div className="md:col-span-5 md:border-l md:border-ink/12 md:pl-8 flex flex-col gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted mb-1">
              Email
            </p>
            <a
              href="mailto:info@hikerhearts.com"
              className="font-editorial italic text-lg text-ink hover:text-sage-dark border-b border-ink/20 hover:border-sage-dark pb-0.5 transition-colors"
            >
              info@hikerhearts.com
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted mb-1">
              Instagram
            </p>
            <a
              href="https://www.instagram.com/hikerhearts/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-editorial italic text-lg text-ink hover:text-sage-dark border-b border-ink/20 hover:border-sage-dark pb-0.5 transition-colors"
            >
              @hikerhearts
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}