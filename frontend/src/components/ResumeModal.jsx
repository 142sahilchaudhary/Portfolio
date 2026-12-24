import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Info, X } from 'lucide-react';
import { siteConfig } from '../data/config';

export function ResumeModal({ isOpen, hasPdf, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-navy-900"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-white/10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {siteConfig.brand.name} — Resume Preview
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {hasPdf
                      ? 'Showing uploaded PDF resume'
                      : 'Structured preview — add your PDF later'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {hasPdf && (
                  <a
                    href={siteConfig.resume.fileUrl}
                    download={siteConfig.resume.downloadFilename}
                    className="btn-primary hidden px-4 py-2 text-xs sm:inline-flex"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {hasPdf ? (
              <div className="h-[72vh] w-full bg-slate-100 dark:bg-navy-950">
                <iframe
                  title={`${siteConfig.brand.name} Resume PDF`}
                  src={siteConfig.resume.fileUrl}
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="overflow-y-auto p-6 sm:p-8">
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-sm text-slate-700 dark:text-slate-200">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <p className="leading-relaxed">
                    No PDF resume has been uploaded yet. Whenever you&apos;re ready, save
                    your PDF as{' '}
                    <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">
                      frontend/public/resume.pdf
                    </code>{' '}
                    and the <strong>View</strong> and <strong>Download</strong> buttons will
                    automatically serve it.
                  </p>
                </div>

                <div className="space-y-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 dark:border-white/10 dark:bg-navy-950/60">
                  <div className="border-b border-slate-200 pb-4 dark:border-white/10">
                    <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {siteConfig.brand.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-300">
                      {siteConfig.brand.title} · {siteConfig.brand.experienceLevel}
                    </p>
                  </div>

                  <div>
                    <h5 className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Professional Summary
                    </h5>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {siteConfig.resume.summary}
                    </p>
                  </div>

                  <div>
                    <h5 className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Core Skills
                    </h5>
                    <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {siteConfig.resume.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Education (Editable Placeholders)
                    </h5>
                    {siteConfig.education.map((edu) => (
                      <div key={edu.id} className="mb-3 last:mb-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {edu.institution} · {edu.period}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
