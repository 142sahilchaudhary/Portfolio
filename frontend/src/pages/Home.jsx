import React, { useCallback, useEffect, useState } from 'react';
import { siteConfig } from '../data/config';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ScrollToTop } from '../components/ScrollToTop';
import { ProjectModal } from '../components/ProjectModal';
import { ResumeModal } from '../components/ResumeModal';
import { Toast } from '../components/Toast';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { Projects } from '../sections/Projects';
import { Education } from '../sections/Education';
import { Resume } from '../sections/Resume';
import { Contact } from '../sections/Contact';

export function Home({ isDark, onToggleTheme }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hasResumePdf, setHasResumePdf] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = window.setTimeout(() => setToastMessage(''), 4800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Check honestly whether frontend/public/resume.pdf has been added
  useEffect(() => {
    let active = true;
    fetch(siteConfig.resume.fileUrl, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.includes('pdf')) {
          setHasResumePdf(true);
        }
      })
      .catch(() => {
        if (active) setHasResumePdf(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDownloadResume = useCallback(() => {
    if (hasResumePdf) {
      const link = document.createElement('a');
      link.href = siteConfig.resume.fileUrl;
      link.download = siteConfig.resume.downloadFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    setResumeOpen(true);
    showToast(
      'No PDF resume uploaded yet. Add resume.pdf inside frontend/public/ to enable direct PDF downloads.'
    );
  }, [hasResumePdf, showToast]);

  return (
    <div className="relative min-h-screen">
      <Navbar isDark={isDark} onToggleTheme={onToggleTheme} />

      <main id="main-content">
        <Hero
          onDownloadResume={handleDownloadResume}
          onPlaceholderClick={showToast}
        />
        <About />
        <Skills />
        <Projects
          onSelectProject={setSelectedProject}
          onPlaceholderClick={showToast}
        />
        <Education />
        <Resume
          hasPdf={hasResumePdf}
          onViewResume={() => setResumeOpen(true)}
          onDownloadResume={handleDownloadResume}
        />
        <Contact onPlaceholderClick={showToast} />
      </main>

      <Footer onPlaceholderClick={showToast} />
      <ScrollToTop />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlaceholderClick={showToast}
      />

      <ResumeModal
        isOpen={resumeOpen}
        hasPdf={hasResumePdf}
        onClose={() => setResumeOpen(false)}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
