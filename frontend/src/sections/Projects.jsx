import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { getValidProjectUrl, projectsData } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { fadeUp, revealViewport, staggerContainer } from '../hooks/useScrollReveal';

export function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Projects Showcase"
          title="Selected builds & engineering concepts"
          description="All project entries are managed from frontend/src/data/projects.js. Live Demo and GitHub links use safe placeholders until you add your real repository and deployment URLs."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {projectsData.map((project, idx) => {
            const validLiveUrl = getValidProjectUrl(project.liveUrl);
            const validGithubUrl = getValidProjectUrl(project.githubUrl);

            return (
            <motion.article
              key={project.id}
              variants={fadeUp}
              custom={idx * 0.08}
              className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden"
            >
              {/* Preview image */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect details for ${project.title}`}
                className="relative aspect-video w-full overflow-hidden bg-navy-950 text-left focus-visible:outline-none"
              >
                <img
                  src={project.image}
                  alt={`${project.title} preview mockup`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-75 transition-opacity group-hover:opacity-60" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-white/20 bg-slate-950/65 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-300 backdrop-blur">
                    {project.category}
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 backdrop-blur transition-transform group-hover:translate-x-0.5">
                  Details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <span className="shrink-0 rounded-md bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-700 dark:text-violet-300">
                    {project.status}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
                  {validLiveUrl ? (
                    <a
                      href={validLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-3 py-2.5 text-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      aria-label={`Live Demo for ${project.title} — Coming Soon`}
                      title={`Live Demo for ${project.title} — Coming Soon`}
                      className="btn-primary cursor-not-allowed px-3 py-2.5 text-xs opacity-55 hover:translate-y-0 hover:shadow-none"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Coming Soon
                    </button>
                  )}

                  {validGithubUrl ? (
                    <a
                      href={validGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary px-3 py-2.5 text-xs"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      aria-label={`GitHub repository for ${project.title} — Coming Soon`}
                      title={`GitHub repository for ${project.title} — Coming Soon`}
                      className="btn-secondary cursor-not-allowed px-3 py-2.5 text-xs opacity-55 hover:translate-y-0 hover:border-slate-300 dark:hover:border-white/15 dark:hover:bg-white/5"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
