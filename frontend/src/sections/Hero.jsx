import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  Download,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { siteConfig } from '../data/config';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { SocialLinks } from '../components/SocialLinks';

const CODE_LINES = [
  { num: '01', content: 'const developer = {' },
  { num: '02', content: `  name: "${siteConfig.brand.name}",`, accent: true },
  { num: '03', content: `  role: "${siteConfig.brand.title}",` },
  { num: '04', content: `  level: "${siteConfig.brand.experienceLevel}",` },
  { num: '05', content: '  stack: ["React", "Node", "Express",' },
  { num: '06', content: '          "MongoDB", "MySQL"],' },
  { num: '07', content: '  focus: "Clean & Modern Web Apps",' },
  { num: '08', content: '};' },
];

export function Hero({ onDownloadResume, onPlaceholderClick }) {
  const typedText = useTypingEffect(siteConfig.hero.typingRoles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      <div className="section-container grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left copy column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-700 backdrop-blur dark:text-violet-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {siteConfig.hero.badge}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            <span className="gradient-text">{siteConfig.hero.greeting}</span>
          </h1>

          <p className="mt-4 max-w-2xl font-display text-xl font-medium leading-snug text-slate-800 sm:text-2xl dark:text-slate-100">
            {siteConfig.hero.headline}
          </p>

          {/* Animated typing row */}
          <div className="mt-5 flex min-h-[2rem] items-center gap-2 font-mono text-sm text-violet-600 sm:text-base dark:text-cyan-300">
            <span className="select-none text-slate-400">&gt;</span>
            <span>{typedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-0.5 animate-pulse bg-violet-500 dark:bg-cyan-400"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {siteConfig.hero.intro}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <button type="button" onClick={onDownloadResume} className="btn-secondary">
              <Download className="h-4 w-4" />
              Download Resume
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:text-violet-600 dark:text-slate-200 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-6 dark:border-white/10">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Find me on
            </span>
            <SocialLinks
              socials={siteConfig.socials}
              onPlaceholderClick={onPlaceholderClick}
              size="sm"
            />
          </div>
        </motion.div>

        {/* Right developer visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          {/* Glow ring behind card */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-violet-600/30 via-indigo-500/20 to-cyan-400/30 blur-2xl"
          />

          <div className="animate-float glass-card overflow-hidden p-1.5">
            <div className="rounded-[14px] border border-slate-200/70 bg-slate-900/95 p-5 text-slate-100 dark:border-white/10 dark:bg-navy-950/90">
              {/* Window chrome */}
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                  <Terminal className="h-3 w-3 text-cyan-400" />
                  developer.config.js
                </div>
              </div>

              {/* Code lines */}
              <pre className="overflow-x-auto font-mono text-xs leading-6 sm:text-[13px]">
                <code>
                  {CODE_LINES.map((line) => (
                    <div key={line.num} className="flex gap-4">
                      <span className="select-none text-slate-500">{line.num}</span>
                      <span
                        className={
                          line.accent
                            ? 'bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text font-medium text-transparent'
                            : 'text-slate-200'
                        }
                      >
                        {line.content}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>

              {/* Footer badges */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-violet-300">
                    <Code2 className="h-3.5 w-3.5" />
                    Frontend
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-slate-300">
                    HTML · CSS · JS · React
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Backend &amp; DB
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-slate-300">
                    Node · Express · SQL/NoSQL
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
