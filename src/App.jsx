import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBento from './components/AboutBento';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SplineConfigModal from './components/SplineConfigModal';
import SplineBackground from './components/SplineBackground';
import { personalData } from './data/portfolioData';

export default function App() {
  const [splineUrl, setSplineUrl] = useState(personalData.defaultSplineUrl);
  const [isSplineConfigOpen, setIsSplineConfigOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-apple-bg text-apple-text relative selection:bg-apple-accent selection:text-white transition-colors duration-300">
      
      {/* Full-Page Spline 3D Background (fixed behind everything) */}
      <SplineBackground theme={theme} />

      {/* All content sits above the 3D background */}
      <div className="relative z-10">

        {/* Top Glass Header */}
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSplineConfig={() => setIsSplineConfigOpen(true)}
        />

        <main>
          {/* Apple 3D Hero Section */}
          <Hero
            currentSplineUrl={splineUrl}
            onOpenSplineConfig={() => setIsSplineConfigOpen(true)}
          />

          {/* Bento Grid About Section */}
          <AboutBento />

          {/* Projects Showcase */}
          <Projects />

          {/* Technical Skills Matrix */}
          <Skills />

          {/* Research & Conference Experience */}
          <Experience />

          {/* Certifications & Achievements */}
          <Certifications />

          {/* B.Tech CSE Journey Timeline */}
          <Timeline />

          {/* Contact & Connect */}
          <Contact />
        </main>

        {/* Minimal Footer */}
        <Footer />

      </div>



      {/* Spline 3D Scene Configurator Modal */}
      <SplineConfigModal
        isOpen={isSplineConfigOpen}
        onClose={() => setIsSplineConfigOpen(false)}
        currentSplineUrl={splineUrl}
        onUpdateSplineUrl={(newUrl) => setSplineUrl(newUrl)}
      />

    </div>
  );
}
