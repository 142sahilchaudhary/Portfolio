import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Atom,
  BarChart3,
  Braces,
  Code2,
  Database,
  Film,
  GitBranch,
  Keyboard,
  Palette,
  PenTool,
  Route,
  Server,
  Table2,
} from 'lucide-react';
import { siteConfig } from '../data/config';
import { SectionHeading } from '../components/SectionHeading';

const SKILL_ICONS = {
  Code2,
  Palette,
  Braces,
  Atom,
  Server,
  Route,
  Database,
  Table2,
  GitBranch,
  BarChart3,
  PenTool,
  Film,
  Keyboard,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = siteConfig.skillCategories;
  const visibleCategories =
    selectedCategory === 'all'
      ? categories
      : categories.filter((category) => category.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, technologies & creative capabilities"
          description="Grouped by domain across frontend, backend, databases, tools, and complementary skills — presented honestly without fabricated proficiency scores."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap justify-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-600/25'
                : 'border border-slate-200 bg-white/75 text-slate-700 hover:border-violet-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-violet-400/50'
            }`}
          >
            All Categories
          </button>
          {categories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-600/25'
                    : 'border border-slate-200 bg-white/75 text-slate-700 hover:border-violet-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-violet-400/50'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Skills Category Cards */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`glass-card glass-card-hover p-6 sm:p-7 ${
                  category.skills.length >= 4 && selectedCategory === 'all'
                    ? 'md:col-span-2'
                    : ''
                }`}
              >
                <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-medium text-violet-700 dark:text-cyan-300">
                    {category.skills.length}{' '}
                    {category.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <div
                  className={`grid gap-3.5 ${
                    category.skills.length >= 4
                      ? 'sm:grid-cols-2 lg:grid-cols-4'
                      : category.skills.length === 2
                        ? 'sm:grid-cols-2'
                        : 'sm:grid-cols-1'
                  }`}
                >
                  {category.skills.map((skill) => {
                    const Icon = SKILL_ICONS[skill.icon] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className="group flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-all duration-200 hover:border-violet-400/60 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-400/50 dark:hover:bg-white/[0.07]"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-violet-600 transition-transform duration-200 group-hover:scale-105 dark:text-cyan-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900 dark:text-white">
                            {skill.name}
                          </p>
                          <p className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {skill.tag}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
