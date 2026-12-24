import React from 'react';

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70 dark:opacity-100" />

      {/* Radial vignette to anchor depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,rgba(248,250,252,0.85)_75%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.18)_0%,rgba(5,7,14,0.92)_75%)]" />

      {/* Animated ambient gradient orbs */}
      <div className="animate-pulse-slow absolute -left-32 top-[-10rem] h-[30rem] w-[30rem] rounded-full bg-violet-500/20 blur-[110px] dark:bg-violet-600/20" />
      <div
        className="animate-pulse-slow absolute -right-32 top-[12rem] h-[28rem] w-[28rem] rounded-full bg-blue-500/20 blur-[110px] dark:bg-blue-600/18"
        style={{ animationDelay: '3s' }}
      />
      <div
        className="animate-pulse-slow absolute bottom-[-8rem] left-1/2 h-[26rem] w-[38rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[120px] dark:bg-indigo-600/15"
        style={{ animationDelay: '5s' }}
      />
    </div>
  );
}
