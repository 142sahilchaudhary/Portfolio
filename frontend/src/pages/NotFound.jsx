import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { siteConfig } from '../data/config';
import { ThemeToggle } from '../components/ThemeToggle';

export function NotFound({ isDark, onToggleTheme }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="absolute right-6 top-6">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card max-w-lg p-8 sm:p-12"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono text-6xl font-bold tracking-tight gradient-text sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The page you are looking for doesn&apos;t exist or may have been moved. Head back to{' '}
          {siteConfig.brand.name}&apos;s portfolio to explore projects and skills.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </motion.div>
    </div>
  );
}
