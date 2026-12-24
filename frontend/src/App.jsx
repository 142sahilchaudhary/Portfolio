import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { siteConfig } from './data/config';
import { useTheme } from './hooks/useTheme';
import { BackgroundEffects } from './components/BackgroundEffects';
import { CustomCursor } from './components/CustomCursor';
import { Loader } from './components/Loader';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = siteConfig.seo.title;
    const timer = window.setTimeout(() => setIsLoading(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Loader isLoading={isLoading} />
        <BackgroundEffects />
        <CustomCursor />
        <Routes>
          <Route
            path="/"
            element={<Home isDark={isDark} onToggleTheme={toggleTheme} />}
          />
          <Route
            path="*"
            element={<NotFound isDark={isDark} onToggleTheme={toggleTheme} />}
          />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
