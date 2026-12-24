import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { siteConfig } from '../data/config';
import { SectionHeading } from '../components/SectionHeading';
import { fadeUp, revealViewport } from '../hooks/useScrollReveal';

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Education"
          title="Academic timeline"
          description="These entries use clearly marked editable placeholders. Update them with your real degree, institution, graduation year, and coursework in frontend/src/data/config.js."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-violet-500/70 via-blue-500/50 to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {siteConfig.education.map((edu, index) => (
              <motion.article
                key={edu.id}
                variants={fadeUp}
                custom={index * 0.08}
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
                className="relative pl-14 sm:pl-20"
              >
                {/* Node icon */}
                <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/40 bg-white text-violet-600 shadow-md sm:h-12 sm:w-12 dark:bg-navy-900 dark:text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </span>

                <div className="glass-card glass-card-hover p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-600 dark:text-cyan-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {edu.description}
                  </p>

                  {edu.coursework?.length > 0 && (
                    <div className="mt-5 border-t border-slate-200 pt-4 dark:border-white/10">
                      <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                        <BookOpen className="h-3.5 w-3.5" />
                        Relevant Coursework
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
