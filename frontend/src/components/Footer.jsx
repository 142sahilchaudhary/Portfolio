import React from 'react';
import { siteConfig } from '../data/config';
import { SocialLinks } from './SocialLinks';

export function Footer({ onPlaceholderClick }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-lg dark:border-white/10 dark:bg-navy-950/60">
      <div className="section-container py-12">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 font-display text-sm font-bold text-white shadow-md">
                {siteConfig.brand.initials}
              </span>
              <div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {siteConfig.brand.name}
                </p>
                <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
                  {siteConfig.brand.title}
                </p>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {siteConfig.footer.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Connect
            </h3>
            <SocialLinks
              socials={siteConfig.socials}
              onPlaceholderClick={onPlaceholderClick}
              size="sm"
              className="mt-4"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-white/10 dark:text-slate-400">
          <p>
            &copy; {year} {siteConfig.footer.copyrightName}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with React, Vite, Tailwind CSS &amp; Express.js
          </p>
        </div>
      </div>
    </footer>
  );
}
