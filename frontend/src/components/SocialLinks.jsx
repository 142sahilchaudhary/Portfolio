import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  twitter: Twitter,
};

export function SocialLinks({ socials, onPlaceholderClick, className = '', size = 'md' }) {
  const sizeClass = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';
  const iconClass = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]';

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map((social) => {
        const Icon = ICON_MAP[social.id] || Mail;
        const hasUrl = Boolean(social.url && social.url.trim());

        if (hasUrl) {
          const isExternal = social.url.startsWith('http');
          return (
            <a
              key={social.id}
              href={social.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
              title={social.label}
              className={`inline-flex ${sizeClass} items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-violet-400/60 dark:hover:bg-violet-500/10 dark:hover:text-white`}
            >
              <Icon className={iconClass} />
            </a>
          );
        }

        return (
          <button
            key={social.id}
            type="button"
            onClick={() =>
              onPlaceholderClick?.(
                `${social.label} link is a placeholder. Add your real URL in frontend/src/data/config.js.`
              )
            }
            aria-label={`${social.label} (placeholder link)`}
            title={social.handle || `Add ${social.label} URL in config.js`}
            className={`inline-flex ${sizeClass} items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/60 text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:border-violet-400/60 dark:hover:text-violet-200`}
          >
            <Icon className={iconClass} />
          </button>
        );
      })}
    </div>
  );
}
