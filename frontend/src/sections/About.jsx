import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Rocket, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/config';
import { SectionHeading } from '../components/SectionHeading';
import { fadeUp, revealViewport, staggerContainer } from '../hooks/useScrollReveal';

const HIGHLIGHT_ICONS = {
  journey: Compass,
  interests: Cpu,
  goals: Rocket,
  strengths: ShieldCheck,
};

export function About() {
  const { about, brand } = siteConfig;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.heading}
          description={about.lead}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative glass card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="glass-card flex flex-col justify-between p-7 sm:p-9 lg:col-span-5"
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 font-display text-lg font-bold text-white shadow-lg shadow-violet-600/25">
                  {brand.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {brand.name}
                  </h3>
                  <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
                    {brand.title} · {brand.experienceLevel}
                  </p>
                </div>
              </div>

              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-7 text-slate-600 sm:text-[15px] dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
              <div className="rounded-xl bg-slate-100/80 p-3.5 dark:bg-white/[0.04]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Role Focus
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  Full Stack Web
                </p>
              </div>
              <div className="rounded-xl bg-slate-100/80 p-3.5 dark:bg-white/[0.04]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Experience
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {brand.experienceLevel}
                </p>
              </div>
            </div>
          </motion.div>

          {/* 4 highlight cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="grid gap-5 sm:grid-cols-2 lg:col-span-7"
          >
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.id] || Compass;
              return (
                <motion.article
                  key={item.id}
                  variants={fadeUp}
                  custom={idx * 0.05}
                  className="glass-card glass-card-hover flex flex-col gap-4 p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
