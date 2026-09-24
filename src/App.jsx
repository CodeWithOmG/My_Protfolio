import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBento from './components/AboutBento';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SplineConfigModal from './components/SplineConfigModal';
import SplineBackground from './components/SplineBackground';
import { personalData } from './data/portfolioData';

export default function App() {
  const [splineUrl, setSplineUrl] = useState(personalData.defaultSplineUrl);
  const [isSplineConfigOpen, setIsSplineConfigOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#000000] text-[#f5f5f7] relative selection:bg-apple-accent selection:text-white">
      
      {/* Full-Page Spline 3D Background (fixed behind everything) */}
      <SplineBackground />

      {/* All content sits above the 3D background */}
      <div className="relative z-10">

        {/* Top Glass Header */}
        <Navbar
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
