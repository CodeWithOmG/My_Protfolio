import React, { useState } from 'react';
import { Sparkles, ArrowRight, Layers, Settings, FileText, Box } from 'lucide-react';
import { personalData, statsData } from '../data/portfolioData';
import Hero3DCanvas from './Hero3DCanvas';
import SplineViewer from './SplineViewer';

export default function Hero({ currentSplineUrl, onOpenSplineConfig }) {
  const [useSplineMode, setUseSplineMode] = useState(true);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient background lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-apple-accent/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-apple-purple/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Apple Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-apple-subtext font-mono">
                {personalData.college}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                Hi, I'm <span className="text-gradient-ai">{personalData.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-apple-subtext max-w-2xl leading-relaxed">
                {personalData.specialization}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-apple-muted max-w-xl leading-relaxed">
              {personalData.bio}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold apple-button-primary shadow-apple-glow group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>


              <button
                onClick={onOpenSplineConfig}
                className="flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium apple-button text-apple-subtext hover:text-white"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">3D Config</span>
              </button>
            </div>

            {/* Quick Feature Badges from Resume */}
            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-apple-muted border-t border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-apple-accent" />
                <span>C++, Java & Python</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-apple-purple" />
                <span>Flutter, React & Node.js</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-apple-cyan" />
                <span>CodeChef 70+ • CGPA: 9.02</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive 3D Hero Stage (Spline / 3D Canvas) */}
          <div className="lg:col-span-5 relative">
            
            {/* 3D Stage Container Card - Borderless & Merged with Background */}
            <div className="p-2 sm:p-3 rounded-3xl relative group bg-transparent border-0 shadow-none">
              
              {/* Top Controls Overlay */}
              <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between pointer-events-auto">
                
                {/* 3D Mode Selector Toggle */}
                <div className="flex items-center p-1 rounded-full bg-[#0a0a0e]/80 border border-white/10 backdrop-blur-md text-[11px] font-mono">
                  <button
                    onClick={() => setUseSplineMode(false)}
                    className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                      !useSplineMode ? 'bg-apple-accent text-white shadow-sm' : 'text-apple-muted hover:text-white'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>Neural Canvas</span>
                  </button>
                  <button
                    onClick={() => setUseSplineMode(true)}
                    className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                      useSplineMode ? 'bg-apple-purple text-white shadow-sm' : 'text-apple-muted hover:text-white'
                    }`}
                  >
                    <Box className="w-3 h-3" />
                    <span>Spline 3D</span>
                  </button>
                </div>

                {/* Spline Config Drawer Trigger Button */}
                <button
                  onClick={onOpenSplineConfig}
                  className="p-1.5 rounded-full bg-[#0a0a0e]/80 border border-white/10 text-apple-muted hover:text-white backdrop-blur-md transition-colors"
                  title="Spline URL Settings"
                >
                  <Settings className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 3D Render Canvas / Viewer (Merged seamlessly into background without boundary) */}
              <div className="w-full h-[400px] md:h-[460px] rounded-2xl overflow-hidden bg-transparent border-0 relative">
                {useSplineMode ? (
                  <SplineViewer
                    splineUrl={currentSplineUrl}
                    onFallbackToggle={() => setUseSplineMode(false)}
                  />
                ) : (
                  <Hero3DCanvas />
                )}
              </div>

              {/* Bottom Caption Pill */}
              <div className="mt-2 px-4 py-2 flex items-center justify-between text-xs text-apple-muted font-mono">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-apple-accent animate-pulse" />
                  {useSplineMode ? "Spline 3D Live Scene Active" : "Interactive Neural Node Sphere"}
                </span>
                <span className="text-[10px] text-white/40">Drag or Hover to Interact</span>
              </div>

            </div>

          </div>

        </div>

        {/* Hero Stats Ticker Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10">
          {statsData.map((stat, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-apple-subtext mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-apple-muted mt-0.5 font-mono">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
