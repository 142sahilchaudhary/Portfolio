import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, revealViewport } from '../hooks/useScrollReveal';

export function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignClass =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      className={`mb-12 flex max-w-2xl flex-col gap-3 sm:mb-14 ${alignClass}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-cyan-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {description}
        </p>
      )}
    </motion.div>
  );
}
