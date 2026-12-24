import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { getValidProjectUrl } from '../data/projects';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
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
  }, [project, onClose]);

  const validLiveUrl = project ? getValidProjectUrl(project.liveUrl) : '';
  const validGithubUrl = project ? getValidProjectUrl(project.githubUrl) : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-navy-900"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-slate-900/70 text-white backdrop-blur transition-colors hover:bg-slate-900"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-video w-full overflow-hidden bg-navy-950">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-violet-400/40 bg-violet-600/80 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/20 bg-slate-950/70 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur">
                  {project.status}
                </span>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.longDescription || project.description}
                </p>
              </div>

              {project.highlights?.length > 0 && (
                <div>
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-cyan-400">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500 dark:text-violet-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-cyan-400">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
                {validLiveUrl ? (
                  <a
                    href={validLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={`Live Demo for ${project.title} — Coming Soon`}
                    className="btn-primary cursor-not-allowed opacity-55 hover:translate-y-0 hover:shadow-none"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo · Coming Soon
                  </button>
                )}

                {validGithubUrl ? (
                  <a
                    href={validGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={`GitHub repository for ${project.title} — Coming Soon`}
                    className="btn-secondary cursor-not-allowed opacity-55 hover:translate-y-0 hover:border-slate-300 dark:hover:border-white/15 dark:hover:bg-white/5"
                  >
                    <Github className="h-4 w-4" />
                    GitHub · Coming Soon
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
