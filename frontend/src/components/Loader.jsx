import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/config';

export function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-50 dark:bg-obsidian"
          role="status"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-20 w-20 items-center justify-center"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-violet-500 border-r-cyan-400"
            />
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 font-display text-2xl font-bold tracking-tight gradient-text backdrop-blur">
              {siteConfig.brand.initials}
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.35 }}
            className="mt-5 font-mono text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400"
          >
            {siteConfig.brand.name}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
