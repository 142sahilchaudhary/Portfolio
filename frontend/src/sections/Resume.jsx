import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, Eye, FileText } from 'lucide-react';
import { siteConfig } from '../data/config';
import { SectionHeading } from '../components/SectionHeading';
import { fadeUp, revealViewport } from '../hooks/useScrollReveal';

export function Resume({ hasPdf, onViewResume, onDownloadResume }) {
  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum vitae & summary"
          description="Review a quick summary of my skills or attach your final PDF resume at any time by placing resume.pdf inside frontend/public/."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="glass-card relative overflow-hidden p-7 sm:p-10"
        >
          {/* Decorative corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-br from-violet-600/20 to-cyan-500/20 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md shadow-violet-600/25">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {siteConfig.brand.name} — {siteConfig.brand.title}
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {hasPdf
                      ? 'PDF attached at /resume.pdf'
                      : 'PDF pending — add frontend/public/resume.pdf anytime'}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-7 text-slate-600 sm:text-[15px] dark:text-slate-300">
                {siteConfig.resume.summary}
              </p>

              <ul className="grid gap-2.5 sm:grid-cols-2">
                {siteConfig.resume.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500 dark:text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-4 lg:items-stretch">
              <button
                type="button"
                onClick={onDownloadResume}
                className="btn-primary w-full py-3.5"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
              <button
                type="button"
                onClick={onViewResume}
                className="btn-secondary w-full py-3.5"
              >
                <Eye className="h-4 w-4" />
                View Resume
              </button>
              <p className="text-center font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {hasPdf
                  ? `File: ${siteConfig.resume.downloadFilename}`
                  : 'Drop your PDF into frontend/public/resume.pdf to enable direct PDF download.'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
